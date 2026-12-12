import { THEME_STORAGE_KEY } from "./config";
import { getBuiltInPalette } from "./palettes";
import { parsePalette, type Palette, type PaletteTokens } from "./tokens";

/** What the selector keeps in localStorage. */
export type StoredTheme = {
  v: 1;
  /** Built-in or custom palette id. */
  activeId: string;
  /** Live edits on top of the active palette, or null. */
  draft: PaletteTokens | null;
  custom: Palette[];
};

const CUSTOM_ID = /^custom-[a-z0-9-]{1,64}$/;

/** Read and validate stored state; anything malformed is dropped. */
export function readStoredTheme(): StoredTheme | null {
  let raw: unknown;
  try {
    raw = JSON.parse(localStorage.getItem(THEME_STORAGE_KEY) ?? "null");
  } catch {
    return null;
  }
  if (typeof raw !== "object" || raw === null) return null;
  const data = raw as Record<string, unknown>;
  if (data.v !== 1 || typeof data.activeId !== "string") return null;

  const custom: Palette[] = [];
  if (Array.isArray(data.custom)) {
    for (const item of data.custom) {
      const id = (item as Record<string, unknown>)?.id;
      if (typeof id !== "string" || !CUSTOM_ID.test(id)) continue;
      const parsed = parsePalette(item);
      if (parsed.ok) custom.push({ id, ...parsed.palette });
    }
  }

  const active = getBuiltInPalette(data.activeId) ?? custom.find((p) => p.id === data.activeId);
  if (!active) return null;

  let draft: PaletteTokens | null = null;
  if (data.draft) {
    const parsed = parsePalette({ name: "draft", appearance: active.appearance, tokens: data.draft });
    if (parsed.ok) draft = parsed.palette.tokens;
  }

  return { v: 1, activeId: active.id, draft, custom };
}

export function writeStoredTheme(state: StoredTheme) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* Storage full or blocked: the session still works, it just won't persist */
  }
}

export function clearStoredTheme() {
  try {
    localStorage.removeItem(THEME_STORAGE_KEY);
  } catch {
    /* ignore */
  }
}

export function newCustomId(name: string) {
  const slug = name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40);
  return `custom-${slug || "palette"}-${Math.random().toString(36).slice(2, 8)}`;
}
