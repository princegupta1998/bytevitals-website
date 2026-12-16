"use client";

/**
 * All page motion lives here: smooth scrolling (Lenis), scroll-triggered
 * animations (GSAP + ScrollTrigger + SplitText), the custom cursor and
 * magnetic buttons. Animations are declared in markup with data-anim and
 * are created in document order, so every trigger accounts for pinned
 * sections above it.
 */
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, SplitText);

declare global {
  interface Window {
    bvLenis?: Lenis;
    __bvReady?: boolean;
  }
}

const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = () => window.matchMedia("(pointer: fine)").matches;

export default function Motion() {
  const pathname = usePathname();

  /* ---------- smooth scroll (once) ---------- */
  useEffect(() => {
    if (reduceMotion()) return;
    const lenis = new Lenis({ lerp: 0.09 });
    window.bvLenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Smooth in-page anchor links.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      if (!href.startsWith("#") || href.length < 2) return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target as HTMLElement, { duration: 1.2 });
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
      window.bvLenis = undefined;
    };
  }, []);

  /* ---------- cursor + magnetic (once, delegated) ---------- */
  useEffect(() => {
    if (!finePointer() || reduceMotion()) return;
    const cur = document.querySelector<HTMLElement>(".cur");
    if (!cur) return;
    const x = gsap.quickTo(cur, "x", { duration: 0.25, ease: "power3" });
    const y = gsap.quickTo(cur, "y", { duration: 0.25, ease: "power3" });
    let magnet: HTMLElement | null = null;
    const onMove = (e: MouseEvent) => {
      x(e.clientX);
      y(e.clientY);
      const t = e.target as HTMLElement;
      const interactive = t.closest<HTMLElement>("a,button,summary,[role=button]");
      const view = t.closest<HTMLElement>("[data-cursor]");
      cur.classList.toggle("view", !!view);
      if (view) { const lbl = cur.querySelector("span"); if (lbl) lbl.textContent = view.dataset.cursor || "View"; }
      cur.classList.toggle("link", !!interactive && !view);
      const m = t.closest<HTMLElement>(".magnetic");
      if (m !== magnet) {
        if (magnet) gsap.to(magnet, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1,.45)" });
        magnet = m;
      }
      if (m) {
        const b = m.getBoundingClientRect();
        gsap.to(m, { x: (e.clientX - b.left - b.width / 2) * 0.25, y: (e.clientY - b.top - b.height / 2) * 0.3, duration: 0.4, ease: "power3" });
      }
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  /* ---------- page animations (per route) ---------- */
  useEffect(() => {
    const reduce = reduceMotion();
    window.bvLenis?.scrollTo(0, { immediate: true });
    const mm = gsap.matchMedia();
    const hero: { play: (() => void) | null } = { play: null };

    const ctx = gsap.context(() => {
      const els = Array.from(document.querySelectorAll<HTMLElement>("[data-anim]"));
      const prio = (i: number) => -i; // earlier in the page refreshes first

      els.forEach((el, i) => {
        const type = el.dataset.anim;
        const st = (vars: ScrollTrigger.Vars = {}) => ({ trigger: el, refreshPriority: prio(i), ...vars });

        switch (type) {
          case "hero": {
            const lines = el.querySelector("[data-hero-title]");
            const parts = el.querySelectorAll<HTMLElement>("[data-hero-el]");
            gsap.set(parts, { visibility: "visible" });
            if (reduce || !lines) return;
            const split = SplitText.create(lines, { type: "lines", mask: "lines" });
            const tl = gsap.timeline({ paused: true });
            tl.from(split.lines, { yPercent: 105, duration: 1.2, ease: "expo.out", stagger: 0.08 });
            const fades = el.querySelectorAll("[data-hero-fade]");
            const chipEls = el.querySelectorAll(".chip");
            const stats = el.querySelectorAll(".stat");
            if (fades.length) tl.from(fades, { opacity: 0, y: 20, duration: 1, ease: "expo.out", stagger: 0.08 }, 0.3);
            if (chipEls.length) tl.from(chipEls, { opacity: 0, y: 30, scale: 0.9, duration: 1, ease: "expo.out", stagger: 0.12 }, 0.55);
            if (stats.length) tl.from(stats, { opacity: 0, y: 20, duration: 0.9, ease: "expo.out", stagger: 0.06 }, 0.6);
            el.querySelectorAll<HTMLElement>("[data-count]").forEach((c) => {
              const n = Number(c.dataset.count), suf = c.dataset.suffix || "", o = { v: 0 };
              tl.to(o, { v: n, duration: 1.6, ease: "power2.out", onUpdate: () => { c.textContent = Math.round(o.v) + suf; } }, 0.6);
            });
            el.querySelectorAll<HTMLElement>(".chip").forEach((c, k) =>
              gsap.to(c, { yPercent: k % 2 ? 12 : -12, duration: 3 + k, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 1.6 }));
            const chips = el.querySelector(".chips");
            if (chips) gsap.to(chips, { yPercent: -25, ease: "none", scrollTrigger: st({ start: "top top", end: "bottom top", scrub: true }) });
            hero.play = () => tl.play();
            if (!el.hasAttribute("data-wait-intro")) tl.play();
            break;
          }
          case "lines": {
            const split = SplitText.create(el, { type: "lines", mask: "lines" });
            if (!reduce) gsap.from(split.lines, { yPercent: 105, duration: 1.1, ease: "expo.out", stagger: 0.07, scrollTrigger: st({ start: "top 88%" }) });
            break;
          }
          case "fade": {
            if (!reduce) gsap.from(el, { opacity: 0, y: 40, duration: 1, ease: "expo.out", scrollTrigger: st({ start: "top 88%" }) });
            break;
          }
          case "stagger": {
            if (!reduce) gsap.from(el.children, { opacity: 0, y: 40, duration: 1, ease: "expo.out", stagger: 0.07, scrollTrigger: st({ start: "top 85%" }) });
            break;
          }
          case "words": {
            const split = SplitText.create(el, { type: "words", wordsClass: "w" });
            if (reduce) gsap.set(split.words, { opacity: 1 });
            else gsap.to(split.words, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: st({ start: "top 75%", end: "bottom 55%", scrub: 0.6 }) });
            break;
          }
          case "ai": {
            const q = el.dataset.question || "";
            const qEl = el.querySelector<HTMLElement>("[data-q]");
            const ans = el.querySelector<HTMLElement>("[data-ans]");
            const steps = Array.from(el.querySelectorAll<HTMLElement>(".step"));
            const cite = el.querySelector(".cite"), srcs = el.querySelector(".srcs"), report = el.querySelector(".report");
            const words = ans ? SplitText.create(ans, { type: "words", wordsClass: "w" }).words.filter((w) => !(w as HTMLElement).closest(".cite")) : [];
            const fill = () => {
              if (qEl) qEl.textContent = q;
              words.forEach((w) => (w as HTMLElement).classList.add("on"));
              [cite, srcs, report].forEach((n) => n?.classList.add("on"));
              steps.forEach((s) => s.classList.add("on"));
            };
            if (reduce) { fill(); break; }
            mm.add("(min-width: 1101px)", () => {
              const s = { q: 0, a: 0 };
              gsap.timeline({ scrollTrigger: st({ start: "top top", end: "+=1600", pin: el.querySelector(".ai-pin") as HTMLElement, scrub: 0.5 }) })
                .to(s, { q: 1, duration: 1, ease: "none", onUpdate: () => {
                  if (qEl) qEl.textContent = q.slice(0, Math.round(q.length * s.q));
                  steps.forEach((x, k) => x.classList.toggle("on", k === 0));
                } })
                .to(s, { a: 1, duration: 2, ease: "none", onUpdate: () => {
                  const n = Math.round(words.length * s.a);
                  words.forEach((w, k) => (w as HTMLElement).classList.toggle("on", k < n));
                  steps.forEach((x, k) => x.classList.toggle("on", k <= Math.min(2, Math.floor(s.a * 3 + 0.6))));
                  cite?.classList.toggle("on", s.a > 0.25);
                  srcs?.classList.toggle("on", s.a > 0.85);
                  report?.classList.toggle("on", s.a > 0.97);
                } })
                .to({}, { duration: 0.5 });
            });
            mm.add("(max-width: 1100px)", fill);
            break;
          }
          case "hscroll": {
            const track = el.querySelector<HTMLElement>(".track");
            const bar = el.querySelector(".pbar i");
            if (!track || reduce) break;
            mm.add("(min-width: 721px)", () => {
              const dist = () => track.scrollWidth - window.innerWidth;
              gsap.to(track, { x: () => -dist(), ease: "none", scrollTrigger: st({ start: "top top", end: () => "+=" + dist(), pin: true, scrub: 0.6, invalidateOnRefresh: true }) });
              if (bar) gsap.to(bar, { scaleX: 1, ease: "none", scrollTrigger: st({ start: "top top", end: () => "+=" + dist(), scrub: 0.6, invalidateOnRefresh: true }) });
            });
            break;
          }
          case "stack": {
            if (reduce) break;
            mm.add("(min-width: 1101px)", () => {
              const cards = Array.from(el.querySelectorAll<HTMLElement>(".case"));
              cards.forEach((c, k) => {
                if (k < cards.length - 1)
                  gsap.to(c, { scale: 0.92, filter: "brightness(.55)", ease: "none", scrollTrigger: { trigger: cards[k + 1], refreshPriority: prio(i) - k * 0.01, start: "top bottom", end: "top 110px", scrub: true } });
                const desk = c.querySelector(".dev.desk");
                if (desk) gsap.from(desk, { yPercent: 16, rotate: -2.5, ease: "none", scrollTrigger: { trigger: c, refreshPriority: prio(i) - k * 0.01, start: "top bottom", end: "top 110px", scrub: true } });
              });
            });
            break;
          }
          case "wordmark": {
            if (reduce || !el.querySelector(".bv-px rect")) break;
            gsap.from(el.querySelectorAll(".bv-px rect"), { opacity: 0, scale: 0, rotate: 45, transformOrigin: "50% 50%", ease: "none", stagger: { each: 0.01, from: "random" }, scrollTrigger: st({ start: "top 98%", end: "center 75%", scrub: 0.6 }) });
            gsap.from(el.querySelector(".bv-vit"), { opacity: 0, yPercent: 30, ease: "none", scrollTrigger: st({ start: "top 90%", end: "center 75%", scrub: 0.6 }) });
            break;
          }
          case "ring": {
            if (!reduce) gsap.to(el, { rotate: 90, scale: 1.3, ease: "none", scrollTrigger: st({ start: "top bottom", end: "bottom top", scrub: true }) });
            break;
          }
        }
      });
    });

    // The intro overlay (home page) calls this when it starts revealing the page.
    const onReveal = () => hero.play?.();
    window.addEventListener("bv:reveal", onReveal);
    if (document.documentElement.classList.contains("intro-done")) hero.play?.();

    const raf = requestAnimationFrame(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    });
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    window.__bvReady = true;

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("bv:reveal", onReveal);
      window.removeEventListener("load", onLoad);
      mm.revert();
      ctx.revert();
    };
  }, [pathname]);

  return <div className="cur" aria-hidden="true"><span>View</span></div>;
}
