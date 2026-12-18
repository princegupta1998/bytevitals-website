"use client";

import { useEffect, useRef } from "react";
import { ExpressiveLogo } from "./Logo";
import { loadMotion } from "@/lib/motion-lib";

/** Pixel-assembly intro shown once per browser session on the home page. */
export default function Intro() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const html = document.documentElement;
    const reveal = () => {
      html.classList.add("intro-done");
      window.dispatchEvent(new Event("bv:reveal"));
    };
    let seen = false;
    try { seen = sessionStorage.getItem("bvIntro") === "1"; } catch { /* storage unavailable */ }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // The intro plays on tablets and desktops. Phones skip it so the page shows instantly
    // (to show it on phones too, remove the "no-intro" check here and in SiteChrome's boot script).
    if (!el || seen || reduce || html.classList.contains("intro-done") || html.classList.contains("no-intro")) {
      if (el) el.style.display = "none";
      reveal();
      return;
    }
    try { sessionStorage.setItem("bvIntro", "1"); } catch { /* storage unavailable */ }

    let cancelled = false;
    let kill = () => {};
    loadMotion().then(({ gsap }) => {
      if (cancelled) return;
      window.bvLenis?.stop();
      const R = gsap.utils.random;
      const px = el.querySelectorAll(".bv-px rect");
      const tl = gsap.timeline({ onComplete: () => { el.style.display = "none"; window.bvLenis?.start(); } });
      tl.set(el, { animation: "none" })
        .fromTo(px,
          { opacity: 0, x: () => R(-2600, 2600), y: () => R(-1800, 1800), rotate: () => R(-120, 120), scale: 0.2, transformOrigin: "50% 50%" },
          { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1, duration: 1.05, ease: "expo.out", stagger: { each: 0.005, from: "random" } })
        .fromTo(el.querySelector(".bv-vit"), { opacity: 0, y: 500 }, { opacity: 1, y: 0, duration: 0.8, ease: "expo.out" }, "-=.55")
        .fromTo(el.querySelector(".bv-dot"), { opacity: 0, scale: 0, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.45, ease: "back.out(3)" }, "-=.25")
        .to(el.querySelector(".bv-dot"), { scale: 1.5, transformOrigin: "50% 50%", duration: 0.13, yoyo: true, repeat: 3, ease: "power1.inOut" })
        .add(reveal, "+=.05")
        .to(el, { clipPath: "inset(0 0 100% 0)", duration: 0.95, ease: "expo.inOut" }, "<-.25");
      kill = () => { tl.kill(); window.bvLenis?.start(); };
    }).catch(() => { el.style.display = "none"; reveal(); });
    return () => { cancelled = true; kill(); };
  }, []);

  return (
    <div className="intro" ref={ref} aria-hidden="true">
      <ExpressiveLogo />
    </div>
  );
}
