"use client";

import { Phone } from "lucide-react";
import { BrandLockup } from "@/components/BrandLockup";
import { DesktopNavPill } from "@/components/DesktopNavPill";
import { contact } from "@/data/products";

type UnifiedNavbarProps = {
  className?: string;
  compact?: boolean;
};

/**
 * Single glass navbar: brand | centered links | booking CTA.
 * Desktop layout uses CSS Grid (no absolute centering).
 * Below ~1180px the center links hide; brand + CTA remain.
 */
export function UnifiedNavbar({
  className = "",
  compact = false,
}: UnifiedNavbarProps) {
  return (
    <nav
      className={`unified-navbar ${
        compact ? "unified-navbar-compact" : "unified-navbar-hero"
      } ${className}`}
      aria-label="Fő navigáció"
    >
      <div className="unified-navbar-brand">
        <BrandLockup compact={compact} />
      </div>

      <div className="unified-navbar-links">
        <DesktopNavPill compact={compact} />
      </div>

      <div className="unified-navbar-cta">
        <a
          href={contact.phoneHref}
          className={`nav-cta-btn ${
            compact ? "nav-cta-btn-compact" : "nav-cta-btn-hero"
          }`}
        >
          <Phone
            className={compact ? "h-3.5 w-3.5" : "h-4 w-4"}
            aria-hidden
          />
          Foglalás
        </a>
      </div>
    </nav>
  );
}
