"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { plans } from "@/lib/content";

/** Monthly plans with a USD / INR switch. Defaults to INR for visitors from India. */
export default function Plans() {
  const [cur, setCur] = useState<"usd" | "inr">("usd");
  const knob = useRef<HTMLSpanElement>(null);
  const btns = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const m = document.cookie.match(/(?:^|; )bv_cur=(usd|inr)/);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read the visitor's currency preference after hydration
    if (m) setCur(m[1] as "usd" | "inr");
  }, []);

  useEffect(() => {
    const b = btns.current[cur];
    if (b && knob.current) {
      knob.current.style.width = b.offsetWidth + "px";
      knob.current.style.transform = `translateX(${b.offsetLeft - 5}px)`;
    }
  }, [cur]);

  const choose = (c: "usd" | "inr") => {
    setCur(c);
    document.cookie = `bv_cur=${c}; path=/; max-age=31536000; samesite=lax`;
  };

  return (
    <>
      <div className="ptop">
        <h3>Monthly plans</h3>
        <div className="toggle" role="group" aria-label="Currency">
          <span className="knob" ref={knob} />
          <button type="button" ref={(el) => { btns.current.usd = el; }} aria-pressed={cur === "usd"} onClick={() => choose("usd")}>USD $</button>
          <button type="button" ref={(el) => { btns.current.inr = el; }} aria-pressed={cur === "inr"} onClick={() => choose("inr")}>INR ₹</button>
        </div>
      </div>
      <div className="plans" data-anim="stagger">
        {plans.map((p) => (
          <div key={p.name} className={`plan${p.pick ? " pick" : ""}`}>
            {p.pick && <span className="flag">Most popular</span>}
            <h4>{p.name}</h4>
            <p className="for">{p.for}</p>
            <span className="from">Starting at</span>
            <div className="price"><span>{cur === "usd" ? p.usd : p.inr}</span><small>/month</small></div>
            <ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
            <Link href={`/contact?plan=${encodeURIComponent(p.name)}`} className={`btn ${p.pick ? "b-volt" : "b-dark"}`}><span className="fill" />{p.cta}</Link>
          </div>
        ))}
      </div>
      <p className="pnote">Every website or store we build includes 1 free month of Care. Prices exclude taxes. Pay annually and get 2 months free.</p>
    </>
  );
}
