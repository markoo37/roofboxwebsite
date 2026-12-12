import { ArrowDown, ArrowRight, Phone } from "lucide-react";
import { HeroVideo } from "./HeroVideo";
import { contact } from "@/data/products";

/**
 * Fjord hero: the film fills the whole first screen, behind the nav and the
 * type. Three gradients (left, top, bottom) keep the copy and the bar
 * readable and melt the bottom edge into the ink below. Pairs with FjordNav.
 * Styles: `.fj-hero*`, `.fj-film*`.
 */
export function FjordHero() {
  return (
    <section id="fooldal" className="fj-hero" aria-labelledby="fj-hero-title">
      <div className="fj-hero-media">
        <HeroVideo className="fj-hero-video" />
      </div>

      <div className="fj-hero-shade" aria-hidden />

      <div className="fj-hero-content">
        <p className="hero-enter fj-eyebrow">Thule tetőboxbérlés · Szeged</p>
        <h1 id="fj-hero-title" className="hero-enter hero-enter-delay-1 fj-heading">
          Több hely.
          <br />
          Több élmény.
        </h1>
        <p className="hero-enter hero-enter-delay-2 fj-lede">
          <span className="fj-lede-line">Több hely a csomagoknak.</span>{" "}
          <span className="fj-lede-line">Több szabadság az utazáshoz.</span>
        </p>
        <div className="hero-enter hero-enter-delay-3 fj-actions">
          <a href="#modellek" className="fj-cta fj-cta-primary">
            Modellek és árak
            <span className="fj-cta-arrow" aria-hidden>
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </span>
          </a>
          <a href={contact.phoneHref} className="fj-cta fj-cta-ghost">
            <Phone className="h-4 w-4" strokeWidth={2} aria-hidden />
            {contact.phone}
          </a>
        </div>
      </div>

      <a href="#modellek" className="hero-enter hero-enter-delay-4 fj-scroll-cue">
        Fedezd fel
        <ArrowDown className="fj-scroll-cue-icon" strokeWidth={1.75} aria-hidden />
      </a>
    </section>
  );
}
