"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { nav, site, whatsappLink } from "@/lib/site";
import Icon from "./Icon";
import { Wordmark } from "./Logo";

export default function Nav() {
  const pathname = usePathname();
  const [mega, setMega] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [light, setLight] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);
  const headerRef = useRef<HTMLElement>(null);

  const closeAll = useCallback(() => {
    setMega(false);
    setMobile(false);
  }, []);

  // Close menus when the route changes.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reset menu state on navigation
    closeAll();
  }, [pathname, closeAll]);

  // Escape closes menus.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeAll();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeAll]);

  // Lock scroll while the mobile menu is open.
  useEffect(() => {
    const l = window.bvLenis;
    if (mobile) { l?.stop(); document.body.style.overflow = "hidden"; }
    else { l?.start(); document.body.style.overflow = ""; }
  }, [mobile]);

  // Hide on scroll down, show on a deliberate scroll up, and switch to the solid style over light sections.
  // Decisions use the distance travelled in one direction, not per-frame speed, so the slow
  // ease-out at the end of each smooth-scroll flick never makes the header pop back in.
  useEffect(() => {
    const HIDE_AFTER = 300; // header always visible near the top of the page
    const DOWN_TO_HIDE = 12; // px scrolled down before hiding
    const UP_TO_SHOW = 48; // px scrolled up before showing again
    let last = window.scrollY;
    let travel = 0; // distance moved in the current direction (+ down, - up)
    let isHidden = false;
    let raf = 0;
    const setHide = (v: boolean) => {
      if (v !== isHidden) { isHidden = v; setHidden(v); }
    };
    const check = () => {
      raf = 0;
      const y = window.scrollY;
      const dy = y - last;
      last = y;
      if (dy !== 0) travel = Math.sign(dy) === Math.sign(travel) ? travel + dy : dy;

      if (mobile || mega || y < HIDE_AFTER) setHide(false);
      else if (travel > DOWN_TO_HIDE) setHide(true);
      else if (travel < -UP_TO_SHOW) setHide(false);
      // Otherwise (tiny movements, ease-out, layout shifts) keep the current state.

      const header = headerRef.current;
      const el = document
        .elementsFromPoint(window.innerWidth / 2, 46)
        .find((e) => header && !header.contains(e) && e.closest("section,footer,.platforms,[data-theme]"));
      const host = el?.closest<HTMLElement>("[data-theme],section,footer,.platforms");
      setLight(host?.dataset.theme === "light");
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(check); };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, [mobile, mega, pathname]);

  const openMega = () => { window.clearTimeout(closeTimer.current); setMega(true); };
  const leaveMega = () => { closeTimer.current = window.setTimeout(() => setMega(false), 180); };
  const wa = whatsappLink();

  return (
    <>
      <header ref={headerRef} className={`nav${hidden ? " hide" : ""}${light ? " light" : ""}`} id="nav">
        <div className="nav-in">
          <div className="bar">
            <Link href="/" className="logo" aria-label="ByteVitals home">
              <Wordmark />
            </Link>
            <nav className="links" aria-label="Main">
              <button
                type="button"
                aria-expanded={mega}
                aria-controls="mega"
                onClick={() => setMega((m) => !m)}
                onMouseEnter={openMega}
                onMouseLeave={leaveMega}
              >
                Services
                <Icon name="down" />
              </button>
              {nav.main.map((l) => (
                <Link key={l.href} href={l.href} aria-current={pathname.startsWith(l.href) ? "page" : undefined}>
                  {l.label}
                </Link>
              ))}
            </nav>
            <div className="bar-end">
              <Link href="/contact" className="ghost">Contact</Link>
              <Link href="/free-audit" className="btn b-volt"><span className="fill" />Get a free audit</Link>
              <button
                type="button"
                className="burger"
                aria-label={mobile ? "Close menu" : "Open menu"}
                aria-expanded={mobile}
                aria-controls="mnav"
                onClick={() => setMobile((m) => !m)}
              >
                <i /><i />
              </button>
            </div>
          </div>
          <div
            className={`mega${mega ? " open" : ""}`}
            id="mega"
            role="region"
            aria-label="Services menu"
            onMouseEnter={openMega}
            onMouseLeave={leaveMega}
          >
            {nav.services.map((s) => (
              <Link key={s.href} className="m" href={s.href} tabIndex={mega ? 0 : -1}>
                <span className="ic"><Icon name={s.icon} /></span>
                <span><b>{s.label}</b><span>{s.desc}</span></span>
              </Link>
            ))}
            <div className="feat">
              <div>
                <b>Free website audit</b>
                <p>A short video and report on speed, SEO and AI visibility, in {site.auditTime}.</p>
              </div>
              <Link href="/free-audit" className="btn b-light" tabIndex={mega ? 0 : -1}><span className="fill" />Request audit</Link>
            </div>
            <Link className="m-all" href="/services" tabIndex={mega ? 0 : -1}>
              <span>All services</span>
              <Icon name="arrow" width={18} height={18} />
            </Link>
          </div>
        </div>
      </header>

      <nav className={`mnav${mobile ? " open" : ""}`} id="mnav" aria-label="Mobile" aria-hidden={!mobile}>
        <Link href="/services" tabIndex={mobile ? 0 : -1}>Services</Link>
        {nav.main.map((l) => (
          <Link key={l.href} href={l.href} tabIndex={mobile ? 0 : -1}>{l.label}</Link>
        ))}
        <Link href="/contact" tabIndex={mobile ? 0 : -1}>Contact</Link>
        <Link href="/free-audit" className="btn b-volt" tabIndex={mobile ? 0 : -1}><span className="fill" />Get a free audit</Link>
        {wa && (
          <a href={wa} className="btn b-line" style={{ color: "#fff", marginTop: 10 }} target="_blank" rel="noopener noreferrer" tabIndex={mobile ? 0 : -1}>
            <span className="fill" />
            <Icon name="wa" width={20} height={20} />Chat on WhatsApp
          </a>
        )}
      </nav>
    </>
  );
}
