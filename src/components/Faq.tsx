"use client";

import { useState } from "react";
import type { Faq as FaqT } from "@/lib/services";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Faq({ items, firstOpen = true }: { items: FaqT[]; firstOpen?: boolean }) {
  const [open, setOpen] = useState<number | null>(firstOpen ? 0 : null);
  const toggle = (i: number) => {
    setOpen((o) => (o === i ? null : i));
    window.setTimeout(() => ScrollTrigger.refresh(), 650);
  };
  return (
    <div>
      {items.map((f, i) => (
        <div key={f.q} className={`qa${open === i ? " open" : ""}`}>
          <h3 style={{ margin: 0, fontSize: "inherit", letterSpacing: "inherit" }}>
            <button type="button" aria-expanded={open === i} aria-controls={`faq-${i}`} id={`faq-q-${i}`} onClick={() => toggle(i)}>
              {f.q}
              <span className="pm" aria-hidden="true" />
            </button>
          </h3>
          <div className="aw" id={`faq-${i}`} role="region" aria-labelledby={`faq-q-${i}`}>
            <div><p>{f.a}</p></div>
          </div>
        </div>
      ))}
    </div>
  );
}
