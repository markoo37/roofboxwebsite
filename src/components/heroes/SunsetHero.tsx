import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { contact, formatPrice, products } from "@/data/products";

const lowestDaily = Math.min(...products.map((p) => p.pricing.daily));
const minCap = Math.min(...products.map((p) => p.capacity));
const maxCap = Math.max(...products.map((p) => p.capacity));

const facts = [
  { value: String(products.length), label: "Prémium tetőbox modell" },
  { value: `${minCap}–${maxCap} L`, label: "Csomagtér a tetőn" },
  { value: `${formatPrice(lowestDaily)}-tól`, label: "Napi bérleti díj" },
];

/**
 * Sunset hero. The photo is shown at (or below) its native width so it stays
 * sharp; on wider screens its edges feather into a sky gradient sampled from
 * the photo itself, so the scene still reads edge to edge.
 * Styles: `.hx-*` in src/app/globals.css.
 */
export function SunsetHero() {
  return (
    <section id="fooldal" className="hx">
      <div className="hx-sky">
        <div className="hx-media">
          <Image
            src="/images/hero-new@2x.jpg"
            alt="Sötét kombi tetőboxszal, naplementében, oldalnézetből"
            fill
            priority
            quality={92}
            sizes="(min-width: 1600px) 1600px, 100vw"
            className="hx-media-img"
          />
        </div>
      </div>

      <div className="page-container hx-content">
        <h1 className="hero-enter hero-enter-delay-1 hx-heading">Minden elfér.</h1>
        <p className="hero-enter hero-enter-delay-2 hx-lead">
          Prémium tetőboxok napi{" "}
          <span className="whitespace-nowrap">{formatPrice(lowestDaily)}-tól</span>, helyszíni
          felszereléssel.
          Pakolj bátran, az utastér a tiéd marad.
        </p>
        <div className="hero-enter hero-enter-delay-2 hx-actions">
          <a href="#modellek" className="hx-btn hx-btn-light">
            Modellek és árak
            <ArrowRight className="h-4 w-4" aria-hidden />
          </a>
          <a href={contact.phoneHref} className="hx-btn hx-btn-ghost">
            Foglalás telefonon
          </a>
        </div>

        <dl className="hero-enter hero-enter-delay-3 hx-facts">
          {facts.map((fact) => (
            <div key={fact.label} className="hx-fact">
              <dt className="hx-fact-label">{fact.label}</dt>
              <dd className="hx-fact-value">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Tab that hands the dark hero over to the white page */}
      <div className="hx-tab" aria-hidden />
    </section>
  );
}
