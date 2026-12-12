/**
 * Palette selector visibility.
 *
 * NEXT_PUBLIC_PALETTE_SELECTOR=true|false decides; when it is unset the
 * selector is on in `next dev` and off in any build. For preview
 * deployments, set NEXT_PUBLIC_PALETTE_SELECTOR=true in that environment
 * only.
 *
 * When off, nothing reads localStorage: the site renders the default palette
 * (src/theme/palettes.ts), whatever an earlier experiment saved.
 */
const flag = process.env.NEXT_PUBLIC_PALETTE_SELECTOR;

export const paletteSelectorEnabled =
  flag === "true" ? true : flag === "false" ? false : process.env.NODE_ENV === "development";

/** localStorage key for the selector's state. Bump the version in storage.ts on shape changes. */
export const THEME_STORAGE_KEY = "napfeny:theme";
