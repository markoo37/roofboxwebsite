const SCROLL_DURATION_MS = 380;
/** Compact sticky shell once past the hero (bar + top padding). */
const COMPACT_NAV_OFFSET = 72;
const EXTRA_GAP = 10;

function easeOutCubic(t: number): number {
  return 1 - (1 - t) ** 3;
}

/**
 * Offset for anchoring sections under the sticky navbar.
 * Content sections always sit under the compact bar, so we must not use the
 * taller in-hero navbar height (which includes extra top margin).
 */
function getHeaderOffset(hash: string): number {
  const id = hash.startsWith("#") ? hash.slice(1) : hash;
  if (id === "fooldal") return 0;

  const sticky = document.querySelector<HTMLElement>("[data-sticky-nav]");
  const bar = sticky?.querySelector<HTMLElement>(".unified-navbar");

  if (sticky?.dataset.pastHero === "true") {
    const height = sticky.getBoundingClientRect().height;
    if (height > 0) return height + EXTRA_GAP;
  }

  if (bar) {
    // Estimate compact shell: bar height + compact padding-top (0.75rem)
    const barHeight = Math.min(bar.getBoundingClientRect().height, 64);
    return barHeight + 12 + EXTRA_GAP;
  }

  return COMPACT_NAV_OFFSET + EXTRA_GAP;
}

export function scrollToSection(hash: string) {
  const id = hash.startsWith("#") ? hash : `#${hash}`;
  const element = document.querySelector(id);
  if (!element) return;

  const target = Math.max(
    0,
    element.getBoundingClientRect().top + window.scrollY - getHeaderOffset(id),
  );
  const start = window.scrollY;
  const distance = target - start;

  if (Math.abs(distance) < 2) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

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
