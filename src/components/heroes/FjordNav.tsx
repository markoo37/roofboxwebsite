"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Phone } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { navItems } from "@/data/navigation";
import { contact } from "@/data/products";
import { useActiveSection } from "@/hooks/useActiveSection";

/* The wordmark links home, so the link row skips "Főoldal" */
const links = navItems.filter((item) => item.id !== "fooldal");

/** Bar height, kept in step with `.fj-nav` in globals.css */
const NAV_HEIGHT = 64;

/** The models sheet overlaps the hero by this much (`.fj-models` margin) */
const SHEET_OVERLAP = 24;

/**
 * Bar material (`data-tone`) follows what is underneath it:
 * clear  – anywhere over the hero film (its top gradient carries contrast)
 * dark   – past the hero: dark frosted material over the page sections
 * light  – set by FjordNav only while the mobile menu is open, to match
 *          its light panel
 */
type Tone = "clear" | "dark";

function useNavTone(): Tone {
  const [tone, setTone] = useState<Tone>("clear");

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const hero = document.getElementById("fooldal");
      const heroBottom = hero ? hero.getBoundingClientRect().bottom : 0;
      const next: Tone = heroBottom - SHEET_OVERLAP > NAV_HEIGHT ? "clear" : "dark";
      setTone((prev) => (prev === next ? prev : next));
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return tone;
}

/**
 * Top bar: wordmark left, links in a frosted pill centred, booking button
 * right. Below 900px the links move into a panel under the bar.
 */
export function FjordNav() {
  const [open, setOpen] = useState(false);
  const panelId = "fj-nav-panel";
  const tone = useNavTone();
  const { activeId, activate } = useActiveSection();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 900 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const go = (id: string) => {
    activate(id);
    setOpen(false);
  };

  return (
    <header className="fj-nav" data-tone={open ? "light" : tone} data-open={open}>
      <div className="fj-nav-bar">
        <a href="#fooldal" className="fj-nav-brand" onClick={() => go("fooldal")}>
          <BrandLogo className="fj-nav-logo" />
        </a>

        <nav className="fj-nav-links" aria-label="Fő navigáció">
          {links.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="fj-nav-link"
              aria-current={activeId === item.id ? "page" : undefined}
              onClick={() => go(item.id)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="fj-nav-end">
          <a href="#kapcsolat" className="fj-nav-cta" onClick={() => go("kapcsolat")}>
            Foglalás
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
          <button
            type="button"
            className="fj-nav-menu"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Bezár" : "Menü"}
          </button>
        </div>
      </div>

      <div id={panelId} className="fj-nav-panel" aria-hidden={!open} inert={!open}>
        <nav aria-label="Mobil navigáció">
          {links.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="fj-nav-panel-link"
              aria-current={activeId === item.id ? "page" : undefined}
              onClick={() => go(item.id)}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a href={contact.phoneHref} className="fj-nav-panel-cta" onClick={() => setOpen(false)}>
          <Phone className="h-4 w-4" aria-hidden />
          Foglalás telefonon
        </a>
      </div>
    </header>
  );
}
