import Image from "next/image";
import type { CSSProperties } from "react";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Box, CalendarDays, Phone, Wallet, Wrench } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { HeroVideo } from "./HeroVideo";
import { contact, formatPrice, products } from "@/data/products";

const lowestDaily = Math.min(...products.map((p) => p.pricing.daily));
const capacities = products.map((p) => p.capacity);
const minCapacity = Math.min(...capacities);
const maxCapacity = Math.max(...capacities);

/* Quick answers to "how much, how big, how, where" - read straight from
   the product data so the hero never drifts from the catalogue. */
const heroFacts = [
  { icon: Wallet, label: "Napi díj", value: `${formatPrice(lowestDaily)}-tól` },
  {
    icon: Box,
    label: "Űrtartalom",
    value: minCapacity === maxCapacity ? `${minCapacity} liter` : `${minCapacity}–${maxCapacity} liter`,
  },
  { icon: Wrench, label: "Felszerelés", value: "Átvételkor segítünk" },
  { icon: CalendarDays, label: "Átvétel", value: "Szombaton is" },
];

const features = [
  {
    icon: Wrench,
    title: "Helyszíni felszerelés",
    text: "Átvételkor rászereljük a boxot, beállítjuk a rögzítést, és megmutatjuk a zárást.",
  },
  {
    icon: CalendarDays,
    title: "Rugalmas bérlés",
    text: "Napi, heti vagy havi díj: annyi időre viszed, amennyire az út tart.",
  },
];

/* Hero photos to try. Two crops per photo:
   `wide`  – landscape screens, text sits over the photo's empty top-left,
             so the crop keeps the top of the frame and pushes the subject down;
   `tall`  – portrait screens, photo sits above the text, crop keeps the car. */
const photos = {
  lake: {
    src: "/images/hero-3@2x.jpg",
    alt: "Ezüst szedán fekete tetőboxszal egy ködös hegyi tó partján",
    wide: "50% 62%",
    tall: "50% 62%",
  },
  bridge: {
    src: "/images/hero-bridge.jpg",
    alt: "Fekete autó tetőboxszal egy erdő fölötti viadukton, naplementében",
    wide: "50% 0%",
    tall: "84% 50%",
  },
};

const photo = photos.bridge;

const cards = [
  { title: "Hogyan működik a bérlés", href: "#hogyan" },
  { title: "Gyakori kérdések", href: "#gyik" },
];

/**
 * Fjord hero: headline and actions on ink, the film in its own framed
 * canvas below (shown near native size, so it stays crisp), then the facts; then an intro statement over a
 * watermark word and a small bento of links.
 * Replaces the Story section; pairs with FjordNav. Styles: `.fj-*`.
 */
export function FjordHero() {
  return (
    <>
      <section id="fooldal" className="fj-hero">
        <div className="fj-hero-content">
          <h1 className="hero-enter fj-heading">Indulj könnyedén</h1>
          <p className="hero-enter hero-enter-delay-1 fj-lede">
            Prémium Thule tetőboxok bérlése Szegeden, hogy minden utazás kényelmesen induljon.
          </p>
          <div className="hero-enter hero-enter-delay-2 fj-actions">
            <a href="#modellek" className="fj-cta fj-cta-primary">
              Modellek és árak
              <span className="fj-cta-arrow" aria-hidden>
                <ArrowRight className="h-4 w-4" strokeWidth={2.25} />
                <ArrowRight className="h-4 w-4" strokeWidth={2.25} />
              </span>
            </a>
            <a href={contact.phoneHref} className="fj-cta fj-cta-glass">
              <Phone className="h-4 w-4" strokeWidth={2.25} aria-hidden />
              {contact.phone}
            </a>
          </div>
        </div>

        <div
          className="fj-hero-media"
          style={{ "--fj-pos-wide": photo.wide, "--fj-pos-tall": photo.tall } as CSSProperties}
        >
          <HeroVideo className="fj-hero-img fj-hero-video" />
                  </div>

        <div className="fj-facts-band">
          <dl className="hero-enter hero-enter-delay-3 fj-facts">
            {heroFacts.map((fact) => (
              <div key={fact.label} className="fj-fact">
                <dt className="fj-fact-label">
                  <fact.icon className="fj-fact-icon" strokeWidth={1.75} aria-hidden />
                  {fact.label}
                </dt>
                <dd className="fj-fact-value">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}

/** Intro statement and bento of links; rendered after the models section. */
export function FjordIntro() {
  return (
    <>
      <section className="fj-intro" aria-label="Rólunk">
        <div className="page-container">
          <Reveal className="fj-statement-row">
            <span className="fj-dot" aria-hidden>
              <ArrowDownRight className="h-4 w-4" strokeWidth={2.25} />
            </span>
            <p className="fj-statement">
              Prémium tetőboxok Szegeden, felszerelve és beállítva, hogy a csomagok a tetőn
              utazzanak.{" "}
              <span className="fj-statement-muted">
                Az utastér a tiéd, a bőröndök pedig biztonságban követnek.
              </span>
            </p>
          </Reveal>

          <div className="fj-features">
            {features.map(({ icon: Icon, title, text }, index) => (
              <Reveal key={title} className="fj-feature" delay={index * 120}>
                <span className="fj-feature-icon" aria-hidden>
                  <Icon className="h-5 w-5" strokeWidth={2} />
                </span>
                <div>
                  <h3 className="fj-feature-title">{title}</h3>
                  <p className="fj-feature-text">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <span className="fj-watermark" aria-hidden>
          tetőbox
        </span>
      </section>

      <section className="fj-bento" aria-label="Bérlés röviden">
        <div className="page-container">
          <Reveal>
            <h2 className="fj-bento-title">Több hely, kevesebb kompromisszum</h2>
            <a href="#modellek" className="fj-pill-btn">
              Modellek és árak
              <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
          </Reveal>

          <div className="fj-cards">
            {cards.map((card, index) => (
              <Reveal key={card.href} delay={index * 90}>
                <a href={card.href} className="fj-card">
                  <span className="fj-card-title">{card.title}</span>
                  <span className="fj-card-arrow" aria-hidden>
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </a>
              </Reveal>
            ))}

            <Reveal delay={cards.length * 90}>
              <a href="#modellek" className="fj-card fj-card-dark">
                <span className="fj-card-title">Napi bérleti díj</span>
                <span className="fj-card-arrow" aria-hidden>
                  <ArrowUpRight className="h-4 w-4" />
                </span>
                <span className="fj-card-stat">
                  <span className="fj-card-stat-value">{formatPrice(lowestDaily)}</span>
                  <span className="fj-card-stat-label">-tól, helyszíni felszereléssel.</span>
                </span>
              </a>
            </Reveal>
          </div>

          <div className="fj-photo">
            <Image
              src="/images/cinematic_hero_pic.png"
              alt="Tetőboxos autó úton a hegyek között"
              fill
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="fj-photo-img"
            />
          </div>
        </div>
      </section>
    </>
  );
}
