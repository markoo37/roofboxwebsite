"use client";

import { CarFront } from "lucide-react";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { NavLink } from "@/components/NavLink";
import { navItems } from "@/data/navigation";
import { useActiveSection } from "@/hooks/useActiveSection";

type DesktopNavPillProps = {
  className?: string;
  compact?: boolean;
};

export function DesktopNavPill({
  className = "",
  compact = false,
}: DesktopNavPillProps) {
  const carSize = compact ? 14 : 18;
  const [carX, setCarX] = useState(0);
  const [carReady, setCarReady] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<Map<string, HTMLAnchorElement>>(new Map());
  const { activeId, activate } = useActiveSection();

  const updateCarPosition = useCallback(() => {
    const nav = navRef.current;
    const link = linkRefs.current.get(activeId);
    if (!nav || !link) return;

    const wrapper = nav.parentElement;
    if (!wrapper) return;

    const wrapperRect = wrapper.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();
    const nextX =
      linkRect.left - wrapperRect.left + linkRect.width / 2 - carSize / 2;

    setCarX(nextX);
    setCarReady(true);
  }, [activeId, carSize]);

  useLayoutEffect(() => {
    updateCarPosition();
  }, [updateCarPosition]);

  useEffect(() => {
    const nav = navRef.current;
    const wrapper = nav?.parentElement;
    if (!wrapper) return;

    const observer = new ResizeObserver(() => updateCarPosition());
    observer.observe(wrapper);
    window.addEventListener("resize", updateCarPosition);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateCarPosition);
    };
  }, [updateCarPosition]);

  const setLinkRef = (id: string) => (node: HTMLAnchorElement | null) => {
    if (node) {
      linkRefs.current.set(id, node);
    } else {
      linkRefs.current.delete(id);
    }
  };

  /* Absolute car — does not affect layout height, so logo / pill / CTA share one center line */
  const carTop = compact ? "-top-[16px]" : "-top-[22px]";

  return (
    <div className={`relative ${className}`}>
      <span
        className={`nav-car-indicator pointer-events-none absolute ${carTop} z-10 text-brand-accent ${
          carReady ? "nav-car-indicator-ready" : "opacity-0"
        }`}
        style={{ transform: `translateX(${carX}px)` }}
        aria-hidden
      >
        <CarFront size={carSize} strokeWidth={compact ? 2 : 2.25} />
      </span>

      <nav
        ref={navRef}
        className={`nav-glass-pill gap-1 ${
          compact ? "nav-glass-pill-compact" : "nav-glass-pill-hero"
        }`}
        aria-label="Fő navigáció"
      >
        {navItems.map((link) => {
          const isActive = activeId === link.id;
          return (
            <NavLink
              key={link.id}
              href={link.href}
              ref={setLinkRef(link.id)}
              variant="plain"
              onNavigate={() => activate(link.id)}
              ariaCurrent={isActive ? "page" : undefined}
              className={`nav-pill-link ${
                compact ? "nav-pill-link-compact" : "nav-pill-link-hero"
              } ${isActive ? "is-active" : ""}`}
            >
              {link.label}
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}
