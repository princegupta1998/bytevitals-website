"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { hostingPlan as h, plans } from "@/lib/content";

/** Monthly plans with a USD / GBP / INR switch. Defaults by visitor country (INR for India, GBP for the UK). */
type Cur = "usd" | "gbp" | "inr";
function saveCurrency(c: Cur) {
  document.cookie = `bv_cur=${c}; path=/; max-age=31536000; samesite=lax; secure`;
}
const CURS: { id: Cur; label: string }[] = [{ id: "usd", label: "USD $" }, { id: "gbp", label: "GBP £" }, { id: "inr", label: "INR ₹" }];
export default function Plans() {
  const [cur, setCur] = useState<Cur>("usd");
  const knob = useRef<HTMLSpanElement>(null);
  const btns = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const m = document.cookie.match(/(?:^|; )bv_cur=(usd|gbp|inr)/);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read the visitor's currency preference after hydration
    if (m) setCur(m[1] as Cur);
  }, []);

  useEffect(() => {
    const b = btns.current[cur];
    if (b && knob.current) {
      knob.current.style.width = b.offsetWidth + "px";
      knob.current.style.transform = `translateX(${b.offsetLeft - 5}px)`;
    }
  }, [cur]);

  const choose = (c: Cur) => {
    setCur(c);
    saveCurrency(c);
  };

  return (
    <>
      <div className="ptop">
        <h3>Monthly plans</h3>
        <div className="toggle" role="group" aria-label="Currency">
          <span className="knob" ref={knob} />
          {CURS.map((c) => (
            <button key={c.id} type="button" ref={(el) => { btns.current[c.id] = el; }} aria-pressed={cur === c.id} onClick={() => choose(c.id)}>{c.label}</button>
          ))}
        </div>
      </div>
      <div className="plans" data-anim="stagger">
        {plans.map((p) => (
          <div key={p.name} className={`plan${p.pick ? " pick" : ""}`}>
            {p.pick && <span className="flag">Most popular</span>}
            <h4>{p.name}</h4>
            <p className="for">{p.for}</p>
            <span className="from">Starting at</span>
            <div className="price"><span>{p[cur]}</span><small>/month</small></div>
            <ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
            <Link href={`/contact?plan=${encodeURIComponent(p.name)}`} className={`btn ${p.pick ? "b-volt" : "b-dark"}`}><span className="fill" />{p.cta}</Link>
          </div>
        ))}
      </div>
      <div className="host-plan" id="hosting" data-anim="fade">
        <div className="hp-main">
          <span className="hp-tag">Yearly</span>
          <h4>{h.name}</h4>
          <p className="for">{h.for}</p>
          <div className="price"><span>{h[cur]}</span><small>{h.per}</small></div>
        </div>
        <ul>{h.features.map((f) => <li key={f}>{f}</li>)}</ul>
        <div className="hp-cta">
          <Link href={`/contact?plan=${encodeURIComponent(h.name)}&service=${encodeURIComponent("Website hosting")}`} className="btn b-dark"><span className="fill" />{h.cta}</Link>
          <p>{h.note.split("See our recommended hosting.")[0]}<Link href="/tools#hosting">See our recommended hosting.</Link></p>
        </div>
      </div>
      <p className="pnote">Every website or store we build includes 1 free month of Care. Prices exclude taxes. Pay annually and get 2 months free.</p>
    </>
  );
}
