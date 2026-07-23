"use client";

import { Phone, X } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { BrandLockup } from "@/components/BrandLockup";
import { UnifiedNavbar } from "@/components/UnifiedNavbar";
import { NavLink } from "@/components/NavLink";
import { contact } from "@/data/products";
import { navItems } from "@/data/navigation";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useScrolled } from "@/hooks/useScrolled";

/** Show sticky bar once the in-hero nav has left the viewport. */
const STICKY_THRESHOLD = 120;

/** Match CSS: full desktop nav from 1180px up. */
const DESKTOP_NAV = "min-[1180px]:block max-[1179px]:hidden";
const MOBILE_NAV = "min-[1180px]:hidden";

export function Header() {
  const [open, setOpen] = useState(false);
  const menuId = useId();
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
      {/* Desktop sticky — only after scroll; mutually exclusive with in-hero bar visibility */}
      <div
        data-sticky-nav
        aria-hidden={!scrolled}
        className={`sticky-nav-surface ${DESKTOP_NAV} ${
          scrolled
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <div className="mx-auto max-w-[91.25rem] px-5 pt-3 pb-3 lg:px-8">
          <UnifiedNavbar compact />
        </div>
      </div>

      {/* Compact / mobile chrome — menu button; brand+CTA only after scroll */}
      <div
        className={`pointer-events-auto sticky-nav-surface ${MOBILE_NAV} ${
          scrolled
            ? "border-b border-border-dark bg-brand-darker/88 backdrop-blur-[22px]"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-14 max-w-[96rem] items-center justify-between px-4 sm:px-5">
          <BrandLockup
            compact
            className={
              scrolled ? "opacity-100" : "pointer-events-none opacity-0"
            }
          />

          <div className="flex h-10 items-center gap-2">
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
              className="inline-flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-[12px] border border-white/12 bg-white/10 backdrop-blur-md"
              aria-expanded={open}
              aria-controls={menuId}
              aria-label={open ? "Menü bezárása" : "Menü megnyitása"}
            >
              {open ? (
                <X className="h-4 w-4 text-text-light" aria-hidden />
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
        id={menuId}
        className={`pointer-events-auto mobile-nav-panel border-b border-brand-border bg-brand-card/96 backdrop-blur-md ${MOBILE_NAV}`}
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
            className="mt-3 inline-flex h-11 items-center justify-center gap-2 rounded-[12px] bg-brand-accent px-4 text-sm font-semibold text-brand-accent-foreground shadow-[0_6px_18px_var(--color-accent-shadow)] transition duration-200 hover:-translate-y-px hover:bg-brand-accent-hover active:translate-y-0 active:bg-brand-accent-active"
          >
            <Phone className="h-4 w-4" aria-hidden />
            Foglalás telefonon
          </a>
        </nav>
      </div>
    </header>
  );
}
