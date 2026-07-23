"use client";

import { useEffect, useState } from "react";

/**
 * True once the hero section (#fooldal) has scrolled out of view
 * enough that the sticky navbar should enter its compact state.
 */
export function usePastHero() {
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("fooldal");
    if (!hero) return;

    const update = () => {
      const bottom = hero.getBoundingClientRect().bottom;
      // Compact when the hero bottom clears the navbar band.
      setPastHero(bottom < 96);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return pastHero;
}
