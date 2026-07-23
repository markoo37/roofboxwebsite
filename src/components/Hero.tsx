"use client";

import {
  ArrowRight,
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
  Wrench,
} from "lucide-react";
import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { UnifiedNavbar } from "@/components/UnifiedNavbar";
import { NavLink } from "@/components/NavLink";

type InfoItem = {
  title: string;
  description: string;
  Icon: LucideIcon;
};

const infoItems: InfoItem[] = [
  {
    title: "3 modell",
    description: "Többféle méret, minden utazáshoz",
    Icon: BriefcaseBusiness,
  },
  {
    title: "Felszerelés",
    description: "Segítünk a helyszínen, gyorsan és biztonságosan",
    Icon: Wrench,
  },
  {
    title: "Szeged",
    description: "Kényelmes átvétel a város több pontján",
    Icon: MapPin,
  },
  {
    title: "Rugalmas foglalás",
    description: "Online foglalás, rugalmas lemondással",
    Icon: CalendarDays,
  },
];

export function Hero() {
  return (
    <section id="fooldal" className="hero-frame relative px-3 pb-20 pt-3 sm:px-4 sm:pb-24 sm:pt-4 lg:px-5 lg:pb-28 lg:pt-5">
      <div className="hero-shell relative mx-auto flex h-[calc(100svh-10.5rem)] min-h-[560px] max-h-[820px] w-full flex-col overflow-hidden rounded-[1.75rem] sm:min-h-[620px] sm:rounded-[1.85rem] lg:h-[calc(100svh-11rem)] lg:min-h-[680px] lg:max-h-[860px] lg:rounded-[2rem]">
        <div className="absolute inset-0 overflow-hidden rounded-[inherit]">
          <Image
            src="/images/hero-image.png"
            alt="Prémium tetőbox egy SUV-n hegyi tó mellett"
            fill
            priority
            className="object-cover object-[72%_center] sm:object-[70%_center] lg:object-[68%_center]"
            sizes="100vw"
          />
          <div className="hero-overlay absolute inset-0" aria-hidden />
        </div>

        <div className="hero-nav-enter relative z-20 mx-auto mt-5 w-[calc(100%-1.5rem)] max-w-[91.25rem] sm:mt-6 sm:w-[calc(100%-2.5rem)] lg:mt-6 lg:w-[calc(100%-4rem)]">
          {/* Single in-hero navbar — mobile menu button lives in Header */}
          <UnifiedNavbar />
        </div>

        <div className="relative z-10 flex flex-1 flex-col justify-center px-5 pb-24 pt-6 sm:px-8 sm:pb-28 lg:px-10 lg:pb-32 xl:px-14">
          <div className="hero-content max-w-[42rem] lg:max-w-[44rem]">
            <p className="hero-enter hero-eyebrow">
              Tetőboxbérlés • Szeged
            </p>

            <h1 className="font-display hero-enter hero-enter-delay-1 hero-heading">
              Több hely
              <br />
              az utazáshoz.
            </h1>

            <p className="hero-enter hero-enter-delay-2 hero-lead">
              Prémium tetőboxok gyors felszereléssel,
              <br className="hidden sm:block" />
              rugalmas átvétellel és egyszerű foglalással.
            </p>

            <div className="hero-enter hero-enter-delay-3 hero-actions">
              <NavLink
                href="#modellek"
                variant="plain"
                className="hero-btn hero-btn-primary"
              >
                Modellek és árak
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
              </NavLink>

              <NavLink
                href="#hogyan"
                variant="plain"
                className="hero-btn hero-btn-secondary"
              >
                Hogyan működik
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
              </NavLink>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-enter hero-enter-delay-3 hero-info-panel relative z-30 mx-auto -mt-16 w-[calc(100%-0.5rem)] max-w-[87.5rem] sm:-mt-[4.5rem] sm:w-[calc(100%-1.5rem)] lg:-mt-20 lg:w-[calc(100%-5.5rem)]">
        <ul className="hero-info-grid">
          {infoItems.map(({ title, description, Icon }) => (
            <li key={title} className="hero-info-item">
              <span className="hero-info-icon" aria-hidden>
                <Icon className="h-5 w-5" strokeWidth={2} />
              </span>
              <div className="min-w-0">
                <p className="hero-info-title">{title}</p>
                <p className="hero-info-desc">{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
