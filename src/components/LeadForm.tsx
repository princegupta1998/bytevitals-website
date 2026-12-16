"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LEAD_SERVICES, LEAD_TYPES } from "@/lib/lead-options";
import Icon from "./Icon";

type Kind = "audit" | "contact";
type Errors = Partial<Record<string, string>>;

export default function LeadForm({ kind = "audit", title, compact = false }: { kind?: Kind; title?: string; compact?: boolean }) {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [serverMsg, setServerMsg] = useState("");
  const [preset, setPreset] = useState({ service: "", message: "" });

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const plan = q.get("plan");
    const service = q.get("service");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- prefill from the URL after hydration
    setPreset({
      service: service && (LEAD_SERVICES as readonly string[]).includes(service) ? service : "",
      message: plan
        ? `I'm interested in the ${plan.slice(0, 40)} plan.`
        : q.get("topic") === "rate-card"
          ? "Please send your agency rate card. We're an agency in (country) and need help with (Shopify / WordPress / SEO / content)."
          : "",
    });
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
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
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, kind, page: window.location.pathname }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok) { setStatus("done"); return; }
      if (json.errors) setErrors(json.errors);
      setServerMsg(json.message || "Something went wrong. Please email us instead.");
      setStatus("error");
    } catch {
      setServerMsg("Couldn't send. Check your connection and try again, or email us.");
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="lead-form form-like" role="status">
        <div className="done" style={{ display: "block" }}>
          <div className="tick"><Icon name="tick" width={28} height={28} /></div>
          <h3>{kind === "audit" ? "Audit requested" : "Message sent"}</h3>
          <p>{kind === "audit" ? "We'll email your audit within 48 hours." : "We'll reply within 4 working hours."}</p>
        </div>
      </div>
    );
  }

  const err = (k: string) => errors[k] && <span className="err-msg" id={`${k}-err`}>{errors[k]}</span>;

  return (
    <form className="lead-form" onSubmit={onSubmit} noValidate>
      <h3>{title || (kind === "audit" ? "Request your free audit" : "Tell us about your project")}</h3>

      {kind === "contact" && (
        <div className="row2">
          <label>Your name
            <input name="name" type="text" autoComplete="name" maxLength={100} required className={errors.name ? "err" : ""} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} />
            {err("name")}
          </label>
          <label>Work email
            <input name="email" type="email" autoComplete="email" maxLength={200} required className={errors.email ? "err" : ""} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-err" : undefined} />
            {err("email")}
          </label>
        </div>
      )}

      <label>Website or store URL{kind === "contact" && <span style={{ fontWeight: 400, color: "var(--ink-soft)" }}> (optional)</span>}
        <input name="website" type="text" inputMode="url" placeholder="yourstore.com" autoComplete="url" maxLength={200} className={errors.website ? "err" : ""} aria-invalid={!!errors.website} aria-describedby={errors.website ? "website-err" : undefined} />
        {err("website")}
      </label>

      {kind === "audit" && (
        <label>Work email
          <input name="email" type="email" placeholder="you@company.com" autoComplete="email" maxLength={200} required className={errors.email ? "err" : ""} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-err" : undefined} />
          {err("email")}
        </label>
      )}

      <div className={compact ? "" : "row2"} style={compact ? { display: "grid", gap: 14 } : undefined}>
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
          <label>Budget <span style={{ fontWeight: 400, color: "var(--ink-soft)" }}>(optional)</span>
            <select name="budget" defaultValue="">
              <option value="">Prefer not to say</option>
              <option>Under $1,000 / ₹80,000</option>
              <option>$1,000 to $5,000</option>
              <option>$5,000 to $15,000</option>
              <option>$15,000+</option>
              <option>Monthly plan</option>
            </select>
          </label>
          <label>How can we help?
            <textarea name="message" key={preset.message} defaultValue={preset.message} maxLength={3000} placeholder="A few lines about your business and what you need." />
          </label>
        </>
      )}

      <label className="hp" aria-hidden="true">Leave this empty<input name="company_site" type="text" tabIndex={-1} autoComplete="off" /></label>

      {serverMsg && <p className="err-msg" role="alert">{serverMsg}</p>}
      <button className="btn b-volt" type="submit" disabled={status === "sending"}>
        <span className="fill" />
        {status === "sending" ? "Sending..." : kind === "audit" ? "Get my free audit" : "Send message"}
        <Icon name="arrow" />
      </button>
      <p className="consent">By submitting, you agree to our <Link href="/privacy">privacy policy</Link>. We never share your details.</p>
    </form>
  );
}
