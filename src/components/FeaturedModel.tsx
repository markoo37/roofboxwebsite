import { ArrowRight, Check, Phone, Sparkles } from "lucide-react";
import Image from "next/image";
import { priceSaving, rentalPeriods } from "@/data/pricing";
import { Reveal } from "@/components/Reveal";
import { contact, featuredProduct as product, formatPrice } from "@/data/products";

/* Figures come from the product data, so the copy never drifts from it */
const highlights = [
  `${product.opening} nyitás, parkolás sem probléma`,
  `${product.capacity} liter, elfér mellette a sífelszerelés is`,
  "Thule Rapid System: gyors, biztonságos rögzítés",
  "Átvételkor végigmutatjuk a használatot",
];

/**
 * Featured model, framed as one ink card: the section's most important
 * offer, so it takes the system's emphasis surface (Asphalt Ink, with the
 * amber spark that only lives on black). The product sits on an inset
 * concrete panel; highlights and rates use white hairlines. Styles: `.fj-feat*`.
 */
export function FeaturedModel() {
  return (
    <section id="kiemelt" className="fj-feat scroll-mt-[4.75rem]">
      <div className="page-container">
        <Reveal className="fj-feat-card">
          <div className="fj-feat-media">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="fj-feat-img"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>

          <div className="fj-feat-body">
            <p className="fj-feat-flag">
              <Sparkles className="h-3.5 w-3.5" strokeWidth={2.25} aria-hidden />
              Kiemelt ajánlat
            </p>
            <p className="fj-feat-kicker">
              {product.brand}
              {product.specs?.recommended ? ` · ${product.specs.recommended}` : null}
            </p>
            <h2 className="fj-feat-title">{product.name}</h2>
            <p className="fj-feat-tagline">{product.tagline}</p>

            <ul className="fj-feat-list">
              {highlights.map((item) => (
                <li key={item}>
                  <span className="fj-feat-check" aria-hidden>
                    <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <dl className="fj-feat-rates">
              {rentalPeriods.map((period) => {
                const saving = priceSaving(product, period.key);
                return (
                  <div key={period.key} className="fj-feat-rate">
                    <dt>{period.label} díj</dt>
                    <dd>
                      <span className="fj-feat-rate-amount">
                        {formatPrice(product.pricing[period.key])}
                      </span>
                      {saving ? (
                        <span className="fj-feat-rate-sale">
                          <span className="sr-only">, a napi díjhoz képest </span>−{saving.percent}%
                        </span>
                      ) : null}
                    </dd>
                  </div>
                );
              })}
            </dl>

            <div className="fj-feat-actions">
              <a href={contact.phoneHref} className="fj-model-btn fj-feat-btn-light">
                <Phone className="h-4 w-4" aria-hidden />
                {product.name} foglalása
              </a>
              <a href="#modellek" className="fj-model-btn fj-feat-btn-outline">
                Összes modell
                <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
