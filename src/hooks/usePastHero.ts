"use client";

import { useEffect, useState } from "react";

/**
 * Tall hero navbar only at the very top of the page.
 *
 * Once the user leaves the hero, the bar stays compact until they scroll
 * all the way back to the top - so landing on Hogyan működik (which sits
 * right under the hero) can never re-expand it.
 */
export function usePastHero() {
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const ENTER_COMPACT_Y = 120;
    const EXIT_COMPACT_Y = 36;

    const update = () => {
      const y = window.scrollY;
      setPastHero((wasCompact) => {
        if (!wasCompact) {
          // Hero mode → compact after a short scroll down
          return y > ENTER_COMPACT_Y;
        }
        // Compact → expand only when back at the very top of the hero
        return y > EXIT_COMPACT_Y;
      });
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
