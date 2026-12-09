"use client";

import { Phone, X } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { UnifiedNavbar } from "@/components/archive/navbar/UnifiedNavbar";
import { NavLink } from "@/components/NavLink";
import { contact } from "@/data/products";
import { navItems } from "@/data/navigation";
import { useActiveSection } from "@/hooks/useActiveSection";
import { usePastHero } from "@/hooks/usePastHero";

const MOBILE_NAV = "min-[1180px]:hidden";

export function Header() {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const { activeId, activate } = useActiveSection();
  const pastHero = usePastHero();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      {/* One continuous navbar — same bar from hero, only compact after leaving hero */}
      <div
        data-sticky-nav
        data-past-hero={pastHero ? "true" : "false"}
        className="site-navbar-shell pointer-events-auto"
      >
        <div className="site-navbar-inner relative">
          <UnifiedNavbar compact={pastHero} />

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="site-navbar-menu-btn"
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
            className="mt-3 inline-flex h-11 items-center justify-center gap-2 rounded-sm bg-brand-accent px-4 text-sm font-semibold text-brand-accent-foreground shadow-[0_6px_18px_var(--color-accent-shadow)] transition duration-200 hover:-translate-y-px hover:bg-brand-accent-hover active:translate-y-0 active:bg-brand-accent-active"
          >
            <Phone className="h-4 w-4" aria-hidden />
            Foglalás telefonon
          </a>
        </nav>
      </div>
    </header>
  );
}
