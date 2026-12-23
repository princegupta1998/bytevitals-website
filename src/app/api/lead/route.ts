import { Resend } from "resend";
import { leadSchema } from "@/lib/lead-schema";
import { leadChannel, site } from "@/lib/site";

/**
 * Lead form endpoint.
 * - Validates input with the same schema as the form
 * - Rejects cross-site requests and oversized bodies
 * - Honeypot field silently drops bots
 * - Simple per-IP rate limit (per server instance)
 * - Sends the lead by email through Resend
 */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // keep memory bounded
  return recent.length > MAX_PER_WINDOW;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function sameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  if (!origin) return true; // non-browser clients; other checks still apply
  try {
    const o = new URL(origin).host;
    const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
    return o === host || o === new URL(site.url).host;
  } catch {
    return false;
  }
}

export async function POST(req: Request) {
  if (!sameOrigin(req)) return Response.json({ message: "Forbidden" }, { status: 403 });
  if (!(req.headers.get("content-type") || "").includes("application/json")) return Response.json({ message: "Unsupported content type" }, { status: 415 });
  const len = Number(req.headers.get("content-length") || 0);
  if (len > 20_000) return Response.json({ message: "Request too large" }, { status: 413 });

  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) return Response.json({ message: "Too many requests. Please try again in a few minutes or email us." }, { status: 429 });

  let body: unknown;
  try {
    const text = await req.text();
    if (text.length > 20_000) return Response.json({ message: "Request too large" }, { status: 413 });
    body = JSON.parse(text);
  } catch {
    return Response.json({ message: "Invalid request" }, { status: 400 });
  }

  // Honeypot: pretend success so bots learn nothing.
  if (body && typeof body === "object" && "company_site" in body && (body as Record<string, unknown>).company_site) {
    return Response.json({ ok: true });
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const k = String(issue.path[0] ?? "form");
      if (!errors[k]) errors[k] = issue.message;
    }
    return Response.json({ message: "Please check the highlighted fields.", errors }, { status: 422 });
  }
  const lead = parsed.data;

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_TO_EMAIL || site.email;
  // A display name ("ByteVitals Website <leads@...>") helps inbox placement.
  const rawFrom = (process.env.LEAD_FROM_EMAIL || "onboarding@resend.dev").trim();
  const from = rawFrom.includes("<") ? rawFrom : `ByteVitals Website <${rawFrom}>`;
  if (!apiKey) {
    console.error("[lead] RESEND_API_KEY is not set. Lead was not delivered.");
    return Response.json({ message: `Our form is being set up. Please email ${site.email} instead.` }, { status: 503 });
  }

  // Older tabs still append the source to the page. Never echo arbitrary paths or tags.
  const [page, legacySource] = lead.page.split(" | source: ");
  const channel = leadChannel(lead.source || legacySource || "");
  const entry = page === "Chat assistant" || page.startsWith("Chat assistant: ")
    ? "Chat assistant"
    : lead.kind === "audit" ? "/free-audit" : "/contact";

  const rows: [string, string][] = [
    ["Type", lead.kind === "audit" ? "Free audit request" : "Contact enquiry"],
    ["Name", lead.name],
    ["Email", lead.email],
    ["Website", lead.website],
    ["I'm a", lead.type],
    ["Service", lead.kind === "contact" ? lead.service : ""],
    ["Budget", lead.budget],
    ["Page", entry],
    ["Source", channel],
  ];
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#05061A">
    <h2 style="margin:0 0 16px">New ${lead.kind === "audit" ? "audit request" : "enquiry"} from the website</h2>
    <table cellpadding="8" style="border-collapse:collapse">${rows
      .filter(([, v]) => v)
      .map(([k, v]) => `<tr><td style="color:#4B5072;border-bottom:1px solid #eee"><b>${esc(k)}</b></td><td style="border-bottom:1px solid #eee">${esc(v)}</td></tr>`)
      .join("")}</table>
    ${lead.message ? `<p style="margin-top:16px;white-space:pre-wrap">${esc(lead.message)}</p>` : ""}
  </div>`;

  // Plain-text copy: emails with only HTML are more likely to be filtered as spam.
  const text = [
    `New ${lead.kind === "audit" ? "audit request" : "enquiry"} from the website`,
    "",
    ...rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`),
    ...(lead.message ? ["", "Message:", lead.message] : []),
    "",
    "Reply to this email to respond directly to the sender.",
  ].join("\n");

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: lead.email,
      subject: `${lead.kind === "audit" ? "Audit request" : "New enquiry"}: ${lead.website || lead.name || lead.email}`.slice(0, 150),
      html,
      text,
    });
    if (error || !data?.id) {
      console.error("[lead] email provider error:", error?.name || "missing message ID");
      return Response.json({ message: `Couldn't send right now. Please email ${site.email}.` }, { status: 502 });
    }
  } catch {
    console.error("[lead] email send failed");
    return Response.json({ message: `Couldn't send right now. Please email ${site.email}.` }, { status: 502 });
  }

  return Response.json({ ok: true, accepted: true });
}

export function GET() {
  return Response.json({ message: "Method not allowed" }, { status: 405, headers: { Allow: "POST" } });
}
