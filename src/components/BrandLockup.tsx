"use client";

import { CarFront } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useActiveSection } from "@/hooks/useActiveSection";

type BrandLockupProps = {
  className?: string;
  compact?: boolean;
};

export function BrandLockup({ className = "", compact = false }: BrandLockupProps) {
  const { activate } = useActiveSection();

  return (
    <NavLink
      href="#fooldal"
      variant="plain"
      onNavigate={() => activate("fooldal")}
      className={`group inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap text-text-light transition-opacity duration-200 hover:opacity-85 ${
        compact ? "h-8 gap-2" : "h-11"
      } ${className}`}
    >
      <span
        className={`flex shrink-0 items-center justify-center rounded-[10px] bg-brand-accent text-brand-accent-foreground transition-colors duration-200 group-hover:bg-brand-accent-hover ${
          compact ? "h-8 w-8 rounded-[9px]" : "h-11 w-11"
        }`}
        aria-hidden
      >
        <CarFront
          className={compact ? "h-3.5 w-3.5" : "h-5 w-5"}
          strokeWidth={2.25}
        />
      </span>
      <span
        className={`font-display shrink-0 font-semibold leading-none tracking-[-0.04em] ${
          compact ? "text-[17px]" : "text-[22px] sm:text-[23px]"
        }`}
      >
        Tetőbox
      </span>
    </NavLink>
  );
}
