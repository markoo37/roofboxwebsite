# Archived navbar (glass pill + sliding car)

Replaced on 2026-12-07 by `src/components/SiteNav.tsx` (minimal text navbar that
pairs with the scroll-cropping hero). Kept here so it can be restored:

1. In `src/app/page.tsx`, import `Header` from `@/components/archive/navbar/Header`
   and render `<Header />` instead of `<SiteNav />`.
2. Its styles still live in `src/app/globals.css` (`.site-navbar-*`,
   `.unified-navbar*`, `.nav-item-link*`, `.nav-car-indicator*`, `.nav-cta-btn*`).
3. It relies on `src/hooks/usePastHero.ts` and `src/hooks/useActiveSection.ts`.
