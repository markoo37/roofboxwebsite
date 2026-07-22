"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { DEFAULT_NAV_ID, navItems } from "@/data/navigation";

const HEADER_OFFSET = 88;
const SCROLLSPY_LOCK_MS = 420;

/**
 * Tracks which nav section is in view. Clicking a tab sets the active id
 * immediately and briefly locks scrollspy so smooth-scroll doesn't flicker.
 */
export function useActiveSection() {
  const [activeId, setActiveId] = useState(DEFAULT_NAV_ID);
  const lockUntilRef = useRef(0);

  const resolveActive = useCallback(() => {
    if (Date.now() < lockUntilRef.current) return;

    const probe = HEADER_OFFSET + 12;
    let current = DEFAULT_NAV_ID;

    for (const item of navItems) {
      const el = document.getElementById(item.id);
      if (!el) continue;
      if (el.getBoundingClientRect().top <= probe) {
        current = item.id;
      }
    }

    setActiveId((prev) => (prev === current ? prev : current));
  }, []);

  const activate = useCallback((id: string) => {
    setActiveId(id);
    lockUntilRef.current = Date.now() + SCROLLSPY_LOCK_MS;
  }, []);

  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        resolveActive();
        ticking = false;
      });
    };

    const onHashChange = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (navItems.some((item) => item.id === hash)) {
        activate(hash);
      }
    };

    resolveActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("resize", onScroll);
    };
  }, [activate, resolveActive]);

  return { activeId, activate };
}
