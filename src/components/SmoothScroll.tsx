"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { setLenis } from "@/lib/smoothScroll";

/**
 * Smooths wheel scrolling with Lenis. Native scroll stays underneath, so
 * sticky elements, find-in-page and keyboard scrolling keep working. Touch
 * keeps the device's own scrolling. Skipped for prefers-reduced-motion.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      // Fixed-length ease instead of lerp: lerp approaches the target
      // exponentially and drags a long tail; this ends cleanly at 0.45s.
      lerp: 0,
      duration: 0.35,
      easing: (t: number) => 1 - (1 - t) ** 3,
      autoRaf: true,
    });
    setLenis(lenis);

    // In-page #links: cancel the native jump and glide instead. Each section's
    // scroll-margin sets how far below the fixed nav it lands.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const link = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      const hash = link?.getAttribute("href");
      if (!hash || hash === "#") return;
      const el = hash === "#fooldal" ? null : document.querySelector<HTMLElement>(hash);
      if (hash !== "#fooldal" && !el) return;
      e.preventDefault();
      history.replaceState(null, "", hash);

      // Section top under the nav, using its own scroll-margin
      const targetOf = () =>
        el
          ? el.getBoundingClientRect().top +
            window.scrollY -
            parseFloat(getComputedStyle(el).scrollMarginTop)
          : 0;

      lenis.scrollTo(targetOf(), {
        duration: 1,
        force: true,
        easing: (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2),
        // Images loading above can move the section mid-glide: settle onto it
        onComplete: () => {
          const fix = targetOf();
          if (Math.abs(fix - window.scrollY) > 2) {
            lenis.scrollTo(fix, { duration: 0.35, force: true });
          }
        },
      });
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      setLenis(null);
      lenis.destroy();
    };
  }, []);

  return null;
}
