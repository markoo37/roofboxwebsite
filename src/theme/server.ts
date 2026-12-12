import "server-only";
import { THEME_STORAGE_KEY } from "./config";
import { defaultPalette, palettes } from "./palettes";
import { colorTokenKeys, numberTokenKeys, numberTokens, tokenDeclarations } from "./tokens";

/** `:root { … }` for the default palette, rendered into <head> on the server. */
export function defaultPaletteCss() {
  const decls = tokenDeclarations(defaultPalette.tokens)
    .map(([k, v]) => `${k}:${v}`)
    .join(";");
  return `:root{${decls};color-scheme:${defaultPalette.appearance}}`;
}

/**
 * Inline script for <head>, emitted only when the selector is enabled. It
 * re-applies the stored palette before first paint (no flash), validating
 * every value against the token list so stored data can only ever set known
 * custom properties to a #rrggbb or an in-range number.
 */
export function paletteRestoreScript() {
  const builtIns = Object.fromEntries(palettes.map((p) => [p.id, { a: p.appearance, t: p.tokens }]));
  const ranges = Object.fromEntries(numberTokenKeys.map((k) => [k, [numberTokens[k].min, numberTokens[k].max]]));
  const json = (value: unknown) => JSON.stringify(value).replace(/</g, "\\u003c");

  return `(function(){try{
var s=JSON.parse(localStorage.getItem(${json(THEME_STORAGE_KEY)})||"null");
if(!s||s.v!==1||typeof s.activeId!=="string")return;
var B=${json(builtIns)},C=${json(colorTokenKeys)},N=${json(ranges)},hex=/^#[0-9a-f]{6}$/i;
var p=B[s.activeId];
if(!p&&Array.isArray(s.custom))for(var i=0;i<s.custom.length;i++){var c=s.custom[i];if(c&&c.id===s.activeId&&c.tokens){p={a:c.appearance==="dark"?"dark":"light",t:c.tokens};break;}}
if(!p)return;
var t=s.draft&&typeof s.draft==="object"?s.draft:p.t,r=document.documentElement;
for(var j=0;j<C.length;j++){var v=t[C[j]];if(typeof v==="string"&&hex.test(v))r.style.setProperty("--"+C[j],v);}
for(var k in N){var n=t[k];if(typeof n==="number"&&n>=N[k][0]&&n<=N[k][1])r.style.setProperty("--"+k,String(n));}
r.style.colorScheme=p.a;r.dataset.palette=s.activeId;
}catch(e){}})();`;
}
