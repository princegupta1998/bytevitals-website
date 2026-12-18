/**
 * Loads the animation libraries on demand, after the page has rendered,
 * so they never block the first paint. Shared by every animated component.
 */
type Libs = {
  gsap: typeof import("gsap").gsap;
  ScrollTrigger: typeof import("gsap/ScrollTrigger").ScrollTrigger;
  SplitText: typeof import("gsap/SplitText").SplitText;
};

let pending: Promise<Libs> | null = null;

export function loadMotion(): Promise<Libs> {
  if (!pending) {
    pending = Promise.all([import("gsap"), import("gsap/ScrollTrigger"), import("gsap/SplitText")]).then(
      ([g, st, sp]) => {
        g.gsap.registerPlugin(st.ScrollTrigger, sp.SplitText);
        return { gsap: g.gsap, ScrollTrigger: st.ScrollTrigger, SplitText: sp.SplitText };
      },
    );
  }
  return pending;
}

/** Smooth scrolling is desktop-only, so phones never download it. */
export const loadLenis = () => import("lenis").then((m) => m.default);

/** Give the browser a chance to handle input and paint between chunks of setup work. */
export const yieldToMain = (): Promise<void> => {
  const s = (globalThis as { scheduler?: { yield?: () => Promise<void> } }).scheduler;
  return s?.yield ? s.yield() : new Promise((r) => setTimeout(r, 0));
};

/** Ask the scroll engine to re-measure (e.g. after an accordion opens). */
export const requestScrollRefresh = () => window.dispatchEvent(new Event("bv:refresh"));
