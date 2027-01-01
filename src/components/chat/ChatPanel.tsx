"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { answer, greeting, type ChatLink, type Reply } from "@/lib/chat-kb";
import { readLeadResponse } from "@/lib/lead-response";
import { acceptedLead } from "@/lib/analytics";
import { leadSource, site, whatsappLink } from "@/lib/site";
import { LEAD_SERVICES } from "@/lib/lead-options";
import { Monogram } from "@/components/Logo";

type Msg = { id: number; from: "bot" | "me"; text: string; reply?: Reply };
type Cur = "usd" | "gbp" | "inr";
const KEY = "bv-chat-v1";

const readCur = (): Cur => {
  const m = typeof document !== "undefined" ? document.cookie.match(/(?:^|; )bv_cur=(usd|gbp|inr)/) : null;
  return (m?.[1] as Cur) || "usd";
};

function load(): { msgs: Msg[]; service?: string } | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}
function save(msgs: Msg[], service?: string) {
  try { sessionStorage.setItem(KEY, JSON.stringify({ msgs: msgs.slice(-40), service })); } catch { /* storage unavailable */ }
}

let nextId = Date.now();

const isMobile = () => window.matchMedia("(max-width: 640px)").matches;
function LinkBtn({ l, onNavigate }: { l: ChatLink; onNavigate: () => void }) {
  return l.sponsored ? (
    <a href={l.href} target="_blank" rel="sponsored nofollow noopener" className="bvc-link">{l.label}<span className="sr-only"> (opens in a new tab)</span></a>
  ) : (
    <Link href={l.href} className="bvc-link" onClick={() => { if (isMobile()) onNavigate(); }}>{l.label}</Link>
  );
}

