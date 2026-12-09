import type Lenis from "lenis";

/** The page's Lenis instance, set by SmoothScroll; null when reduced motion is on. */
let instance: Lenis | null = null;

export function setLenis(lenis: Lenis | null) {
  instance = lenis;
}

export function getLenis() {
  return instance;
}
