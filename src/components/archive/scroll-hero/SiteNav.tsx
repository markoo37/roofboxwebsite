"use client";

import { useEffect, useId, useState } from "react";
import { ArrowRight, Phone } from "lucide-react";
import { contact } from "@/data/products";
import { navItems } from "@/data/navigation";
import { useActiveSection } from "@/hooks/useActiveSection";

const links = navItems.filter((item) => item.id !== "fooldal");

const timeFormat = new Intl.DateTimeFormat("hu-HU", {
  timeZone: "Europe/Budapest",
  hour: "2-digit",
  minute: "2-digit",
});

/** Local Szeged time, rendered client-side only (avoids a hydration mismatch). */
function useSzegedTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () => setTime(timeFormat.format(new Date()));
    tick();
    const id = window.setInterval(tick, 20_000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

/**
 * Minimal text navbar: brand · comma-separated links · place/time · booking.
 * Its colour follows `html[data-nav]`, which the hero sets while it scrolls:
 * overlay (white over the photo) → plain (dark, transparent) → solid (frosted white).
 */
export function SiteNav() {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const { activeId, activate } = useActiveSection();
  const time = useSzegedTime();

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const go = (id: string) => {
    activate(id);
    setOpen(false);
  };

  return (
    <header className="site-nav" data-open={open}>
      <div className="page-container site-nav-bar">
        <a href="#fooldal" className="site-nav-brand" onClick={() => go("fooldal")}>
          Napfény tetőbox
        </a>

        <nav className="site-nav-links" aria-label="Fő navigáció">
          {links.map((item, i) => (
            <span key={item.id}>
              <a
                href={item.href}
                className="site-nav-link"
                aria-current={activeId === item.id ? "page" : undefined}
                onClick={() => go(item.id)}
              >
                {item.label}
              </a>
              {i < links.length - 1 && <span className="site-nav-sep">, </span>}
            </span>
          ))}
        </nav>

        <p className="site-nav-meta">
          <time className="site-nav-time">{time}</time>
          <span>Szeged, HU</span>
        </p>

        <a href={contact.phoneHref} className="site-nav-cta">
          Foglalás
        </a>

        <button
          type="button"
          className="site-nav-menu-btn"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Bezár" : "Menü"}
        </button>
      </div>

      <div id={panelId} className="site-nav-panel" aria-hidden={!open} inert={!open}>
        <nav className="page-container" aria-label="Mobil navigáció">
          <ul>
            {links.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className="site-nav-panel-link"
                  aria-current={activeId === item.id ? "page" : undefined}
                  onClick={() => go(item.id)}
                >
                  {item.label}
                  <ArrowRight className="h-5 w-5" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
          <a href={contact.phoneHref} className="site-nav-panel-cta" onClick={() => setOpen(false)}>
            <Phone className="h-4 w-4" aria-hidden />
            Foglalás telefonon
          </a>
        </nav>
      </div>
    </header>
  );
}
