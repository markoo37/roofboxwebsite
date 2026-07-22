"use client";

import { forwardRef, type MouseEvent, type ReactNode } from "react";
import { scrollToSection } from "@/lib/scrollToSection";

type NavLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  variant?: "default" | "plain";
  onNavigate?: () => void;
  ariaCurrent?: "page" | undefined;
};

export const NavLink = forwardRef<HTMLAnchorElement, NavLinkProps>(
  function NavLink(
    {
      href,
      children,
      className = "",
      variant = "default",
      onNavigate,
      ariaCurrent,
    },
    ref,
  ) {
    const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
      if (!href.startsWith("#")) return;

      event.preventDefault();
      onNavigate?.();
      scrollToSection(href);
      window.history.pushState(null, "", href);
      window.dispatchEvent(new Event("hashchange"));
    };

    return (
      <a
        ref={ref}
        href={href}
        onClick={handleClick}
        aria-current={ariaCurrent}
        className={`${variant === "default" ? "nav-link" : "nav-link-plain"} ${className}`}
      >
        {children}
      </a>
    );
  },
);
