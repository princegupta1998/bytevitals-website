"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ExpressiveLogo } from "./Logo";

/** Pixel-assembly intro shown once per browser session on the home page. */
export default function Intro() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const html = document.documentElement;
    const done = () => {
      html.classList.add("intro-done");
      window.dispatchEvent(new Event("bv:reveal"));
    };
    let seen = false;
    try { seen = sessionStorage.getItem("bvIntro") === "1"; } catch { /* storage unavailable */ }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!el || seen || reduce || html.classList.contains("intro-done")) {
      if (el) el.style.display = "none";
      done();
      return;
    }
    try { sessionStorage.setItem("bvIntro", "1"); } catch { /* storage unavailable */ }
    window.bvLenis?.stop();
    const px = el.querySelectorAll(".bv-px rect");
    const R = gsap.utils.random;
    const tl = gsap.timeline({
      onComplete: () => { el.style.display = "none"; window.bvLenis?.start(); },
    });
    tl.set(el, { animation: "none" })
      .from(px, { opacity: 0, x: () => R(-2600, 2600), y: () => R(-1800, 1800), rotate: () => R(-120, 120), scale: 0.2, transformOrigin: "50% 50%", duration: 1.05, ease: "expo.out", stagger: { each: 0.005, from: "random" } })
      .from(el.querySelector(".bv-vit"), { opacity: 0, y: 500, duration: 0.8, ease: "expo.out" }, "-=.55")
      .from(el.querySelector(".bv-dot"), { scale: 0, transformOrigin: "50% 50%", duration: 0.45, ease: "back.out(3)" }, "-=.25")
      .to(el.querySelector(".bv-dot"), { scale: 1.5, transformOrigin: "50% 50%", duration: 0.13, yoyo: true, repeat: 3, ease: "power1.inOut" })
      .add(done, "+=.05")
      .to(el, { clipPath: "inset(0 0 100% 0)", duration: 0.95, ease: "expo.inOut" }, "<-.25");
    return () => { tl.kill(); window.bvLenis?.start(); };
  }, []);

  return (
    <div className="intro" ref={ref} aria-hidden="true">
      <ExpressiveLogo />
    </div>
  );
}
