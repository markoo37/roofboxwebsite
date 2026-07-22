const SCROLL_DURATION_MS = 380;
/** Matches sticky bar: pt-[18px] + content + pb-[18px] ≈ 68px */
const STICKY_NAV_HEIGHT = 68;
const EXTRA_GAP = 4;

function easeOutCubic(t: number): number {
  return 1 - (1 - t) ** 3;
}

function getHeaderOffset(): number {
  const sticky = document.querySelector<HTMLElement>("[data-sticky-nav]");
  if (sticky) {
    const height = sticky.getBoundingClientRect().height;
    if (height > 0) return height + EXTRA_GAP;
  }
  return STICKY_NAV_HEIGHT + EXTRA_GAP;
}

export function scrollToSection(hash: string) {
  const id = hash.startsWith("#") ? hash : `#${hash}`;
  const element = document.querySelector(id);
  if (!element) return;

  const target = Math.max(
    0,
    element.getBoundingClientRect().top + window.scrollY - getHeaderOffset(),
  );
  const start = window.scrollY;
  const distance = target - start;

  if (Math.abs(distance) < 2) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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
