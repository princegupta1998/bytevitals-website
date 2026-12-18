"use client";

import { useEffect, useRef, useState } from "react";
import { loadMotion } from "@/lib/motion-lib";

/** Loads the WebGL orb only on larger screens, after the page is interactive. */
export default function HeroOrb() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (window.innerWidth < 720) return;
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    const start = () => {
      Promise.all([import("./Orb"), loadMotion()]).then(([{ startOrb }, { ScrollTrigger }]) => {
        const c = ref.current;
        const hero = c?.closest("section");
        if (cancelled || !c || !hero) return;
        const stop = startOrb(c, hero as HTMLElement, ScrollTrigger);
        if (!stop) return; // no GPU acceleration: keep the static background
        cleanup = stop;
        setOn(true);
      });
    };
    const hasIdle = typeof window.requestIdleCallback === "function";
    const idle = hasIdle ? window.requestIdleCallback(start, { timeout: 1200 }) : window.setTimeout(start, 300);
    return () => {
      cancelled = true;
      if (hasIdle) window.cancelIdleCallback(idle); else window.clearTimeout(idle);
      cleanup?.();
    };
  }, []);

  return (
    <>
      <div className="hero-static-bg" aria-hidden="true" style={{ opacity: on ? 0.35 : 1, transition: "opacity 1.2s" }} />
      <canvas id="orb" ref={ref} aria-hidden="true" style={{ opacity: on ? 1 : 0, transition: "opacity 1.6s" }} />
    </>
  );
}
