import Image from "next/image";
import { ArrowDownRight, ArrowRight, ArrowUpRight, CalendarDays, Wrench } from "lucide-react";
import { formatPrice, products } from "@/data/products";

const lowestDaily = Math.min(...products.map((p) => p.pricing.daily));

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

/* Hero photos to try. `position` is the object-position that keeps the car
   clear of the headline and in frame on narrow screens. */
const photos = {
  lake: {
    src: "/images/hero-3@2x.jpg",
    alt: "Ezüst szedán fekete tetőboxszal egy ködös hegyi tó partján",
    position: "50% 62%",
  },
  bridge: {
    src: "/images/hero-bridge.jpg",
    alt: "Fekete autó tetőboxszal egy erdő fölötti viadukton, naplementében",
    position: "74% 30%",
  },
};

const photo = photos.bridge;

const cards = [
  { title: "Hogyan működik a bérlés", href: "#hogyan" },
  { title: "Gyakori kérdések", href: "#gyik" },
];

/**
 * Fjord hero: full-bleed lake photo with a huge centred headline, then an
 * intro statement over a watermark word and a small bento of links.
 * Replaces the Story section; pairs with FjordNav. Styles: `.fj-*`.
 */
export function FjordHero() {
  return (
    <>
      <section id="fooldal" className="fj-hero">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          priority
          quality={92}
          sizes="100vw"
          className="fj-hero-img"
          style={{ objectPosition: photo.position }}
        />
        <div className="fj-hero-scrim" aria-hidden />

        <p className="hero-enter fj-wordmark">
          Napfény tetőbox<sup>™</sup>
        </p>
        <h1 className="hero-enter hero-enter-delay-1 fj-heading">Indulj könnyedén</h1>
      </section>

      <section className="fj-intro" aria-label="Rólunk">
        <div className="page-container">
          <div className="fj-statement-row">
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
          </div>

          <div className="fj-features">
            {features.map(({ icon: Icon, title, text }) => (
              <div key={title} className="fj-feature">
                <span className="fj-feature-icon" aria-hidden>
                  <Icon className="h-5 w-5" strokeWidth={2} />
                </span>
                <div>
                  <h3 className="fj-feature-title">{title}</h3>
                  <p className="fj-feature-text">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <span className="fj-watermark" aria-hidden>
          tetőbox
        </span>
      </section>

      <section className="fj-bento" aria-label="Bérlés röviden">
        <div className="page-container">
          <h2 className="fj-bento-title">Több hely, kevesebb kompromisszum</h2>
          <a href="#modellek" className="fj-pill-btn">
            Modellek és árak
            <ArrowRight className="h-4 w-4" aria-hidden />
          </a>

          <div className="fj-cards">
            {cards.map((card) => (
              <a key={card.href} href={card.href} className="fj-card">
                <span className="fj-card-title">{card.title}</span>
                <span className="fj-card-arrow" aria-hidden>
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </a>
            ))}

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