export default function ChatPanel({ onClose }: { onClose: () => void }) {
  const [msgs, setMsgs] = useState<Msg[]>(() => load()?.msgs || [{ id: nextId++, from: "bot", text: greeting.text, reply: greeting }]);
  const [service, setService] = useState<string | undefined>(() => load()?.service);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [lead, setLead] = useState<"closed" | "open" | "sending" | "sent">("closed");
  const [leadError, setLeadError] = useState("");
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const wa = whatsappLink("Hi ByteVitals, I have a question about a project.");

  useEffect(() => { save(msgs, service); }, [msgs, service]);
  // Keep the newest message in view. Wait a frame so the reply, its links and chips are laid out first.
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const el = logRef.current;
      if (!el) return;
      const far = el.scrollHeight - el.clientHeight - el.scrollTop > 900;
      el.scrollTo({ top: el.scrollHeight, behavior: far ? "auto" : "smooth" });
    });
    return () => cancelAnimationFrame(id);
  }, [msgs, typing, lead]);
  useEffect(() => { inputRef.current?.focus({ preventScroll: true }); }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const ask = (text: string) => {
    const q = text.trim().slice(0, 300);
    if (!q || typing) return;
    setInput("");
    setMsgs((m) => [...m, { id: nextId++, from: "me", text: q }]);
    setTyping(true);
    const r = answer(q, readCur(), service);
    if (r.service) setService(r.service);
    const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 450;
    window.setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, { id: nextId++, from: "bot", text: r.text, reply: r }]);
      if (r.handoff && lead === "closed") setLead("open");
    }, delay);
  };

  const onSubmit = (e: FormEvent) => { e.preventDefault(); ask(input); };

  const askedSoFar = msgs.filter((m) => m.from === "me").map((m) => `- ${m.text}`).slice(-6).join("\n");

  async function sendLead(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const name = String(f.get("name") || "").trim();
    const email = String(f.get("email") || "").trim();
    // Check in the browser first: instant feedback, no wasted request.
    if (!name) { setLeadError("Please enter your name."); (e.currentTarget.elements.namedItem("name") as HTMLInputElement)?.focus(); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { setLeadError("Please enter a valid email address."); (e.currentTarget.elements.namedItem("email") as HTMLInputElement)?.focus(); return; }
    setLead("sending");
    setLeadError("");
    try {
      const res = await fetch("/api/lead", {
        referrerPolicy: "no-referrer",
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "contact",
          name,
          email,
          message: [String(f.get("message") || ""), askedSoFar && `\nAsked the website assistant:\n${askedSoFar}`].filter(Boolean).join("\n").slice(0, 2900),
          service: service && (LEAD_SERVICES as readonly string[]).includes(service) ? service : "Not sure yet",
          page: "Chat assistant",
          source: leadSource(),
          company_site: String(f.get("company_site") || ""),
        }),
      });
      const json = await readLeadResponse(res, form);
      if (!json.ok) throw new Error(json.errors?.email || json.errors?.name || json.message);
      acceptedLead(json, "chat");
      setLead("sent");
      setMsgs((m) => [...m, { id: nextId++, from: "bot", text: `Thanks! The team will reply by email within ${site.replyTime}.` }]);
    } catch (err) {
      setLead("open");
      setLeadError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  const restart = () => {
    setMsgs([{ id: nextId++, from: "bot", text: greeting.text, reply: greeting }]);
    setService(undefined);
    setLead("closed");
  };

  const last = msgs[msgs.length - 1];

  return (
    <div id="bv-chat" className="bvc" role="dialog" aria-label="ByteVitals assistant" ref={panelRef} data-lenis-prevent="">
      {/* data-lenis-prevent: the page's smooth scroll (desktop) must not capture wheel or touch scrolling inside the chat. */}
      <div className="bvc-head">
        <Monogram className="bvc-av" tile="#3D4BFF" />
        <div className="bvc-title">
          <b>ByteVitals assistant</b>
          <small>Answers from our website. A person replies within {site.replyTime}.</small>
        </div>
        <button type="button" className="bvc-x" onClick={restart} aria-label="Start a new chat" title="New chat">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        <button type="button" className="bvc-x" onClick={onClose} aria-label="Close chat">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
        </button>
      </div>

      <div className="bvc-log" ref={logRef} role="log" aria-live="polite" aria-relevant="additions">
        {msgs.map((m, i) => (
          <div key={m.id} className={`bvc-m ${m.from}`}>
            {m.from === "bot" && msgs[i - 1]?.from !== "bot" && <Monogram className="bvc-mini" tile="#3D4BFF" />}
            <p>{m.text}</p>
            {m.from === "bot" && m.reply?.links && (
              <div className="bvc-links">{m.reply.links.map((l) => <LinkBtn key={l.href} l={l} onNavigate={onClose} />)}</div>
            )}
          </div>
        ))}
        {typing && <div className="bvc-m bot bvc-typing" aria-label="Typing"><span /><span /><span /></div>}

        {lead !== "closed" && lead !== "sent" && (
          <form className="bvc-lead" onSubmit={sendLead} noValidate>
            <p><b>Leave your details</b> and the team will reply by email.</p>
            <label className="sr-only" htmlFor="cl-name">Your name</label>
            <input id="cl-name" name="name" placeholder="Your name" autoComplete="name" required maxLength={100} />
            <label className="sr-only" htmlFor="cl-email">Email</label>
            <input id="cl-email" name="email" type="email" placeholder="Email" autoComplete="email" required maxLength={200} />
            <label className="sr-only" htmlFor="cl-msg">What do you need?</label>
            <textarea id="cl-msg" name="message" placeholder="What do you need? (optional)" rows={2} maxLength={1500} />
            <input name="company_site" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
            {leadError && <p className="bvc-err" role="alert">{leadError}</p>}
            <div className="bvc-lead-row">
              <button type="submit" className="bvc-send" disabled={lead === "sending"}>{lead === "sending" ? "Sending…" : "Send to the team"}</button>
              {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="bvc-link">WhatsApp us</a>}
              <a href={`mailto:${site.email}`} className="bvc-link">Email</a>
            </div>
          </form>
        )}

        {!typing && last?.from === "bot" && last.reply?.chips && (
          <div className="bvc-chips">
            {last.reply.chips.filter((c) => !(c === "Talk to a person" && lead !== "closed")).map((c) => (
              <button key={c} type="button" onClick={() => ask(c)}>{c}</button>
            ))}
          </div>
        )}
      </div>

      <form className="bvc-in" onSubmit={onSubmit}>
        <label htmlFor="chat-q" className="sr-only">Type your question</label>
        <input id="chat-q" ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about prices, services, hosting…" autoComplete="off" maxLength={300} enterKeyHint="send" />
        <button type="submit" aria-label="Send" disabled={!input.trim() || typing}>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </form>
    </div>
  );
}
