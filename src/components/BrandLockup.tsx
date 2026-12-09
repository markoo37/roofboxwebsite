"use client";

import Image from "next/image";
import { NavLink } from "@/components/NavLink";
import { useActiveSection } from "@/hooks/useActiveSection";

type BrandLockupProps = {
  className?: string;
  compact?: boolean;
};

export function BrandLockup({ className = "", compact = false }: BrandLockupProps) {
  const { activate } = useActiveSection();
  const size = compact ? 32 : 40;

  return (
    <NavLink
      href="#fooldal"
      variant="plain"
      onNavigate={() => activate("fooldal")}
      className={`group inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap text-text-light transition-[height,gap,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-85 ${
        compact ? "h-9 gap-2" : "h-11"
      } ${className}`}
    >
      <span
        className={`relative shrink-0 overflow-hidden rounded-full bg-white transition-[width,height] duration-300 ${
          compact ? "h-8 w-8" : "h-10 w-10"
        }`}
      >
        <Image
          src="/images/tetobox-logo.png"
          alt=""
          width={size}
          height={size}
          className="h-full w-full object-contain"
          aria-hidden
          priority
        />
      </span>
      <span
        className={`font-display flex shrink-0 items-center font-semibold leading-none tracking-[-0.04em] transition-[font-size] duration-300 ${
          compact ? "text-[17px]" : "text-[21px] sm:text-[22px]"
        }`}
      >
        Napfény tetőbox
      </span>
    </NavLink>
  );
}
