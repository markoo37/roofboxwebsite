"use client";

import { useEffect, useId, useState } from "react";
import { ArrowUpRight, Phone, Sun } from "lucide-react";
import { contact } from "@/data/products";
import { navItems } from "@/data/navigation";
import { useActiveSection } from "@/hooks/useActiveSection";

/* The brand already links home, so the centre row skips "Főoldal" */
const links = navItems.filter((item) => item.id !== "fooldal");

/**
 * Full-width frosted bar: brand | place on the left, links centred,
 * booking link + call button on the right. Below 900px the links move
 * into a panel that drops under the bar.
 */
export function FloatingNav() {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const { activeId, activate } = useActiveSection();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (id: string) => {
    activate(id);
    setOpen(false);
  };

  return (
    <header className="fnav-wrap">
      <div className="fnav" data-open={open}>
        <div className="fnav-bar">
          <div className="fnav-start">
            <a href="#fooldal" className="fnav-brand" onClick={() => go("fooldal")}>
              <span className="fnav-mark" aria-hidden>
                <Sun className="h-3.5 w-3.5" strokeWidth={2.5} />
              </span>
              Napfény tetőbox
            </a>
            <span className="fnav-divider" aria-hidden />
            <span className="fnav-place">Szeged</span>
          </div>

          <nav className="fnav-links" aria-label="Fő navigáció">
            {links.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="fnav-link"
                aria-current={activeId === item.id ? "page" : undefined}
                onClick={() => go(item.id)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="fnav-end">
            <a href="#kapcsolat" className="fnav-cta" onClick={() => go("kapcsolat")}>
              Foglalás
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
            <a href={contact.phoneHref} className="fnav-icon-btn" aria-label="Hívás: foglalás telefonon">
              <Phone className="h-4 w-4" aria-hidden />
            </a>
            <button
              type="button"
              className="fnav-menu-btn"
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? "Bezár" : "Menü"}
            </button>
          </div>
        </div>

        <div id={panelId} className="fnav-panel" aria-hidden={!open} inert={!open}>
          <nav aria-label="Mobil navigáció">
            {links.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="fnav-panel-link"
                aria-current={activeId === item.id ? "page" : undefined}
                onClick={() => go(item.id)}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a href={contact.phoneHref} className="fnav-panel-cta" onClick={() => setOpen(false)}>
            <Phone className="h-4 w-4" aria-hidden />
            Foglalás telefonon
          </a>
        </div>
      </div>
    </header>
  );
}
