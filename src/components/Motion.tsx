"use client";

/**
 * Page motion: smooth scrolling, scroll-triggered animations, cursor and
 * magnetic buttons. The libraries are loaded after the page has rendered
 * (see lib/motion-lib), so they never delay the first paint. Hero entrances
 * are pure CSS. Scroll animations are declared with data-anim and created in
 * document order, so pinned sections never throw off later triggers.
 */
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import type Lenis from "lenis";
import { loadLenis, loadMotion, yieldToMain } from "@/lib/motion-lib";

declare global {
  interface Window {
    bvLenis?: Lenis;
    __bvReady?: boolean;
  }
}

const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = () => window.matchMedia("(pointer: fine)").matches;
const idle = (fn: () => void) =>
  typeof window.requestIdleCallback === "function" ? window.requestIdleCallback(fn, { timeout: 900 }) : window.setTimeout(fn, 200);
const cancelIdle = (id: number) =>
  typeof window.cancelIdleCallback === "function" ? window.cancelIdleCallback(id) : window.clearTimeout(id);

const PHONE = "(max-width: 720px)";

/** Count a number up from 0 (used on phones instead of GSAP). */
function countUp(c: HTMLElement) {
  const n = Number(c.dataset.count), suf = c.dataset.suffix || "";
  if (!Number.isFinite(n)) return;
  const t0 = performance.now(), dur = 1400;
  const step = (now: number) => {
    const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
    c.textContent = Math.round(n * e) + suf;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/** Show the end state of the AI answer demo (it only animates on large screens). */
function fillAi(el: HTMLElement) {
  const qEl = el.querySelector<HTMLElement>("[data-q]");
  if (qEl) qEl.textContent = el.dataset.question || "";
  el.querySelectorAll(".w, .step, .cite, .srcs, .report").forEach((n) => n.classList.add("on"));
}

function revealAll() {
  document.querySelectorAll<HTMLElement>('[data-anim="ai"]').forEach(fillAi);
  return () => {};
}

/** Lightweight scroll reveals for phones: CSS transitions toggled by IntersectionObserver. */
function lightReveal() {
  const html = document.documentElement;
  const els = Array.from(document.querySelectorAll<HTMLElement>('[data-anim="fade"],[data-anim="lines"],[data-anim="stagger"]'));
  // Anything already on screen stays visible (no flash); the rest waits below the fold.
  els.forEach((el) => {
    if (el.dataset.anim === "stagger") Array.from(el.children).forEach((c, k) => (c as HTMLElement).style.setProperty("--i", String(Math.min(k, 8))));
    if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("in");
  });
  html.classList.add("io");
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -8% 0px" });
  els.forEach((el) => { if (!el.classList.contains("in")) io.observe(el); });

  document.querySelectorAll<HTMLElement>('[data-anim="ai"]').forEach(fillAi);

  // Hero stats count up once the hero is showing.
  const counters = Array.from(document.querySelectorAll<HTMLElement>('[data-anim="hero"] [data-count]'));
  const run = () => counters.forEach(countUp);
  const waits = !!document.querySelector("[data-wait-intro]") && !html.classList.contains("intro-done") && !html.classList.contains("intro-seen") && !html.classList.contains("no-intro");
  if (waits) window.addEventListener("bv:reveal", run, { once: true }); else run();

  return () => {
    io.disconnect();
    window.removeEventListener("bv:reveal", run);
    els.forEach((el) => el.classList.remove("in"));
    html.classList.remove("io");
  };
}

export default function Motion() {
  const pathname = usePathname();

  /* ---------- smooth scroll (once, desktop pointer only) ---------- */
  useEffect(() => {
    window.__bvReady = true;
    if (reduceMotion() || !finePointer()) return;
    let cancelled = false;
    let cleanup = () => {};
    Promise.all([loadMotion(), loadLenis()]).then(([{ gsap, ScrollTrigger }, LenisCtor]) => {
      if (cancelled) return;
      const lenis = new LenisCtor({ lerp: 0.09 });
      window.bvLenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      const onClick = (e: MouseEvent) => {
        const a = (e.target as HTMLElement).closest("a");
        const href = a?.getAttribute("href") || "";
        if (!href.startsWith("#") || href.length < 2 || href === "#enquiry") return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        lenis.scrollTo(target as HTMLElement, { duration: 1.2, offset: -20 });
      };
      document.addEventListener("click", onClick);
      cleanup = () => {
        document.removeEventListener("click", onClick);
        gsap.ticker.remove(tick);
        lenis.destroy();
        window.bvLenis = undefined;
      };
    });
    return () => { cancelled = true; cleanup(); };
  }, []);

  /* ---------- cursor + magnetic buttons (once, mouse only) ---------- */
  useEffect(() => {
    if (!finePointer() || reduceMotion()) return;
    const cur = document.querySelector<HTMLElement>(".cur");
    if (!cur) return;
    let cancelled = false;
    let cleanup = () => {};
    loadMotion().then(({ gsap }) => {
      if (cancelled) return;
      cur.classList.add("on");
      const x = gsap.quickTo(cur, "x", { duration: 0.25, ease: "power3" });
      const y = gsap.quickTo(cur, "y", { duration: 0.25, ease: "power3" });
      let magnet: HTMLElement | null = null;
      const onMove = (e: MouseEvent) => {
        x(e.clientX);
        y(e.clientY);
        const t = e.target as HTMLElement;
        const view = t.closest<HTMLElement>("[data-cursor]");
        cur.classList.toggle("view", !!view);
        cur.classList.toggle("link", !!t.closest("a,button,summary,[role=button]") && !view);
        if (view) { const lbl = cur.querySelector("span"); if (lbl) lbl.textContent = view.dataset.cursor || "View"; }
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
      cleanup = () => window.removeEventListener("mousemove", onMove);
    });
    return () => { cancelled = true; cleanup(); };
  }, []);

  /* ---------- page animations (per route, after the page is idle) ---------- */
  useEffect(() => {
    const reduce = reduceMotion();
    // Keep the contact form anchor selected by the incoming quote link.
    if (window.location.hash !== "#enquiry") window.bvLenis?.scrollTo(0, { immediate: true });
    let cancelled = false;
    let teardown = () => {};

    // Phones: CSS reveals driven by IntersectionObserver. No animation library is downloaded.
    if (window.matchMedia(PHONE).matches) {
      const stop = reduce ? revealAll() : lightReveal();
      return () => { cancelled = true; stop(); };
    }

    const idleId = idle(() => {
      loadMotion().then(({ gsap, ScrollTrigger, SplitText }) => {
        if (cancelled) return;
        const mm = gsap.matchMedia();
        const startCounters: (() => void)[] = [];

        const narrow = window.matchMedia("(max-width: 720px)").matches;
        const ctx = gsap.context(() => {});
        const setup = (el: HTMLElement, i: number) => {
          {
            const prio = -i; // earlier in the page refreshes first
            const st = (vars: ScrollTrigger.Vars = {}) => ({ trigger: el, refreshPriority: prio, ...vars });
            switch (el.dataset.anim) {
              case "hero": {
                // Entrance is CSS. Here: count-up stats, floating chips parallax.
                const counters = el.querySelectorAll<HTMLElement>("[data-count]");
                counters.forEach((c) => {
                  const n = Number(c.dataset.count), suf = c.dataset.suffix || "";
                  if (reduce) return;
                  startCounters.push(() => {
                    const o = { v: 0 };
                    gsap.to(o, { v: n, duration: 1.6, ease: "power2.out", onUpdate: () => { c.textContent = Math.round(o.v) + suf; } });
                  });
                });
                const chips = el.querySelector(".chips");
                if (chips && !reduce) gsap.to(chips, { yPercent: -25, ease: "none", scrollTrigger: st({ start: "top top", end: "bottom top", scrub: true }) });
                break;
              }
              case "lines": {
                if (reduce) break;
                // Phones: a simple fade. Splitting every heading into lines is the costliest setup step.
                if (narrow) { gsap.from(el, { opacity: 0, y: 28, duration: 0.9, ease: "expo.out", scrollTrigger: st({ start: "top 92%" }) }); break; }
                const split = SplitText.create(el, { type: "lines", mask: "lines", aria: "none" });
                gsap.from(split.lines, { yPercent: 105, duration: 1.1, ease: "expo.out", stagger: 0.07, scrollTrigger: st({ start: "top 88%" }) });
                break;
              }
              case "fade": {
                if (!reduce) gsap.from(el, { opacity: 0, y: 40, duration: 1, ease: "expo.out", scrollTrigger: st({ start: "top 88%" }) });
                break;
              }
              case "stagger": {
                if (!reduce && el.children.length) gsap.from(el.children, { opacity: 0, y: 40, duration: 1, ease: "expo.out", stagger: 0.07, scrollTrigger: st({ start: "top 85%" }) });
                break;
              }
              case "words": {
                // Words start readable (muted) and turn full colour as you scroll.
                if (reduce) break;
                const split = SplitText.create(el, { type: "words", wordsClass: "w", aria: "none" });
                gsap.to(split.words, { color: "#05061A", stagger: 0.1, ease: "none", scrollTrigger: st({ start: "top 75%", end: "bottom 55%", scrub: 0.6 }) });
                break;
              }
              case "ai": {
                const q = el.dataset.question || "";
                const qEl = el.querySelector<HTMLElement>("[data-q]");
                const ans = el.querySelector<HTMLElement>("[data-ans]");
                const steps = Array.from(el.querySelectorAll<HTMLElement>(".step"));
                const cite = el.querySelector(".cite"), srcs = el.querySelector(".srcs"), report = el.querySelector(".report");
                const fill = () => {
                  if (qEl) qEl.textContent = q;
                  el.querySelectorAll(".w").forEach((w) => w.classList.add("on"));
                  [cite, srcs, report].forEach((n) => n?.classList.add("on"));
                  steps.forEach((s) => s.classList.add("on"));
                };
                if (reduce || !ans) { fill(); break; }
                const words = SplitText.create(ans, { type: "words", wordsClass: "w", aria: "none" }).words.filter((w) => !(w as HTMLElement).closest(".cite"));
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
                      gsap.fromTo(c, { scale: 1, filter: "brightness(1)" }, { scale: 0.92, filter: "brightness(0.55)", ease: "none", immediateRender: false, scrollTrigger: { trigger: cards[k + 1], refreshPriority: prio - k * 0.01, start: "top bottom", end: "top 110px", scrub: true } });
                    const desk = c.querySelector(".sp-browser, .dev.desk");
                    if (desk) gsap.from(desk, { yPercent: 12, rotate: -2, ease: "none", scrollTrigger: { trigger: c, refreshPriority: prio - k * 0.01, start: "top bottom", end: "top 110px", scrub: true } });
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
            }
          }
        };

        const finish = () => {
        // Counters start with the hero (after the intro on the home page).
        const html = document.documentElement;
        const runCounters = () => startCounters.splice(0).forEach((f) => f());
        const heroWaits = !!document.querySelector("[data-wait-intro]") && !html.classList.contains("intro-done") && !html.classList.contains("intro-seen");
        if (heroWaits) window.addEventListener("bv:reveal", runCounters, { once: true });
        else runCounters();

        // One debounced refresh for fonts, images, accordions, etc.
        let t = 0;
        const refresh = () => { window.clearTimeout(t); t = window.setTimeout(() => { ScrollTrigger.sort(); ScrollTrigger.refresh(); }, 120); };
        refresh();
        window.addEventListener("bv:refresh", refresh);
        window.addEventListener("load", refresh);
        document.fonts?.ready.then(refresh);

        teardown = () => {
          window.clearTimeout(t);
          window.removeEventListener("bv:refresh", refresh);
          window.removeEventListener("load", refresh);
          window.removeEventListener("bv:reveal", runCounters);
          mm.revert();
          ctx.revert();
        };
        };

        // Set up one section at a time, yielding in between, so the page stays responsive
        // (no long main-thread tasks while the visitor starts reading or scrolling).
        teardown = () => { mm.revert(); ctx.revert(); };
        (async () => {
          const els = Array.from(document.querySelectorAll<HTMLElement>("[data-anim]"));
          for (let i = 0; i < els.length; i++) {
            if (cancelled) return;
            ctx.add(() => setup(els[i], i));
            if (i % 2 === 1) await yieldToMain();
          }
          if (!cancelled) finish();
        })();
      });
    });

    return () => { cancelled = true; cancelIdle(idleId as number); teardown(); };
  }, [pathname]);

  return <div className="cur" aria-hidden="true"><span>View</span></div>;
}
