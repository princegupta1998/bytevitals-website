"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { byIndustry, domainOf, industries, type PortfolioItem } from "@/lib/portfolio";
import Icon from "./Icon";
import SitePreview from "./SitePreview";

/**
 * Portfolio grouped by industry: a sticky industry index that follows your scroll,
 * and project rows that show a floating site preview on hover (mouse only).
 */
export default function WorkExplorer() {
  const [active, setActive] = useState(industries[0].id);
  const [hover, setHover] = useState<PortfolioItem | null>(null);
  const prevRef = useRef<HTMLDivElement>(null);

  // Highlight the industry currently in view.
  useEffect(() => {
    const groups = Array.from(document.querySelectorAll<HTMLElement>("[data-industry]"));
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.getAttribute("data-industry") as typeof active);
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    groups.forEach((g) => io.observe(g));
    return () => io.disconnect();
  }, []);

  // Floating preview follows the cursor.
  useEffect(() => {
    const el = prevRef.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;
    const x = gsap.quickTo(el, "x", { duration: 0.55, ease: "power3" });
    const y = gsap.quickTo(el, "y", { duration: 0.55, ease: "power3" });
    const move = (e: MouseEvent) => { x(e.clientX); y(e.clientY); };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  useEffect(() => {
    const el = prevRef.current;
    if (!el) return;
    gsap.to(el, { scale: hover ? 1 : 0, rotate: hover ? -3 : 0, opacity: hover ? 1 : 0, duration: hover ? 0.55 : 0.35, ease: "expo.out" });
  }, [hover]);

  return (
    <div className="wx">
      <nav className="wx-index" aria-label="Industries">
        <p className="wx-label">Industries</p>
        <ul>
          {industries.map((ind) => (
            <li key={ind.id}>
              <a href={`#ind-${ind.id}`} aria-current={active === ind.id ? "true" : undefined}>
                <span>{ind.name}</span>
                <b>{byIndustry(ind.id).length}</b>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="wx-groups">
        {industries.map((ind) => (
          <section key={ind.id} id={`ind-${ind.id}`} data-industry={ind.id} className="wx-group" aria-labelledby={`h-${ind.id}`}>
            <header className="wx-head">
              <h3 id={`h-${ind.id}`}>{ind.name}</h3>
              <p>{ind.need}</p>
            </header>
            <ul className="wx-list">
              {byIndustry(ind.id).map((p) => (
                <li key={p.id}>
                  <a
                    className="wx-row"
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => setHover(p)}
                    onMouseLeave={() => setHover(null)}
                    onFocus={() => setHover(null)}
                  >
                    <span className="wx-name">{p.name}</span>
                    <span className="wx-about">{p.about}</span>
                    <span className="wx-meta">
                      <span className={`pf-tag pf-${p.platform.toLowerCase()}`}>{p.platform}</span>
                      <span className="wx-scope">{p.scope}</span>
                    </span>
                    <span className="wx-go" aria-hidden="true"><Icon name="arrow" /></span>
                    <span className="sr-only"> Visit {domainOf(p.url)} (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="wx-float" ref={prevRef} aria-hidden="true">
        {hover && <SitePreview p={hover} sizes="420px" />}
      </div>
    </div>
  );
}
