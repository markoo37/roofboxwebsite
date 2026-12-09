import { getLenis } from "./smoothScroll";

const SCROLL_DURATION_MS = 380;
/** Compact sticky shell once past the hero (bar + top padding). */
const COMPACT_NAV_OFFSET = 108;
const EXTRA_GAP = 12;

function easeOutCubic(t: number): number {
  return 1 - (1 - t) ** 3;
}

/**
 * Offset for anchoring sections under the sticky navbar.
 * Non-hero sections always sit under the compact bar - never use the tall
 * in-hero navbar height, or scroll targets can land back in hero territory
 * and re-expand the bar.
 */
function getHeaderOffset(hash: string): number {
  const id = hash.startsWith("#") ? hash.slice(1) : hash;
  if (id === "fooldal") return 0;

  const sticky = document.querySelector<HTMLElement>("[data-sticky-nav]");

  if (sticky?.dataset.pastHero === "true") {
    const height = sticky.getBoundingClientRect().height;
    if (height > 0) return height + EXTRA_GAP;
  }

  // Heading to a content section: always assume compact shell metrics.
  return COMPACT_NAV_OFFSET + EXTRA_GAP;
}

export function scrollToSection(hash: string) {
  const id = hash.startsWith("#") ? hash.slice(1) : hash;
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  // With Lenis running, let it glide so wheel smoothing and jumps share one motion
  const lenis = getLenis();
  if (lenis) {
    if (id === "fooldal") {
      lenis.scrollTo(0, { duration: 0.9 });
      return;
    }
    const el = document.querySelector<HTMLElement>(`#${id}`);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - getHeaderOffset(id);
    lenis.scrollTo(Math.max(top, 130), { duration: 0.9 });
    return;
  }

  // Főoldal always goes to the absolute top of the page
  if (id === "fooldal") {
    const start = window.scrollY;
    if (Math.abs(start) < 2) return;

    if (prefersReducedMotion) {
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    let startTime: number | null = null;
    function step(currentTime: number) {
      if (startTime === null) startTime = currentTime;
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / SCROLL_DURATION_MS, 1);
      window.scrollTo(0, start * (1 - easeOutCubic(progress)));
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
    return;
  }

  const element = document.querySelector(`#${id}`);
  if (!element) return;

  const rawTarget =
    element.getBoundingClientRect().top + window.scrollY - getHeaderOffset(id);

  // Content sections must never land in the hero "expand" scroll zone.
  const minContentY = 130;
  const target = Math.max(rawTarget, minContentY);
  const start = window.scrollY;
  const distance = target - start;

  if (Math.abs(distance) < 2) return;

  if (prefersReducedMotion) {
    window.scrollTo({ top: target, behavior: "auto" });
    return;
  }

  let startTime: number | null = null;

  function step(currentTime: number) {
    if (startTime === null) startTime = currentTime;
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / SCROLL_DURATION_MS, 1);

    window.scrollTo(0, start + distance * easeOutCubic(progress));

    if (progress < 1) {
      requestAnimationFrame(step);
    }
  }

  requestAnimationFrame(step);
}
