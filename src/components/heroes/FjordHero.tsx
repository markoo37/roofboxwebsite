import type { CSSProperties } from "react";
import { ArrowRight, Box, CalendarDays, Phone, Wallet, Wrench } from "lucide-react";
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

/**
 * Fjord hero: headline and actions on ink, the film in its own framed
 * canvas below (shown near native size, so it stays crisp), then the facts.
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
