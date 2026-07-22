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
      className={`group inline-flex items-center gap-2.5 text-text-light transition-opacity duration-200 hover:opacity-80 ${
        compact ? "h-8 gap-2" : "h-11"
      } ${className}`}
    >
      <span
        className={`flex shrink-0 items-center justify-center rounded-md bg-brand-accent text-brand-accent-foreground transition-colors duration-200 group-hover:bg-brand-accent-hover ${
          compact ? "h-7 w-7" : "h-9 w-9"
        }`}
        aria-hidden
      >
        <CarFront className={compact ? "h-3.5 w-3.5" : "h-[18px] w-[18px]"} strokeWidth={2.25} />
      </span>
      <span
        className={`font-display font-[650] leading-none tracking-[-0.045em] ${
          compact ? "text-base" : "text-xl sm:text-[1.375rem]"
        }`}
      >
        Tetőbox
      </span>
    </NavLink>
  );
}
