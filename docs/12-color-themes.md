# 12 – Color themes and the palette selector

Every colour on the live site comes from a **semantic token**: a CSS custom property named by role (`--surface`, `--hero-overlay`), never by hue. A **palette** fills every token. The default palette is rendered into `<head>` on the server; a dev-only selector can swap palettes live.

## Where things live

| File | Role |
| --- | --- |
| `src/theme/tokens.ts` | Token list, descriptions, types, JSON validation (`parsePalette`) |
| `src/theme/palettes.ts` | **Palette registry** and the default palette id |
| `src/theme/config.ts` | Selector feature flag, storage key |
| `src/theme/server.ts` | Default `:root` CSS and the pre-paint restore script |
| `src/theme/ThemeProvider.tsx` | Client state: select, edit, save, import, persist |
| `src/components/palette/*` | The floating selector and the token editor |
| `src/app/globals.css` `@theme inline` | Maps tokens to Tailwind (`bg-surface`, `text-muted-foreground`, …) |

## Add a palette

Add an entry to `palettes` in `src/theme/palettes.ts` (id, name, description, `appearance: "light" | "dark"`, all tokens). TypeScript rejects a missing token. Nothing else changes. Faster: build it in the selector’s **Customize palette**, then **Copy JSON** and paste the tokens into a new entry.

Keep `media` light: product photos are white-backed and blend with `multiply`.

## Choose the production palette

Change `DEFAULT_PALETTE` in `src/theme/palettes.ts`, or set `NEXT_PUBLIC_DEFAULT_PALETTE=<id>` at build time.

## Selector visibility

`NEXT_PUBLIC_PALETTE_SELECTOR=true|false`. Unset: on in `next dev`, off in builds. For preview deployments set it to `true` in that environment only. When off, no script reads localStorage, so earlier experiments never override the default.

## Token reference


**Backgrounds and surfaces**

| Token | Controls |
| --- | --- |
| `background` | Page ground: models, featured offer and FAQ sections, the open mobile menu. |
| `surface` | Concrete panels: model cards, How it works and Contact sections, dialog list rows. |
| `surface-elevated` | Raised cards on a surface: step cards, testimonials, the details dialog, the active period tab. |
| `surface-hover` | Recessed or hovered fills: period switch track, dialog close button, FAQ toggle. |
| `media` | Well behind product photos. Photos are white-backed and blend with multiply, so keep it light. |

**Typography**

| Token | Controls |
| --- | --- |
| `foreground` | Main text on page surfaces: headings, model names, prices, FAQ questions. |
| `muted-foreground` | Body copy: section descriptions, model taglines, step text, FAQ answers. |
| `subtle-foreground` | Small labels: kickers, spec labels, price units, struck-through prices, notes. |

**Buttons and actions**

| Token | Controls |
| --- | --- |
| `primary` | Solid buttons on page surfaces: Foglalás on model cards, mobile menu call button. |
| `primary-foreground` | Text and icons on primary buttons. |
| `primary-hover` | Primary button hover fill. |
| `secondary` | Quiet buttons on page surfaces: Részletek, the FAQ call button. |
| `secondary-foreground` | Text on secondary buttons. |
| `secondary-hover` | Secondary button hover fill. |

**Emphasis surfaces**

| Token | Controls |
| --- | --- |
| `inverse` | The page's emphasis surface: featured offer card, contact card, footer, badges, sale chips. |
| `inverse-foreground` | Text on emphasis surfaces; also their light buttons and hairlines (mixed down). |
| `inverse-muted-foreground` | Labels and secondary text on emphasis surfaces. |

**Brand accents**

| Token | Controls |
| --- | --- |
| `accent` | The single warm spark: featured flag, check marks, step icons, contact icons. |
| `accent-foreground` | Text set on a solid accent fill. |
| `accent-muted` | Soft accent tint behind accent text, such as the featured offer flag. |

**Borders and focus**

| Token | Controls |
| --- | --- |
| `border` | Hairlines: spec rows, FAQ dividers, card and button edges. |
| `border-strong` | Emphasised edges: hovered quiet buttons, light-bar menu button. |
| `ring` | Keyboard focus outlines on page surfaces. |

**Navigation**

| Token | Controls |
| --- | --- |
| `navbar-background` | Bar material once scrolled past the hero (shown at 80% over a blur). |
| `navbar-foreground` | Logo, links and the Foglalás button fill on the scrolled bar. |
| `navbar-border` | Bottom hairline of the scrolled bar. |

**Hero**

| Token | Controls |
| --- | --- |
| `hero-foreground` | Headline, eyebrow, primary CTA fill and the nav while it floats over the film. |
| `hero-muted-foreground` | Supporting copy and scroll cue over the film. |
| `hero-overlay` | Colour of the left, top and bottom film gradients; the hero fades into it. |
| `hero-overlay-strength` | Number, 0–1.5. Multiplier on every film gradient: 1 is the designed contrast, 0 shows the raw film. |

**Shadows and overlays**

| Token | Controls |
| --- | --- |
| `shadow` | Base colour of drop shadows (mixed down). |
| `scrim` | Backdrop behind the model details dialog (at 60%). |

**Functional**

| Token | Controls |
| --- | --- |
| `success` | Confirmations. Reserved: not used on the page yet. |
| `success-foreground` | Text on success fills. |
| `warning` | Warnings. Reserved: not used on the page yet. |
| `warning-foreground` | Text on warning fills. |
| `destructive` | Errors, such as a rejected palette import. |
| `destructive-foreground` | Text on destructive fills. |

Alpha variants (hairlines on dark cards, shadows, translucent bars) are derived in CSS with `color-mix()`, so tokens stay opaque `#rrggbb`.

## Intentionally not themed

- `.fj-film-vignette`: part of the film finish, like the grain.
- `.pal-*`: the selector’s own chrome, fixed so it stays legible under any palette.
- Legacy `--color-brand-*`, `--color-bg-*`, `--color-sunset` tokens and their CSS: used only by the `/?hero=sunset` preview variant and `src/components/archive`.
