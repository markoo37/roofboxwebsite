# Archived: scroll-cropping hero + minimal text navbar

Replaced on 2026-12-07 by the sunset hero (`src/components/Hero.tsx`,
`src/components/Story.tsx`) and the floating navbar (`src/components/FloatingNav.tsx`).

To restore: in `src/app/page.tsx` render `SiteNav` and `Hero` from this folder,
and add `data-nav="overlay"` back to `<html>` in `src/app/layout.tsx`.
Styles are still in `src/app/globals.css` (`.sh-*`, `.site-nav*`).
