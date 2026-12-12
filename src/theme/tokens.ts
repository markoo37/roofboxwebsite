/**
 * Semantic colour tokens: the one list every palette must fill.
 *
 * Each token becomes a CSS custom property of the same name (`--background`,
 * `--hero-overlay`, …) on <html>, and colour tokens are mapped into Tailwind
 * as `--color-<name>` (so `bg-surface`, `text-muted-foreground` work).
 *
 * Tokens are named by role, never by hue: two elements that happen to share
 * a colour today but do different jobs get different tokens, so a palette
 * can pull them apart.
 *
 * Alpha variants (hairlines on dark cards, shadows, translucent bars) are
 * derived in CSS with `color-mix()`, so every token here is a plain opaque
 * #rrggbb (or, for the one numeric token, a number). That keeps palettes
 * editable with a native colour picker and makes imported JSON trivial to
 * validate.
 */

export const tokenGroups = [
  { id: "surfaces", label: "Backgrounds and surfaces" },
  { id: "typography", label: "Typography" },
  { id: "actions", label: "Buttons and actions" },
  { id: "emphasis", label: "Emphasis surfaces" },
  { id: "accent", label: "Brand accents" },
  { id: "borders", label: "Borders and focus" },
  { id: "navigation", label: "Navigation" },
  { id: "hero", label: "Hero" },
  { id: "effects", label: "Shadows and overlays" },
  { id: "functional", label: "Functional" },
] as const;

export type TokenGroupId = (typeof tokenGroups)[number]["id"];

type TokenMeta = {
  group: TokenGroupId;
  /** What the token controls on the site, shown in the palette editor. */
  description: string;
};

/** Every colour token, with its role. Order is the editor's order. */
export const colorTokens = {
  /* Backgrounds and surfaces */
  background: {
    group: "surfaces",
    description: "Page ground: models, featured offer and FAQ sections, the open mobile menu.",
  },
  surface: {
    group: "surfaces",
    description: "Concrete panels: model cards, How it works and Contact sections, dialog list rows.",
  },
  "surface-elevated": {
    group: "surfaces",
    description: "Raised cards on a surface: step cards, testimonials, the details dialog, the active period tab.",
  },
  "surface-hover": {
    group: "surfaces",
    description: "Recessed or hovered fills: period switch track, dialog close button, FAQ toggle.",
  },
  media: {
    group: "surfaces",
    description: "Well behind product photos. Photos are white-backed and blend with multiply, so keep it light.",
  },

  /* Typography */
  foreground: {
    group: "typography",
    description: "Main text on page surfaces: headings, model names, prices, FAQ questions.",
  },
  "muted-foreground": {
    group: "typography",
    description: "Body copy: section descriptions, model taglines, step text, FAQ answers.",
  },
  "subtle-foreground": {
    group: "typography",
    description: "Small labels: kickers, spec labels, price units, struck-through prices, notes.",
  },

  /* Buttons and actions */
  primary: {
    group: "actions",
    description: "Solid buttons on page surfaces: Foglalás on model cards, mobile menu call button.",
  },
  "primary-foreground": { group: "actions", description: "Text and icons on primary buttons." },
  "primary-hover": { group: "actions", description: "Primary button hover fill." },
  secondary: {
    group: "actions",
    description: "Quiet buttons on page surfaces: Részletek, the FAQ call button.",
  },
  "secondary-foreground": { group: "actions", description: "Text on secondary buttons." },
  "secondary-hover": { group: "actions", description: "Secondary button hover fill." },

  /* Emphasis surfaces */
  inverse: {
    group: "emphasis",
    description: "The page's emphasis surface: featured offer card, contact card, footer, badges, sale chips.",
  },
  "inverse-foreground": {
    group: "emphasis",
    description: "Text on emphasis surfaces; also their light buttons and hairlines (mixed down).",
  },
  "inverse-muted-foreground": {
    group: "emphasis",
    description: "Labels and secondary text on emphasis surfaces.",
  },

  /* Brand accents */
  accent: {
    group: "accent",
    description: "The single warm spark: featured flag, check marks, step icons, contact icons.",
  },
  "accent-foreground": { group: "accent", description: "Text set on a solid accent fill." },
  "accent-muted": {
    group: "accent",
    description: "Soft accent tint behind accent text, such as the featured offer flag.",
  },

  /* Borders and focus */
  border: {
    group: "borders",
    description: "Hairlines: spec rows, FAQ dividers, card and button edges.",
  },
  "border-strong": {
    group: "borders",
    description: "Emphasised edges: hovered quiet buttons, light-bar menu button.",
  },
  ring: { group: "borders", description: "Keyboard focus outlines on page surfaces." },

  /* Navigation */
  "navbar-background": {
    group: "navigation",
    description: "Bar material once scrolled past the hero (shown at 80% over a blur).",
  },
  "navbar-foreground": {
    group: "navigation",
    description: "Logo, links and the Foglalás button fill on the scrolled bar.",
  },
  "navbar-border": { group: "navigation", description: "Bottom hairline of the scrolled bar." },

  /* Hero */
  "hero-foreground": {
    group: "hero",
    description: "Headline, eyebrow, primary CTA fill and the nav while it floats over the film.",
  },
  "hero-muted-foreground": {
    group: "hero",
    description: "Supporting copy and scroll cue over the film.",
  },
  "hero-overlay": {
    group: "hero",
    description: "Colour of the left, top and bottom film gradients; the hero fades into it.",
  },

  /* Shadows and overlays */
  shadow: { group: "effects", description: "Base colour of drop shadows (mixed down)." },
  scrim: { group: "effects", description: "Backdrop behind the model details dialog (at 60%)." },

  /* Functional */
  success: { group: "functional", description: "Confirmations. Reserved: not used on the page yet." },
  "success-foreground": { group: "functional", description: "Text on success fills." },
  warning: { group: "functional", description: "Warnings. Reserved: not used on the page yet." },
  "warning-foreground": { group: "functional", description: "Text on warning fills." },
  destructive: { group: "functional", description: "Errors, such as a rejected palette import." },
  "destructive-foreground": { group: "functional", description: "Text on destructive fills." },
} as const satisfies Record<string, TokenMeta>;

