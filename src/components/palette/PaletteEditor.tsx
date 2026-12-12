"use client";

import { useEffect, useId, useRef, useState, type ChangeEvent } from "react";
import { Download, RotateCcw, Save, Upload } from "lucide-react";
import { useTheme } from "@/theme/ThemeProvider";
import {
  colorTokenKeys,
  colorTokens,
  numberTokenKeys,
  numberTokens,
  tokenGroups,
  type ColorTokenKey,
} from "@/theme/tokens";

/** #abc / abc / #aabbcc / aabbcc → #aabbcc, or null. */
function normaliseHex(input: string): `#${string}` | null {
  const v = input.trim().replace(/^#/, "").toLowerCase();
  if (/^[0-9a-f]{3}$/.test(v)) return `#${v[0]}${v[0]}${v[1]}${v[1]}${v[2]}${v[2]}`;
  if (/^[0-9a-f]{6}$/.test(v)) return `#${v}`;
  return null;
}

function ColorRow({ tokenKey }: { tokenKey: ColorTokenKey }) {
  const { tokens, setToken } = useTheme();
  const value = tokens[tokenKey];
  const [text, setText] = useState<string>(value);
  const id = useId();

  // Follow outside changes (palette switch, picker, reset)
  useEffect(() => setText(value), [value]);

  const commit = (raw: string) => {
    const hex = normaliseHex(raw);
    if (hex) setToken(tokenKey, hex);
    else setText(value);
  };

  return (
    <div className="pal-token">
      <input
        type="color"
        className="pal-color"
        value={value}
        aria-label={`${tokenKey} colour`}
        aria-describedby={`${id}-desc`}
        onChange={(e) => setToken(tokenKey, e.target.value)}
      />
      <div className="pal-token-main">
        <div className="pal-token-line">
          <label htmlFor={`${id}-hex`} className="pal-token-name">
            {tokenKey}
          </label>
          <input
            id={`${id}-hex`}
            className="pal-hex"
            value={text}
            spellCheck={false}
            autoComplete="off"
            maxLength={7}
            aria-describedby={`${id}-desc`}
            onChange={(e) => {
              setText(e.target.value);
              const hex = normaliseHex(e.target.value);
              if (hex && e.target.value.replace("#", "").length === 6) setToken(tokenKey, hex);
            }}
            onBlur={(e) => commit(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && commit(e.currentTarget.value)}
          />
        </div>
        <p id={`${id}-desc`} className="pal-token-desc">
          {colorTokens[tokenKey].description}
        </p>
      </div>
    </div>
  );
}

function StrengthRow() {
  const { tokens, setToken } = useTheme();
  const key = numberTokenKeys[0];
  const meta = numberTokens[key];
  const id = useId();
  return (
    <div className="pal-token">
      <span className="pal-range-value" aria-hidden>
        {tokens[key].toFixed(2)}
      </span>
      <div className="pal-token-main">
        <label htmlFor={id} className="pal-token-name">
          {key}
        </label>
        <input
          id={id}
          type="range"
          className="pal-range"
          min={meta.min}
          max={meta.max}
          step={meta.step}
          value={tokens[key]}
          aria-describedby={`${id}-desc`}
          onChange={(e) => setToken(key, Number(e.target.value))}
        />
        <p id={`${id}-desc`} className="pal-token-desc">
          {meta.description}
        </p>
      </div>
    </div>
  );
}

/** Live token editor: every change applies to the page at once. */
export function PaletteEditor() {
  const theme = useTheme();
  const [name, setName] = useState("");
  const [importOpen, setImportOpen] = useState(false);
  const [importText, setImportText] = useState("");
  const [message, setMessage] = useState<{ kind: "error" | "ok"; text: string } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const nameId = useId();
  const importId = useId();

  const save = () => {
    const saved = theme.saveAs(name || `${theme.active.name} variant`);
    setName("");
    setMessage({ kind: "ok", text: `Saved as “${saved.name}”.` });
  };

  const exportJson = () => {
    const blob = new Blob([theme.toJson()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `palette-${theme.active.id}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const runImport = (text: string) => {
    const result = theme.importJson(text);
    if (result.ok) {
      setImportText("");
      setImportOpen(false);
      setMessage({ kind: "ok", text: `Imported “${result.palette.name}”.` });
    } else {
      setMessage({ kind: "error", text: result.error });
    }
  };

  const onFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (file.size > 64 * 1024) {
      setMessage({ kind: "error", text: "That file is too large to be a palette (64 KB max)." });
      return;
    }
    runImport(await file.text());
  };

  return (
    <div className="pal-editor">
      <p className="pal-editor-status">
        Editing <strong>{theme.active.name}</strong>
        {theme.isEdited ? " · unsaved changes" : ""}
      </p>

      {tokenGroups.map((group) => {
        const keys = colorTokenKeys.filter((k) => colorTokens[k].group === group.id);
        const hasNumber = numberTokenKeys.some((k) => numberTokens[k].group === group.id);
        if (!keys.length && !hasNumber) return null;
        return (
          <fieldset key={group.id} className="pal-group">
            <legend className="pal-group-title">{group.label}</legend>
            {keys.map((k) => (
              <ColorRow key={k} tokenKey={k} />
            ))}
            {hasNumber ? <StrengthRow /> : null}
          </fieldset>
        );
      })}

      <div className="pal-editor-actions">
        <button type="button" className="pal-btn" onClick={theme.resetEdits} disabled={!theme.isEdited}>
          <RotateCcw className="h-3.5 w-3.5" aria-hidden />
          Reset edits
        </button>
        <button type="button" className="pal-btn" onClick={exportJson}>
          <Download className="h-3.5 w-3.5" aria-hidden />
          Export JSON
        </button>
        <button
          type="button"
          className="pal-btn"
          aria-expanded={importOpen}
          aria-controls={importId}
          onClick={() => setImportOpen((v) => !v)}
        >
          <Upload className="h-3.5 w-3.5" aria-hidden />
          Import JSON
        </button>
      </div>

      <div className="pal-save">
        <label htmlFor={nameId} className="sr-only">
          Name for the saved palette
        </label>
        <input
          id={nameId}
          className="pal-input"
          placeholder={`${theme.active.name} variant`}
          value={name}
          maxLength={60}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && save()}
        />
        <button type="button" className="pal-btn pal-btn-solid" onClick={save}>
          <Save className="h-3.5 w-3.5" aria-hidden />
          Save
        </button>
      </div>

      <div id={importId} hidden={!importOpen} className="pal-import">
        <label htmlFor={`${importId}-text`} className="pal-token-desc">
          Paste palette JSON (name, appearance, tokens), or choose a file.
        </label>
        <textarea
          id={`${importId}-text`}
          className="pal-input pal-textarea"
          rows={5}
          spellCheck={false}
          value={importText}
          onChange={(e) => setImportText(e.target.value)}
        />
        <div className="pal-editor-actions">
          <button type="button" className="pal-btn pal-btn-solid" onClick={() => runImport(importText)}>
            Apply
          </button>
          <button type="button" className="pal-btn" onClick={() => fileRef.current?.click()}>
            Choose file…
          </button>
          <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={onFile} />
        </div>
      </div>

      <p className="pal-message" data-kind={message?.kind} role={message?.kind === "error" ? "alert" : "status"}>
        {message?.text}
      </p>
    </div>
  );
}
