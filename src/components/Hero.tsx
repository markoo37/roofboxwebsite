"use client";

import { ArrowRight, Phone } from "lucide-react";
import Image from "next/image";
import { BrandLockup } from "@/components/BrandLockup";
import { DesktopNavPill } from "@/components/DesktopNavPill";
import { NavLink } from "@/components/NavLink";
import { contact } from "@/data/products";

const stats = [
  { label: "Méret", value: "3 modell" },
  { label: "Szolgáltatás", value: "Felszerelés" },
  { label: "Átvétel", value: "Budapest" },
];

export function Hero() {
  return (
    <section
      id="fooldal"
      className="hero-frame relative px-3 pb-4 pt-3 sm:px-3.5 sm:pb-4 sm:pt-3 lg:px-2 lg:pb-3 lg:pt-2 xl:px-2.5"
    >
      <div className="hero-shell relative mx-auto flex min-h-[min(92vh,920px)] w-full max-w-none flex-col overflow-hidden rounded-[1.5rem] sm:rounded-[1.75rem] lg:rounded-[2rem]">
        <div className="absolute inset-0 overflow-hidden rounded-[1.5rem] sm:rounded-[1.75rem] lg:rounded-[2rem]">
          <Image
            src="/images/hero-image.png"
            alt="Tetőbox egy autón hegyi úton"
            fill
            priority
            className="object-cover object-[68%_center] sm:object-center"
            sizes="100vw"
          />
          <div className="hero-overlay absolute inset-0" aria-hidden />
        </div>

        <div className="hero-nav-enter relative z-10 grid grid-cols-[1fr_auto_1fr] items-center gap-3 px-5 pt-8 sm:px-8 sm:pt-9 lg:px-10 lg:pt-10">
          <BrandLockup />

          <DesktopNavPill className="hidden lg:block" />

          <div className="flex h-11 items-center justify-end gap-2">
            <a href={contact.phoneHref} className="nav-cta-btn nav-cta-btn-hero hidden sm:inline-flex">
              <Phone className="h-4 w-4" aria-hidden />
              Foglalás
            </a>
            <div className="h-11 w-11 sm:hidden" aria-hidden />
          </div>
        </div>

        <div className="relative z-10 flex flex-1 flex-col justify-end px-5 pb-0 pt-8 sm:px-8 lg:px-10">
          <div className="mb-8 max-w-[36rem] lg:mb-10">
            <h1 className="font-display hero-enter text-[clamp(2.75rem,5.8vw,5rem)] font-[650] leading-[0.95] tracking-[-0.045em] text-text-light">
              Több hely
              <br />
              az utazáshoz.
            </h1>

            <p className="hero-enter hero-enter-delay-1 mt-5 max-w-[28rem] text-[15px] leading-[1.55] text-text-light/75 sm:mt-6 sm:text-base">
              Tetőboxbérlés Budapesten három méretben. Segítünk kiválasztani a
              megfelelő modellt, és kérésre a felszerelésben is.
            </p>
          </div>

          <div className="hero-enter hero-enter-delay-2 hero-bottom-bar">
            <NavLink
              href="#modellek"
              variant="plain"
              className="inline-flex h-12 shrink-0 items-center gap-2.5 rounded-full bg-brand-accent px-6 text-[14px] font-semibold text-brand-accent-foreground transition-colors duration-200 hover:bg-brand-accent-hover active:bg-brand-accent-active focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
            >
              Modellek és árak
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
            </NavLink>

            <dl className="grid min-w-0 flex-1 grid-cols-3 gap-4 sm:gap-10 lg:gap-16">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-[11px] font-medium uppercase tracking-[0.08em] text-brand-muted">
                    {stat.label}
                  </dt>
                  <dd className="font-display mt-1 text-base font-semibold tracking-[-0.02em] text-brand-dark sm:text-lg">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