export type ColorTokenKey = keyof typeof colorTokens;

export const colorTokenKeys = Object.keys(colorTokens) as ColorTokenKey[];

/** Numeric tokens: same CSS-variable treatment, edited with a slider. */
export const numberTokens = {
  "hero-overlay-strength": {
    group: "hero",
    description: "Multiplier on every film gradient: 1 is the designed contrast, 0 shows the raw film.",
    min: 0,
    max: 1.5,
    step: 0.05,
  },
} as const satisfies Record<string, TokenMeta & { min: number; max: number; step: number }>;

export type NumberTokenKey = keyof typeof numberTokens;

export const numberTokenKeys = Object.keys(numberTokens) as NumberTokenKey[];

export type HexColor = `#${string}`;

export type PaletteTokens = { [K in ColorTokenKey]: HexColor } & { [K in NumberTokenKey]: number };

export type Appearance = "light" | "dark";

export type Palette = {
  id: string;
  name: string;
  description: string;
  /** Drives `color-scheme` (native controls, scrollbars). */
  appearance: Appearance;
  tokens: PaletteTokens;
};

const HEX = /^#[0-9a-f]{6}$/i;

export function isHexColor(value: unknown): value is HexColor {
  return typeof value === "string" && HEX.test(value);
}

export function isTokenNumber(key: NumberTokenKey, value: unknown): value is number {
  const { min, max } = numberTokens[key];
  return typeof value === "number" && Number.isFinite(value) && value >= min && value <= max;
}

/** CSS declarations for a token set. Values are validated, so nothing else can be injected. */
export function tokenDeclarations(tokens: PaletteTokens): [string, string][] {
  const out: [string, string][] = [];
  for (const key of colorTokenKeys) {
    if (isHexColor(tokens[key])) out.push([`--${key}`, tokens[key]]);
  }
  for (const key of numberTokenKeys) {
    if (isTokenNumber(key, tokens[key])) out.push([`--${key}`, String(tokens[key])]);
  }
  return out;
}

export type ParseResult = { ok: true; palette: Omit<Palette, "id"> } | { ok: false; error: string };

/**
 * Validate untrusted palette JSON (import, localStorage). Every token must be
 * present and well-formed; unknown tokens are rejected so typos surface.
 */
export function parsePalette(input: unknown): ParseResult {
  if (typeof input !== "object" || input === null || Array.isArray(input)) {
    return { ok: false, error: "Expected a JSON object with name, appearance and tokens." };
  }
  const data = input as Record<string, unknown>;

  const name = typeof data.name === "string" ? data.name.trim() : "";
  if (!name || name.length > 60) return { ok: false, error: "“name” must be a string of 1–60 characters." };

  const description = typeof data.description === "string" ? data.description.trim().slice(0, 160) : "";

  if (data.appearance !== "light" && data.appearance !== "dark") {
    return { ok: false, error: "“appearance” must be \"light\" or \"dark\"." };
  }

  const raw = data.tokens;
  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) {
    return { ok: false, error: "“tokens” must be an object." };
  }
  const given = raw as Record<string, unknown>;

  const known = new Set<string>([...colorTokenKeys, ...numberTokenKeys]);
  const unknown = Object.keys(given).filter((k) => !known.has(k));
  if (unknown.length) return { ok: false, error: `Unknown token${unknown.length > 1 ? "s" : ""}: ${unknown.join(", ")}.` };

  const missing = [...colorTokenKeys, ...numberTokenKeys].filter((k) => !(k in given));
  if (missing.length) {
    const shown = missing.slice(0, 4).join(", ");
    const more = missing.length > 4 ? ` and ${missing.length - 4} more` : "";
    return { ok: false, error: `Missing ${missing.length} token${missing.length > 1 ? "s" : ""}: ${shown}${more}.` };
  }

  const badColor = colorTokenKeys.filter((k) => !isHexColor(given[k]));
  if (badColor.length) {
    return { ok: false, error: `Not a #rrggbb colour: ${badColor.join(", ")}.` };
  }
  const badNumber = numberTokenKeys.filter((k) => !isTokenNumber(k, given[k]));
  if (badNumber.length) {
    const k = badNumber[0];
    return { ok: false, error: `“${k}” must be a number from ${numberTokens[k].min} to ${numberTokens[k].max}.` };
  }

  const tokens = {} as PaletteTokens;
  for (const k of colorTokenKeys) (tokens as Record<string, unknown>)[k] = (given[k] as string).toLowerCase();
  for (const k of numberTokenKeys) (tokens as Record<string, unknown>)[k] = given[k];

  return { ok: true, palette: { name, description, appearance: data.appearance, tokens } };
}

/** Swatches for previews, read from the palette's own tokens. */
export function paletteSwatches(tokens: PaletteTokens): HexColor[] {
  return [tokens.background, tokens.surface, tokens.foreground, tokens.inverse, tokens.accent];
}
