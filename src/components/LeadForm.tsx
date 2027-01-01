"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LEAD_SERVICES, LEAD_TYPES } from "@/lib/lead-options";
import Icon from "./Icon";
import { readLeadResponse } from "@/lib/lead-response";
import { acceptedLead } from "@/lib/analytics";
import { site, whatsappLink, leadSource } from "@/lib/site";

type Kind = "audit" | "contact";
type Errors = Partial<Record<string, string>>;

export default function LeadForm({ kind = "audit", title, compact = false }: { kind?: Kind; title?: string; compact?: boolean }) {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [serverMsg, setServerMsg] = useState("");
  const [preset, setPreset] = useState({ service: "", message: "" });
  const [sent, setSent] = useState({ email: "", website: "" });
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);

  // Long mobile forms can put the first validation error above the viewport.
  useEffect(() => {
    const field = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
    if (field) {
      field.focus({ preventScroll: true });
      field.scrollIntoView({ block: "center" });
    }
  }, [errors]);

  // Move focus to the confirmation so screen readers announce it.
  useEffect(() => { if (status === "done") doneRef.current?.focus(); }, [status]);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const plan = q.get("plan");
    const topic = q.get("topic");
    const service = q.get("service");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- prefill from the URL after hydration
    setPreset({
      service: service && (LEAD_SERVICES as readonly string[]).includes(service) ? service : "",
      message: plan
        ? `I'm interested in the ${plan.slice(0, 40)} plan.`
        : topic === "first-store"
          ? "I'd like a quote for my first online store. Can you help me choose a platform and set up product pages, payments and shipping?"
          : topic === "rate-card"
            ? "Please send your agency rate card. We're an agency in (country) and need help with (Shopify / WordPress / SEO / content)."
            : "",
    });
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const data = Object.fromEntries(fd.entries()) as Record<string, string>;
    const errs: Errors = {};
    if (!/^\S+@\S+\.\S+$/.test(data.email || "")) errs.email = "Enter a valid email address";
    if (kind === "audit" && !/^[^\s]+\.[^\s]{2,}$/.test((data.website || "").replace(/^https?:\/\//, ""))) errs.website = "Enter your website address, like yourstore.com";
    if (kind === "contact" && !(data.name || "").trim()) errs.name = "Enter your name";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setStatus("sending");
    setServerMsg("");
    try {
      const res = await fetch("/api/lead", {
        referrerPolicy: "no-referrer",
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, kind, page: kind === "audit" ? "/free-audit" : "/contact", source: leadSource() }),
      });
      const json = await readLeadResponse(res, form);
      if (json.ok) {
        acceptedLead(json, kind);
        setSent({ email: data.email || "", website: data.website || "" });
        setStatus("done");
        return;
      }
      if (json.errors) setErrors(json.errors);
      setServerMsg(json.message);
      setStatus("error");
    } catch {
      setServerMsg("Couldn't send. Check your connection and try again, or email us.");
      setStatus("error");
    }
  }

  if (status === "done") {
    const audit = kind === "audit";
    const site_ = sent.website.replace(/^https?:\/\//, "").replace(/\/$/, "");
    const steps = audit
      ? [
          { t: "We review your site", d: `Speed, mobile, SEO, AI visibility and conversion gaps${site_ ? ` on ${site_}` : ""}.` },
          { t: "You get a video and report", d: `A short walkthrough video and a prioritised fix list, by email within ${site.auditTime}.` },
          { t: "Optional: a quick call", d: "If you'd like help fixing anything, we'll walk you through it. No obligation." },
        ]
      : [
          { t: "We read your message", d: "The right specialist on our team looks at your project." },
          { t: `Reply within ${site.replyTime}`, d: "With questions, ideas or a first estimate." },
          { t: "Call and proposal", d: "A short call, then a clear proposal with scope, timeline and price." },
        ];
    const wa = whatsappLink(audit ? `Hi ByteVitals, I just requested a free audit${site_ ? ` for ${site_}` : ""}.` : undefined);
    return (
      <div className="lead-form lead-done" role="status">
        <div className="ld-head">
          <div className="ld-tick" aria-hidden="true"><Icon name="tick" width={26} height={26} /></div>
          <div>
            <h2 ref={doneRef} tabIndex={-1}>{audit ? "Audit requested" : "Message sent"}</h2>
            <p>{sent.email ? <>We&apos;ll reply to <b>{sent.email}</b>.</> : "We'll be in touch soon."}</p>
          </div>
        </div>

        <p className="ld-label">What happens next</p>
        <ol className="ld-steps">
          {steps.map((x) => <li key={x.t}><b>{x.t}</b><span>{x.d}</span></li>)}
        </ol>

        <p className="ld-note"><Icon name="mail" width={18} height={18} />Can&apos;t see our email? Check your spam or promotions folder and mark it as &ldquo;Not spam&rdquo;.</p>

        <div className="ld-actions">
          {site.bookingUrl ? (
            <a className="btn b-volt" href={site.bookingUrl} target="_blank" rel="noopener noreferrer"><span className="fill" />Book a call now<Icon name="calendar" /></a>
          ) : wa ? (
            <a className="btn b-volt" href={wa} target="_blank" rel="noopener noreferrer"><span className="fill" />Chat on WhatsApp<Icon name="wa" /></a>
          ) : (
            <Link className="btn b-volt" href="/work"><span className="fill" />See our work<Icon name="arrow" /></Link>
          )}
          <button type="button" className="ld-again" onClick={() => setStatus("idle")}>Send another request</button>
        </div>
      </div>
    );
  }

  const err = (k: string) => errors[k] && <span className="err-msg" id={`${k}-err`}>{errors[k]}</span>;

  return (
    <form ref={formRef} className="lead-form" onSubmit={onSubmit} noValidate>
      <h2 className="lf-title">{title || (kind === "audit" ? "Request your free audit" : "Tell us about your project")}</h2>

      {kind === "audit" && (
        <p className="store-link">
          No website yet? <Link href="/contact?topic=first-store#enquiry">Ask about building your first online store</Link> or <Link href="/contact#enquiry">tell us about your project</Link>.
        </p>
      )}

      {kind === "contact" && (
        <div className="row2">
          <label>Your name
            <input name="name" type="text" autoComplete="name" maxLength={100} required className={errors.name ? "err" : ""} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} />
            {err("name")}
          </label>
          <label>Email address
            <input name="email" type="email" autoComplete="email" maxLength={200} required className={errors.email ? "err" : ""} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-err" : undefined} />
            {err("email")}
          </label>
        </div>
      )}

      <label><span>Website or store URL{kind === "contact" && <span className="opt"> (optional)</span>}</span>
        <input name="website" required={kind === "audit"} type="text" inputMode="url" placeholder="yourstore.com" autoComplete="url" maxLength={200} className={errors.website ? "err" : ""} aria-invalid={!!errors.website} aria-describedby={errors.website ? "website-err" : undefined} />
        {err("website")}
      </label>

      {kind === "audit" && (
        <label>Email address
          <input name="email" type="email" placeholder="you@example.com" autoComplete="email" maxLength={200} required className={errors.email ? "err" : ""} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-err" : undefined} />
          {err("email")}
        </label>
      )}

      {/* Two columns only when there are two fields (the audit form has just one). */}
      <div className={!compact && kind === "contact" ? "row2" : ""} style={compact || kind !== "contact" ? { display: "grid", gap: 14 } : undefined}>
        <label>I&apos;m a
          <select name="type" defaultValue={LEAD_TYPES[0]}>{LEAD_TYPES.map((t) => <option key={t}>{t}</option>)}</select>
        </label>
        {kind === "contact" && (
          <label>Service
            <select name="service" key={preset.service} defaultValue={preset.service || LEAD_SERVICES[0]}>{LEAD_SERVICES.map((t) => <option key={t}>{t}</option>)}</select>
          </label>
        )}
      </div>

      {kind === "contact" && (
        <>
          <label><span>Budget <span className="opt">(optional)</span></span>
            <select name="budget" defaultValue="">
              <option value="">Prefer not to say</option>
              <option>Under ₹25,000 / $300</option>
              <option>₹25,000 to ₹75,000 / $300 to $1,000</option>
              <option>₹75,000 to ₹2,00,000 / $1,000 to $2,500</option>
              <option>Above ₹2,00,000 / $2,500+</option>
              <option>Monthly plan</option>
            </select>
          </label>
          <label>How can we help?
            <textarea name="message" key={preset.message} defaultValue={preset.message} maxLength={3000} placeholder="A few lines about your business and what you need." />
          </label>
        </>
      )}

      <label className="hp" aria-hidden="true">Leave this empty<input name="company_site" type="text" tabIndex={-1} autoComplete="off" /></label>

      {serverMsg && <p className="err-msg" role="alert">{serverMsg} <a href={`mailto:${site.email}`}>Email ByteVitals</a></p>}
      <button className="btn b-volt" type="submit" disabled={status === "sending"}>
        <span className="fill" />
        {status === "sending" ? "Sending..." : kind === "audit" ? "Get my free audit" : "Send message"}
        <Icon name="arrow" />
      </button>
      <p className="consent">By submitting, you agree to our <Link href="/privacy">privacy policy</Link>. We never share your details.</p>
    </form>
  );
}
