"use client";

import { Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { BrandLockup } from "@/components/BrandLockup";
import { DesktopNavPill } from "@/components/DesktopNavPill";
import { NavLink } from "@/components/NavLink";
import { contact } from "@/data/products";
import { navItems } from "@/data/navigation";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useScrolled } from "@/hooks/useScrolled";

/** Show sticky bar once the in-hero nav has left the viewport. */
const STICKY_THRESHOLD = 110;

export function Header() {
  const [open, setOpen] = useState(false);
  const { activeId, activate } = useActiveSection();
  const scrolled = useScrolled(STICKY_THRESHOLD);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div
        data-sticky-nav
        aria-hidden={!scrolled}
        className={`sticky-nav-surface hidden overflow-visible border-b border-border-dark bg-brand-darker/92 backdrop-blur-xl lg:block ${
          scrolled
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <div className="mx-auto max-w-[96rem] px-5 pt-[18px] pb-[18px] lg:px-8">
          <div className="grid w-full grid-cols-[1fr_auto_1fr] items-center gap-4">
            <BrandLockup compact />

            <DesktopNavPill compact />

            <div className="flex h-8 items-center justify-end">
              <a href={contact.phoneHref} className="nav-cta-btn nav-cta-btn-compact">
                <Phone className="h-3.5 w-3.5" aria-hidden />
                Foglalás
              </a>
            </div>
          </div>
        </div>
      </div>

      <div
        className={`pointer-events-auto sticky-nav-surface lg:hidden ${
          scrolled
            ? "border-b border-border-dark bg-brand-darker/92 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-12 max-w-[96rem] items-center justify-between px-4 sm:px-5">
          <BrandLockup
            compact
            className={
              scrolled ? "opacity-100" : "pointer-events-none opacity-0"
            }
          />

          <div className="flex h-8 items-center gap-2">
            <a
              href={contact.phoneHref}
              tabIndex={scrolled ? undefined : -1}
              aria-hidden={!scrolled}
              className={`nav-cta-btn nav-cta-btn-compact transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                scrolled ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              <Phone className="h-3.5 w-3.5" aria-hidden />
              Foglalás
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="inline-flex h-8 w-8 flex-col items-center justify-center gap-1.5 rounded-full bg-white/10 backdrop-blur-md"
              aria-expanded={open}
              aria-label={open ? "Menü bezárása" : "Menü megnyitása"}
            >
              {open ? (
                <X className="h-4 w-4 text-text-light" />
              ) : (
                <>
                  <span className="block h-px w-4 bg-text-light" />
                  <span className="block h-px w-2.5 bg-text-light" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <div
        className="pointer-events-auto mobile-nav-panel border-b border-brand-border bg-brand-card/95 backdrop-blur-md lg:hidden"
        data-open={open}
      >
        <nav
          className="mx-auto flex max-w-[96rem] flex-col px-6 py-2 sm:px-8"
          aria-label="Mobil navigáció"
        >
          {navItems.map((link) => (
            <NavLink
              key={link.id}
              href={link.href}
              variant="plain"
              onNavigate={() => {
                activate(link.id);
                setOpen(false);
              }}
              ariaCurrent={activeId === link.id ? "page" : undefined}
              className={`border-b border-brand-border py-3.5 text-base font-medium last:border-b-0 ${
                activeId === link.id ? "text-brand-dark" : "text-brand-dark/70"
              }`}
            >
              {link.label}
            </NavLink>
          ))}
          <a
            href={contact.phoneHref}
            onClick={() => setOpen(false)}
            className="mt-3 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-brand-accent px-4 text-sm font-semibold text-brand-accent-foreground transition-colors duration-[160ms] ease-out hover:bg-brand-accent-hover active:bg-brand-accent-active"
          >
            <Phone className="h-4 w-4" aria-hidden />
            Foglalás telefonon
          </a>
        </nav>
      </div>
    </header>
  );
}
