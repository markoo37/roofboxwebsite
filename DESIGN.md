---
name: Napfény tetőbox
description: Roof box rental in Szeged — everything in its place, facts at a glance.
colors:
  asphalt-ink: "#0d0d0d"
  forest-shadow: "#0f100c"
  paper-white: "#ffffff"
  garage-concrete: "#f4f3f1"
  concrete-deep: "#edece9"
  graphite: "#3d424a"
  slate: "#5b6069"
  road-dust: "#80858d"
  napfeny-amber: "#f4a950"
  hairline: "rgba(13, 13, 13, 0.1)"
typography:
  display:
    fontFamily: "Space Grotesk, system-ui, sans-serif"
    fontSize: "clamp(3rem, 7.2vw, 7.5rem)"
    fontWeight: 600
    lineHeight: 0.95
    letterSpacing: "-0.05em"
  headline:
    fontFamily: "Space Grotesk, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 4.6vw, 3.5rem)"
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: "-0.045em"
  statement:
    fontFamily: "Space Grotesk, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 3.5vw, 2.875rem)"
    fontWeight: 500
    lineHeight: 1.16
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Space Grotesk, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.03em"
  figure:
    fontFamily: "Space Grotesk, system-ui, sans-serif"
    fontSize: "2rem"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.04em"
    fontFeature: "tnum"
  lede:
    fontFamily: "Satoshi, system-ui, sans-serif"
    fontSize: "clamp(1.0625rem, 1.3vw, 1.1875rem)"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "-0.005em"
  body:
    fontFamily: "Satoshi, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.55
  kicker:
    fontFamily: "Satoshi, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.4
  label:
    fontFamily: "Satoshi, system-ui, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.14em"
rounded:
  badge: "0.375rem"
  button-inset: "0.5rem"
  button: "0.625rem"
  tray: "0.75rem"
  card: "1.5rem"
  card-compact: "1.25rem"
  circle: "999px"
spacing:
  gutter: "clamp(1.25rem, 4vw, 3.5rem)"
  page-max: "90rem"
  section: "clamp(4.5rem, 8vw, 7rem)"
  section-head-gap: "clamp(2.5rem, 5vw, 3.5rem)"
  card-padding: "1.5rem"
  grid-gap: "1rem"
  nav-height: "4rem"
components:
  button-solid:
    backgroundColor: "{colors.asphalt-ink}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.button}"
    height: "3rem"
    padding: "0 1.375rem"
  button-ghost:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.asphalt-ink}"
    rounded: "{rounded.button}"
    height: "3rem"
    padding: "0 1.375rem"
  button-light:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.asphalt-ink}"
    rounded: "{rounded.button}"
    height: "3rem"
    padding: "0 1.375rem"
  segmented-tray:
    backgroundColor: "{colors.concrete-deep}"
    rounded: "{rounded.tray}"
    padding: "0.25rem"
  segmented-thumb:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.asphalt-ink}"
    rounded: "{rounded.button-inset}"
    height: "2.75rem"
  card-concrete:
    backgroundColor: "{colors.garage-concrete}"
    textColor: "{colors.asphalt-ink}"
    rounded: "{rounded.card}"
    padding: "1.5rem"
  card-ink:
    backgroundColor: "{colors.asphalt-ink}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.card}"
    padding: "clamp(1.75rem, 3vw, 2.5rem)"
  badge:
    backgroundColor: "{colors.asphalt-ink}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.badge}"
    padding: "0.4375rem 0.75rem"
  facts-band:
    backgroundColor: "{colors.forest-shadow}"
    textColor: "{colors.paper-white}"
---

# Design System: Napfény tetőbox

## Overview

**Creative North Star: "The Well-Packed Car"**

Everything has its place, and you can see it at a glance. The system treats a page the way a good packer treats a roof box: tidy compartments, nothing loose, the heavy things low and the things you need first on top. Facts (price, litres, opening side, load, pickup day) are laid out as labelled specs in hairline-divided rows, so a visitor can read the whole offer in seconds. Atmosphere comes from one large, dark landscape photograph at the top. Everything below it is calm, near-monochrome and practical.

The feel is practical premium: Asphalt Ink type on white and Garage Concrete surfaces, generous whitespace between sections and tight, orderly spacing within them. Components are calm and tactile: solid black or white fills, softly rounded rectangles, a small press-in on tap, no shadows at rest. Colour is used sparingly. Napfény Amber appears only on black surfaces, as a small warm signal.

The previous blue system is legacy and must not appear in new or restyled work. That means cobalt `#1e6bff` accents, uppercase blue eyebrows, uppercase section titles, blue glows and 4px corners.

