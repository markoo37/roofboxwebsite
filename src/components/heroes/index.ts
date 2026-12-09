import type { ComponentType } from "react";
import { FloatingNav } from "@/components/FloatingNav";
import { Story } from "@/components/Story";
import { FjordHero, FjordIntro } from "./FjordHero";
import { FjordNav } from "./FjordNav";
import { SunsetHero } from "./SunsetHero";

/**
 * Hero options to compare. Preview any of them with `/?hero=<key>`;
 * without the param the page shows `defaultHero`.
 *
 * A variant sets the nav, the hero, and the section right after it
 * (`intro`, or null when the hero renders its own intro).
 *
 * To add one: create `src/components/heroes/<Name>Hero.tsx`, give its styles
 * their own class prefix in globals.css, and register it here.
 */
export type HeroVariant = {
  Nav: ComponentType;
  Hero: ComponentType;
  Intro: ComponentType | null;
};

export const heroes = {
  sunset: { Nav: FloatingNav, Hero: SunsetHero, Intro: Story },
  fjord: { Nav: FjordNav, Hero: FjordHero, Intro: FjordIntro },
} satisfies Record<string, HeroVariant>;

export type HeroKey = keyof typeof heroes;

export const defaultHero: HeroKey = "fjord";

export function resolveHero(key: string | string[] | undefined): HeroVariant {
  const k = Array.isArray(key) ? key[0] : key;
  return k && k in heroes ? heroes[k as HeroKey] : heroes[defaultHero];
}
