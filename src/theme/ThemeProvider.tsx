"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { paletteSelectorEnabled } from "./config";
import { defaultPalette, getBuiltInPalette, palettes as builtIns } from "./palettes";
import { clearStoredTheme, newCustomId, readStoredTheme, writeStoredTheme } from "./storage";
import {
  isHexColor,
  isTokenNumber,
  parsePalette,
  tokenDeclarations,
  type ColorTokenKey,
  type NumberTokenKey,
  type Palette,
  type PaletteTokens,
  type ParseResult,
} from "./tokens";

type ThemeContextValue = {
  /** Built-ins first, then saved custom palettes. */
  palettes: Palette[];
  active: Palette;
  /** Tokens on screen: the active palette plus any live edits. */
  tokens: PaletteTokens;
  isEdited: boolean;
  isCustom: (id: string) => boolean;
  select: (id: string) => void;
  setToken: (key: ColorTokenKey | NumberTokenKey, value: string | number) => void;
  /** Drop live edits, back to the active palette's saved values. */
  resetEdits: () => void;
  /** Back to the configured default palette, edits dropped. */
  resetToDefault: () => void;
  saveAs: (name: string) => Palette;
  deleteCustom: (id: string) => void;
  importJson: (text: string) => ParseResult;
  /** Current tokens as palette JSON (for copy/export). */
  toJson: () => string;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside <ThemeProvider>");
  return ctx;
}

function applyTokens(tokens: PaletteTokens, palette: Palette) {
  const root = document.documentElement;
  for (const [key, value] of tokenDeclarations(tokens)) root.style.setProperty(key, value);
  root.style.colorScheme = palette.appearance;
  root.dataset.palette = palette.id;
}

/**
 * Global theme state. The server already paints the default palette and,
 * when the selector is enabled, a head script restores the stored one before
 * first paint; this provider starts from the same default (so hydration
 * matches), then adopts stored state after mount and applies changes live by
 * setting custom properties on <html>. No reload, no re-render of the page.
 *
 * With the selector disabled it is inert: it never reads or writes storage.
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [activeId, setActiveId] = useState<string>(defaultPalette.id);
  const [draft, setDraft] = useState<PaletteTokens | null>(null);
  const [custom, setCustom] = useState<Palette[]>([]);
  /** Stored state adopted; until then nothing is applied or written. */
  const [ready, setReady] = useState(false);

  // Adopt stored state once mounted
  useEffect(() => {
    if (!paletteSelectorEnabled) return;
    const stored = readStoredTheme();
    if (stored) {
      setActiveId(stored.activeId);
      setDraft(stored.draft);
      setCustom(stored.custom);
    }
    setReady(true);
  }, []);

  const allPalettes = useMemo(() => [...builtIns, ...custom] as Palette[], [custom]);
  const active = useMemo(
    () => allPalettes.find((p) => p.id === activeId) ?? defaultPalette,
    [allPalettes, activeId],
  );
  const tokens = draft ?? active.tokens;

  // Apply and persist every change after the stored state is adopted
  useEffect(() => {
    if (!ready) return;
    applyTokens(tokens, active);
    writeStoredTheme({ v: 1, activeId: active.id, draft, custom });
  }, [ready, tokens, active, draft, custom]);

  const select = useCallback((id: string) => {
    setActiveId(id);
    setDraft(null);
  }, []);

  const setToken = useCallback(
    (key: ColorTokenKey | NumberTokenKey, value: string | number) => {
      const valid =
        key === "hero-overlay-strength"
          ? isTokenNumber(key, value)
          : isHexColor(value);
      if (!valid) return;
      setDraft((prev) => ({ ...(prev ?? active.tokens), [key]: value }) as PaletteTokens);
    },
    [active.tokens],
  );

  const resetEdits = useCallback(() => setDraft(null), []);

  const resetToDefault = useCallback(() => {
    setActiveId(defaultPalette.id);
    setDraft(null);
    if (!custom.length) clearStoredTheme();
  }, [custom.length]);

  const saveAs = useCallback(
    (name: string) => {
      const palette: Palette = {
        id: newCustomId(name),
        name: name.trim().slice(0, 60) || "Custom palette",
        description: `Based on ${active.name}.`,
        appearance: active.appearance,
        tokens: { ...tokens },
      };
      setCustom((prev) => [...prev, palette]);
      setActiveId(palette.id);
      setDraft(null);
      return palette;
    },
    [active, tokens],
  );

  const deleteCustom = useCallback(
    (id: string) => {
      setCustom((prev) => prev.filter((p) => p.id !== id));
      if (id === activeId) {
        setActiveId(defaultPalette.id);
        setDraft(null);
      }
    },
    [activeId],
  );

  const importJson = useCallback((text: string): ParseResult => {
    let data: unknown;
    try {
      data = JSON.parse(text);
    } catch {
      return { ok: false, error: "That is not valid JSON." };
    }
    const result = parsePalette(data);
    if (result.ok) {
      const palette: Palette = { id: newCustomId(result.palette.name), ...result.palette };
      setCustom((prev) => [...prev, palette]);
      setActiveId(palette.id);
      setDraft(null);
    }
    return result;
  }, []);

  const toJson = useCallback(
    () =>
      JSON.stringify(
        {
          id: draft ? `${active.id}-edited` : active.id,
          name: draft ? `${active.name} (edited)` : active.name,
          description: active.description,
          appearance: active.appearance,
          tokens,
        },
        null,
        2,
      ),
    [active, draft, tokens],
  );

  const value = useMemo<ThemeContextValue>(
    () => ({
      palettes: allPalettes,
      active,
      tokens,
      isEdited: draft !== null,
      isCustom: (id) => !getBuiltInPalette(id),
      select,
      setToken,
      resetEdits,
      resetToDefault,
      saveAs,
      deleteCustom,
      importJson,
      toJson,
    }),
    [allPalettes, active, tokens, draft, select, setToken, resetEdits, resetToDefault, saveAs, deleteCustom, importJson, toJson],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
