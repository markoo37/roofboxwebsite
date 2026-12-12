"use client";

import { useEffect, useState } from "react";
import { PaletteSelector } from "./PaletteSelector";

/** Renders the selector only after hydration: it is a dev tool, never part of the server HTML. */
export function PaletteSelectorMount() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted ? <PaletteSelector /> : null;
}
