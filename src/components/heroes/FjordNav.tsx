"use client";

import { navItems } from "@/data/navigation";
import { useActiveSection } from "@/hooks/useActiveSection";

/**
 * Frosted pill pinned to the bottom of the viewport. On first load it sits
 * over the foot of the hero photo; it stays put while the page scrolls.
 */
export function FjordNav() {
  const { activeId, activate } = useActiveSection();

  return (
    <nav className="fj-nav" aria-label="Fő navigáció">
      {navItems.map((item) => (
        <a
          key={item.id}
          href={item.href}
          className="fj-nav-link"
          data-id={item.id}
          aria-current={activeId === item.id ? "page" : undefined}
          onClick={() => activate(item.id)}
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
}
