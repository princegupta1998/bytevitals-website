/**
 * Loads the animation libraries on demand, after the page has rendered,
 * so they never block the first paint. Shared by every animated component.
 */
type Libs = {
  gsap: typeof import("gsap").gsap;
  ScrollTrigger: typeof import("gsap/ScrollTrigger").ScrollTrigger;
  SplitText: typeof import("gsap/SplitText").SplitText;
  Lenis: typeof import("lenis").default;
};

let pending: Promise<Libs> | null = null;

export function loadMotion(): Promise<Libs> {
  if (!pending) {
    pending = Promise.all([import("gsap"), import("gsap/ScrollTrigger"), import("gsap/SplitText"), import("lenis")]).then(
      ([g, st, sp, l]) => {
        g.gsap.registerPlugin(st.ScrollTrigger, sp.SplitText);
        return { gsap: g.gsap, ScrollTrigger: st.ScrollTrigger, SplitText: sp.SplitText, Lenis: l.default };
      },
    );
  }
  return pending;
}

/** Ask the scroll engine to re-measure (e.g. after an accordion opens). */
export const requestScrollRefresh = () => window.dispatchEvent(new Event("bv:refresh"));