**Key Characteristics:**
- One dark hero photograph, then quiet light sections.
- Near-monochrome palette (Asphalt Ink, Paper White, Garage Concrete) with one warm accent used only on black.
- Space Grotesk for anything read as a headline or a number; Satoshi for reading text.
- Large, sentence-case titles with tight negative tracking; never uppercase titles.
- Specs as labelled rows with hairline dividers (small uppercase label above a medium value).
- Soft-rectangle buttons (10px), large-radius cards (24px), flat surfaces separated by tone, not shadow.
- Motion is short, critically damped and interruptible; content fades up once as it enters.

## Colors

A near-monochrome, warm-neutral palette: ink on paper and concrete, with a single amber spark reserved for dark surfaces.

### Primary
- **Asphalt Ink** (#0d0d0d): the system's voice. Headlines, primary text, solid buttons, the contact card, badges, the FAQ open-state chip. It is the "primary colour": emphasis comes from ink density, not hue.

### Secondary
- **Napfény Amber** (#f4a950): the brand's sunshine. Used only on Asphalt Ink or Forest Shadow surfaces, for small icons (contact rows, intro icons), the bento price-card title, and the intro dot arrow. Never on white or concrete, where it fails contrast.

### Neutral
- **Paper White** (#ffffff): default section background (intro, bento, models, FAQ); light buttons on dark surfaces.
- **Garage Concrete** (#f4f3f1): model cards and the contact section background; the warm surface that holds content.
- **Concrete Deep** (#edece9): recessed controls inside concrete or white areas: segmented-control tray, bento link cards, FAQ toggle chip.
- **Forest Shadow** (#0f100c): sampled from the hero photograph's darkest tones. The facts band under the hero, the stacked-hero background on portrait screens, and the dark frosted nav material, so the band reads as part of the photo.
- **Graphite** (#3d424a): body copy, taglines, FAQ answers, section descriptions.
- **Slate** (#5b6069): secondary notes under figures (e.g. per-day price equivalents).
- **Road Dust** (#80858d): kickers, spec labels, units ("/ nap"), the muted half of statements.
- **Hairline** (rgba(13, 13, 13, 0.1)): dividers between FAQ items, spec rows and list rows on light surfaces. On dark surfaces use white at 12–14% instead.

### Named Rules
**The Amber-Only-On-Black Rule.** Napfény Amber appears only on Asphalt Ink or Forest Shadow. On light surfaces, emphasis is ink and weight, never colour.

**The No-Cobalt Rule.** The legacy blue (`#1e6bff` and its tints, `--color-brand-accent*`) is retired. Any section being touched migrates off it.

## Typography

**Display Font:** Space Grotesk (with system-ui, sans-serif)
**Body Font:** Satoshi (with system-ui, sans-serif)

**Character:** Space Grotesk's squared, slightly technical letterforms give headlines and numbers the feel of a spec sheet with personality. Satoshi keeps reading text friendly and neutral. Large sizes are tracked tight, small labels tracked open.

### Hierarchy
- **Display** (600, clamp(3rem, 7.2vw, 7.5rem), 0.95): the hero headline only. Tracked −0.05em, balanced wrapping.
- **Headline** (500, clamp(2.25rem, 4.6vw, 3.5rem), 1.04): section titles ("Bérelhető tetőboxok", "Ami leggyakrabban felmerül"). Sentence case, −0.045em, max ~12–18ch so titles break into deliberate two- or three-line stacks.
- **Statement** (500, clamp(1.75rem, 3.5vw, 2.875rem), 1.16): the intro paragraph-as-headline, with its second sentence in Road Dust.
- **Title** (500, 1.5rem, 1.15): card names, feature titles, bento card titles. FAQ questions use the same style at clamp(1.0625rem, 1.5vw, 1.25rem).
- **Figure** (500, 2rem, tabular figures): prices. Big stat figures (the bento price card) step up to 600 at clamp(3rem, 5.5vw, 4.5rem). Spec values use Space Grotesk 500 at 1–1.1875rem, also tabular.
- **Lede** (Satoshi 500, clamp(1.0625rem, 1.3vw, 1.1875rem), 1.5): hero subline; max 30rem.
- **Body** (Satoshi 400, 0.9375–1rem, 1.5–1.6): descriptions, taglines, answers. FAQ answers cap at 60ch.
- **Kicker** (Satoshi 500, 0.875rem): small sentence-case line above a section title, in Road Dust ("Flottánk · 3 modell").
- **Label** (Satoshi 600, 0.6875rem, +0.14em, uppercase): spec and fact labels only ("NAPI DÍJ", "ŰRTARTALOM"). The hero eyebrow uses 0.75rem at +0.16em.

### Named Rules
**The Sentence-Case Titles Rule.** Titles are sentence case with negative tracking. Uppercase is reserved for tiny labels above a value.

**The Numbers-Are-Display Rule.** Any figure a visitor compares (price, litres, kg) is set in Space Grotesk with tabular figures, so values align and don't jitter when they change.

## Layout

- **Container:** one shared container: max 90rem (`--page-max`) plus a fluid gutter of clamp(1.25rem, 4vw, 3.5rem). Hero text, nav brand and section content all start on the same left edge.
- **Sections:** stack vertically with clamp(4.5rem, 8vw, 7rem) block padding.
- **Section header:** a two-column head on ≥900px: kicker and headline on the left, description (and any control, such as the period switch) bottom-aligned on the right, max 25rem. It stacks on narrow screens. Content starts clamp(2.5rem, 5vw, 3.5rem) below the head.
- **Grids:** use a 1rem gap.
  - **Model cards:** one column on phones, a horizontal media-and-body card from 640–1023px, three columns from 1024px.
  - **FAQ:** a 1fr / 1.55fr split from 900px, with the intro column sticky (top 6.5rem).
  - **Contact:** card and map side by side from 1024px.
- **Hero:**
  - **Wide screens** (≥1100px and aspect ≥3:2): full-viewport photo with text in its empty top-left, cropped from the top so the subject stays below the text, and a Forest Shadow facts band beneath.
  - **Portrait and narrow screens:** the photo sits on top (≈48svh) and the text follows on Forest Shadow, so text never covers the subject.
- **Top bar:** fixed, 4rem tall, three-column grid: brand left, link tray centred (≥900px), actions right.
- **Breakpoints in use:** 480, 640, 768, 900, 1024px, plus the 1100px / 3:2 hero switch.

### Named Rules
**The Never-Cover-The-Subject Rule.** Text and components on photography sit in the photo's empty space. If a layout can't keep them clear, the photo and text stack instead.

## Elevation & Depth

Flat by default; depth comes from tone and material, not shadow. Surfaces step from Paper White to Garage Concrete to Concrete Deep to signal containment, and from light sections into the dark contact card or facts band for emphasis. Floating chrome uses frosted materials (backdrop blur with saturation) so content can be felt passing underneath. Shadows are rare, small and only on elements that genuinely float above a surface.

### Shadow Vocabulary
- **Thumb lift** (`box-shadow: 0 1px 2px rgba(13,13,13,0.08), 0 3px 10px rgba(13,13,13,0.06)`): the white thumb of a segmented control, sitting above its tray.
- **Active tab** (`box-shadow: 0 1px 2px rgba(15,23,42,0.08)`): the selected link inside the nav tray.
- **Floating panel** (`box-shadow: 0 24px 48px -20px rgba(15,23,42,0.35)`): the mobile menu panel dropping below the bar.

### Named Rules
**The Flat-At-Rest Rule.** Cards, buttons and sections carry no shadow at rest. A shadow means "this floats above something".

**The Material-Matches-Ground Rule.** The nav's material follows what it sits on. It is clear over the hero top, dark frosted over the hero once scrolled, and light frosted over light sections. Never stack a light translucent surface on another light translucent surface.

## Shapes

Soft rectangles at two scales. Interactive controls use a small, consistent radius: buttons 10px, inset items 8px, trays 12px, so nested corners stay concentric (outer radius = inner radius + padding). Content containers (model cards, contact card, map, bento photo) use a generous 24px; bento link cards and the nav panel use 20px. True circles are kept only for icon-only marks (card arrows, the intro dot, progress dots). Borders are rare. Separation comes from hairlines inside containers and tonal steps between them.

### Named Rules
**The No-Pills Rule.** Text buttons, trays and badges are soft rectangles, never fully rounded pills. Circles are for icon-only marks.

## Components

### Buttons
Calm and tactile: flat fills and a quick press-in.
- **Shape:** softly rounded rectangle (10px). Min height 3rem (2.75rem in the nav), horizontal padding ~1.375rem, Satoshi 600 at 0.9375rem.
- **Solid:** Asphalt Ink fill, white text. The primary action on light surfaces ("Foglalás" on model cards).
- **Ghost:** white fill with a 1px inset ink hairline (12% opacity). The secondary action on light surfaces ("Részletek", "Kérdezz telefonon").
- **Light / Outline-light:** on dark surfaces, white fill with ink text for the primary action ("Hívás most"), or transparent with a 24% white inset line for the secondary one.
- **Glass:** on photography, white at 10% with a 30% white border and backdrop blur; turns solid under reduced transparency.
- **Press:** scale 0.97 within 80ms on `:active` (feedback on press, not release). Hover (fine pointers only) deepens the fill or the inset line. Focus shows a 2px ring in the current text colour, offset 3px.

### Segmented Control
- **Style:** Concrete Deep tray (12px radius, 0.25rem padding) holding equal-width segments; a white thumb (8px radius, thumb-lift shadow) slides under the selected one.
- **Behaviour:** commits on pointer-down. The thumb slides in 320ms on a critically damped curve (cubic-bezier(0.32, 0.72, 0, 1)) and retargets mid-flight. Radio semantics with arrow-key navigation. Inactive labels are muted grey and turn ink on hover.

### Cards / Containers
- **Model card:** Garage Concrete, 24px radius, no border or shadow. Product shots blend into the surface with multiply. Body padding 1.5rem. Inside, top to bottom: muted fit line, title, tagline (two lines reserved so rows align across cards), three-column spec row between hairlines, price figure with unit and note, and a two-button action row pinned to the bottom.
- **Ink card:** Asphalt Ink, 24px radius, generous padding. Holds the most important action of a section (the contact card leads with the phone number in large Space Grotesk). Rows are divided by white hairlines; icons sit in 8px-radius chips of white at 8%, tinted Napfény Amber.
- **Bento link card:** Concrete Deep, 20px radius, title top-left, circular ink arrow top-right that rotates 45° on hover.

### Navigation
- **Style:** fixed top bar. The brand wordmark (Space Grotesk 600, −0.03em, with a small ™) sits left. Links sit in a frosted tray (12px radius) with the active link on a white 8px-radius tab. A "Foglalás" action sits right.
- **States:** clear over the hero top, dark frosted (Forest Shadow at 60% + blur) after scrolling within the hero, light frosted (rgba(245,247,250,0.8) + blur + bottom hairline) over light sections. The action flips between white-on-dark and ink-on-light to match.
- **Mobile:** below 900px the links move into a "Menü" panel that scales in from the top right (where the button is). It closes on Escape, on link tap and on resize to desktop.

### Facts Band / Spec Row (signature)
The system's signature: labelled facts in equal columns. The label is the small uppercase Road Dust (or 60% white) style; the value is Space Grotesk 500 below it. Columns are separated by hairlines. Under the hero it runs on Forest Shadow as four columns (two on phones). Inside cards it shows three columns between top and bottom hairlines. Values are always read from product data, never typed in by hand.

### FAQ Accordion
- **Style:** no container. Questions in title style sit between hairlines, and an 8px-radius Concrete Deep chip holds a "+".
- **Open state:** the chip turns ink and the "+" rotates 45° into "×". The answer panel expands via a grid-row transition, and its text fades in 60ms after the expansion starts, fading out faster on close.

### Motion (applies across components)
- **Entrance:** blocks fade up once as they enter the viewport: 20px rise on a critically damped spring (~0.8s, no bounce), with opacity on a 0.5s ease-out. Blocks that enter together stagger by 80–120ms.
- **Easing:** cubic-bezier(0.22, 1, 0.36, 1) for state changes.
- **Reduced motion:** movement is removed and fades remain.

## Do's and Don'ts

### Do:
- **Do** start every new section from the shared head (Road Dust kicker, sentence-case headline at clamp(2.25rem, 4.6vw, 3.5rem), Graphite description on the right).
- **Do** present comparable facts as labelled spec rows with hairlines and tabular Space Grotesk values.
- **Do** keep text off the photo's subject; stack photo and text when the crop can't stay clear.
- **Do** use 10px buttons, 8px inset items, 12px trays and 24px cards; keep nested corners concentric.
- **Do** give every interactive element press feedback (scale 0.97) and a visible 2px focus ring; keep touch targets ≥44px.
- **Do** derive prices, capacities and counts from `src/data/products.ts`, never hard-code them in copy.

### Don't:
- **Don't** use the legacy blue: cobalt `#1e6bff`, blue eyebrows, blue glows or tinted blue card hovers.
- **Don't** set section titles in uppercase, or use uppercase anywhere except tiny labels above a value.
- **Don't** use fully rounded pill buttons, trays or badges.
- **Don't** put Napfény Amber on white or Garage Concrete.
- **Don't** add drop shadows to cards or buttons at rest.
- **Don't** place components over the bridge-and-car subject of the hero photograph.
