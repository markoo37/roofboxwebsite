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
  const carSize = compact ? 14 : 16;
  const [carX, setCarX] = useState(0);
  const [underline, setUnderline] = useState({ left: 0, width: 0 });
  const [ready, setReady] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<Map<string, HTMLAnchorElement>>(new Map());
  const { activeId, activate } = useActiveSection();

  const updateIndicator = useCallback(() => {
    const nav = navRef.current;
    const link = linkRefs.current.get(activeId);
    if (!nav || !link) return;

    const nextX = link.offsetLeft + link.offsetWidth / 2 - carSize / 2;
    const contentPad = compact ? 10 : 12;
    const underlineWidth = Math.max(link.offsetWidth - contentPad * 2, 18);

    setCarX(nextX);
    setUnderline({
      left: link.offsetLeft + (link.offsetWidth - underlineWidth) / 2,
      width: underlineWidth,
    });
    setReady(true);
  }, [activeId, carSize, compact]);

  useLayoutEffect(() => {
    updateIndicator();
  }, [updateIndicator]);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const observer = new ResizeObserver(() => updateIndicator());
    observer.observe(nav);
    window.addEventListener("resize", updateIndicator);

    const fontsReady =
      "fonts" in document
        ? document.fonts.ready.then(() => updateIndicator())
        : Promise.resolve();

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateIndicator);
      void fontsReady;
    };
  }, [updateIndicator]);

  const setLinkRef = (id: string) => (node: HTMLAnchorElement | null) => {
    if (node) {
      linkRefs.current.set(id, node);
    } else {
      linkRefs.current.delete(id);
    }
  };

  return (
    <div className={`relative overflow-visible ${className}`}>
      <span
        className={`nav-car-indicator pointer-events-none absolute left-0 z-10 text-brand-accent ${
          compact ? "-top-[5px]" : "-top-[6px]"
        } ${ready ? "nav-car-indicator-ready" : "opacity-0"}`}
        style={{ transform: `translateX(${carX}px)` }}
        aria-hidden
      >
        <CarFront size={carSize} strokeWidth={compact ? 2 : 2.25} />
      </span>

      <div
        ref={navRef}
        className={`nav-links-row ${
          compact ? "nav-links-row-compact" : "nav-links-row-hero"
        }`}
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
              className={`nav-item-link ${
                compact ? "nav-item-link-compact" : "nav-item-link-hero"
              } ${isActive ? "is-active" : ""}`}
            >
              {link.label}
            </NavLink>
          );
        })}

        <span
          className={`nav-active-underline pointer-events-none absolute bottom-1 left-0 ${
            ready ? "nav-active-underline-ready" : "opacity-0"
          }`}
          style={{
            transform: `translateX(${underline.left}px)`,
            width: underline.width,
          }}
          aria-hidden
        />
      </div>
    </div>
  );
}
