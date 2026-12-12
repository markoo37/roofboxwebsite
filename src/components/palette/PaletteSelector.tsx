"use client";

import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Check, ChevronDown, Copy, Palette as PaletteIcon, RotateCcw, Trash2, X } from "lucide-react";
import { useTheme } from "@/theme/ThemeProvider";
import { paletteSwatches } from "@/theme/tokens";
import { PaletteEditor } from "./PaletteEditor";

/**
 * Floating palette selector (internal design tool). Bottom-right trigger,
 * popover with the registered palettes, reset, copy-as-JSON and an optional
 * token editor. Styles: `.pal-*` in globals.css, deliberately independent
 * of the palette being previewed so the tool stays legible under any of them.
 */
export function PaletteSelector() {
  const theme = useTheme();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [copied, setCopied] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const panelId = useId();
  const tooltipId = useId();
  const editorId = useId();

  const close = useCallback((restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) triggerRef.current?.focus();
  }, []);

  // Outside click and Escape
  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) close(false);
    };
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        close();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey, true);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey, true);
    };
  }, [open, close]);

  // Focus the active palette when the panel opens
  useEffect(() => {
    if (!open) return;
    const i = theme.palettes.findIndex((p) => p.id === theme.active.id);
    requestAnimationFrame(() => optionRefs.current[Math.max(0, i)]?.focus());
    // Only on open, not on every palette change
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // Radio group: arrows move and select, Home/End jump
  const onOptionKey = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = theme.palettes.length;
    const next =
      e.key === "ArrowDown" || e.key === "ArrowRight"
        ? (index + 1) % count
        : e.key === "ArrowUp" || e.key === "ArrowLeft"
          ? (index - 1 + count) % count
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? count - 1
              : -1;
    if (next < 0) return;
    e.preventDefault();
    theme.select(theme.palettes[next].id);
    optionRefs.current[next]?.focus();
  };

  const copyJson = async () => {
    try {
      await navigator.clipboard.writeText(theme.toJson());
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* Clipboard blocked: Export in the editor still works */
    }
  };

  return (
    <div ref={rootRef} className="pal-root" data-open={open}>
      <div
        id={panelId}
        className="pal-panel"
        role="dialog"
        aria-label="Appearance"
        aria-hidden={!open}
        inert={!open}
        data-lenis-prevent
      >
        <header className="pal-head">
          <div>
            <h2 className="pal-title">Appearance</h2>
            <p className="pal-subtitle">Color palettes</p>
          </div>
          <button type="button" className="pal-icon-btn" aria-label="Close" onClick={() => close()}>
            <X className="h-4 w-4" aria-hidden />
          </button>
        </header>

        <div className="pal-list" role="radiogroup" aria-label="Palette">
          {theme.palettes.map((palette, i) => {
            const checked = palette.id === theme.active.id;
            return (
              <div key={palette.id} className="pal-option-row">
                <button
                  ref={(el) => {
                    optionRefs.current[i] = el;
                  }}
                  type="button"
                  role="radio"
                  aria-checked={checked}
                  tabIndex={checked ? 0 : -1}
                  className="pal-option"
                  onClick={() => theme.select(palette.id)}
                  onKeyDown={(e) => onOptionKey(e, i)}
                >
                  <span className="pal-swatches" aria-hidden>
                    {paletteSwatches(palette.tokens).map((color, j) => (
                      <span key={j} className="pal-swatch" style={{ backgroundColor: color }} />
                    ))}
                  </span>
                  <span className="pal-option-text">
                    <span className="pal-option-name">
                      {palette.name}
                      {checked && theme.isEdited ? <span className="pal-tag">edited</span> : null}
                      {theme.isCustom(palette.id) ? <span className="pal-tag">custom</span> : null}
                    </span>
                    <span className="pal-option-desc">{palette.description}</span>
                  </span>
                  <span className="pal-check" aria-hidden>
                    {checked ? <Check className="h-4 w-4" /> : null}
                  </span>
                </button>
                {theme.isCustom(palette.id) ? (
                  <button
                    type="button"
                    className="pal-icon-btn pal-delete"
                    aria-label={`Delete ${palette.name}`}
                    onClick={() => theme.deleteCustom(palette.id)}
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden />
                  </button>
                ) : null}
              </div>
            );
          })}
        </div>

        <div className="pal-actions">
          <button type="button" className="pal-btn" onClick={theme.resetToDefault}>
            <RotateCcw className="h-3.5 w-3.5" aria-hidden />
            Reset to default
          </button>
          <button type="button" className="pal-btn" onClick={copyJson}>
            {copied ? <Check className="h-3.5 w-3.5" aria-hidden /> : <Copy className="h-3.5 w-3.5" aria-hidden />}
            {copied ? "Copied" : "Copy JSON"}
          </button>
          <span className="sr-only" role="status">
            {copied ? "Palette JSON copied to clipboard" : ""}
          </span>
        </div>

        <button
          type="button"
          className="pal-disclosure"
          aria-expanded={editing}
          aria-controls={editorId}
          onClick={() => setEditing((v) => !v)}
        >
          Customize palette
          <ChevronDown className="pal-disclosure-icon h-4 w-4" aria-hidden />
        </button>
        <div id={editorId} hidden={!editing}>
          {editing ? <PaletteEditor /> : null}
        </div>
      </div>

      <button
        ref={triggerRef}
        type="button"
        className="pal-trigger"
        aria-label="Appearance: color palettes"
        aria-describedby={tooltipId}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
      >
        <PaletteIcon className="h-[1.125rem] w-[1.125rem]" strokeWidth={1.75} aria-hidden />
      </button>
      <span id={tooltipId} role="tooltip" className="pal-tooltip">
        Appearance · {theme.active.name}
      </span>
    </div>
  );
}
