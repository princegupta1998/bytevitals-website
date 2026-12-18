import { toolById, isAffiliate } from "@/lib/tools";
import { site } from "@/lib/site";

/**
 * Outbound affiliate links: /go/<tool-id> redirects to the affiliate URL stored in an
 * environment variable (see lib/tools.ts). Falls back to the tool's normal website.
 * Kept out of search results (noindex header + robots.txt).
 */
export const dynamic = "force-dynamic";

const safeUrl = (u: string | undefined) => {
  if (!u) return "";
  try {
    const url = new URL(u.trim());
    return url.protocol === "https:" ? url.toString() : "";
  } catch {
    return "";
  }
};

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const tool = toolById(id);
  if (!tool || !isAffiliate(tool)) return Response.redirect(`${site.url}/tools`, 302);
  const target = safeUrl(tool.affiliateEnv ? process.env[tool.affiliateEnv] : undefined) || safeUrl(tool.affiliateUrl) || tool.url;
  return new Response(null, {
    status: 302,
    headers: {
      Location: target,
      "X-Robots-Tag": "noindex, nofollow",
      "Cache-Control": "no-store",
      "Referrer-Policy": "no-referrer-when-downgrade",
    },
  });
}
