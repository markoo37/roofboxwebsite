import { Check, Phone } from "lucide-react";
import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { contact, featuredProduct, formatPrice } from "@/data/products";

const highlights = [
  "Kétoldali nyitás, parkolás sem probléma",
  "500 liter, elfér mellette a sífelszerelés is",
  "Thule Rapid System: gyors, biztonságos rögzítés",
  "Átvételkor végigmutatjuk a használatot",
];

export function FeaturedModel() {
  return (
    <section
      id="kiemelt"
      className="scroll-mt-[4.75rem] border-y border-brand-border bg-brand-section-soft px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <Reveal>
          <div className="relative">
            <div
              className="absolute -left-3 -top-3 h-full w-full rounded-2xl bg-brand-accent-soft"
              aria-hidden
            />
            <div className="surface-card relative overflow-hidden rounded-2xl">
              <Image
                src={featuredProduct.image}
                alt={featuredProduct.name}
                width={800}
                height={600}
                className="h-auto w-full object-contain p-10"
              />
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div>
            <p className="text-[13px] font-medium uppercase tracking-[0.18em] text-brand-accent">
              Kiemelt ajánlat
            </p>
            <h2 className="font-display mt-3.5 text-3xl font-semibold tracking-[-0.03em] text-brand-dark sm:text-[2.5rem] sm:leading-[1.1]">
              {featuredProduct.name}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-brand-muted">
              {featuredProduct.tagline}
            </p>

            <ul className="mt-8 space-y-3.5">
              {highlights.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-brand-dark">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" strokeWidth={2} />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <div className="rounded-[12px] border border-brand-border bg-brand-card px-5 py-3">
                <p className="text-xs text-brand-muted">Napi díj</p>
                <p className="font-display text-xl font-semibold tracking-[-0.02em] text-brand-dark">
                  {formatPrice(featuredProduct.pricing.daily)}
                </p>
              </div>
              <div className="rounded-[12px] border border-brand-border bg-brand-card px-5 py-3">
                <p className="text-xs text-brand-muted">Heti díj</p>
                <p className="font-display text-xl font-semibold tracking-[-0.02em] text-brand-dark">
                  {formatPrice(featuredProduct.pricing.weekly)}
                </p>
              </div>
            </div>

            <a
              href={contact.phoneHref}
              className="mt-8 inline-flex items-center gap-2 rounded-[12px] bg-brand-accent px-6 py-3.5 text-sm font-semibold text-brand-accent-foreground shadow-[0_6px_18px_var(--color-accent-shadow)] transition duration-200 hover:-translate-y-px hover:bg-brand-accent-hover hover:shadow-[0_8px_22px_var(--color-accent-shadow)] active:translate-y-0 active:bg-brand-accent-active"
            >
              <Phone className="h-4 w-4" aria-hidden />
              Érdeklődöm a Motion XL iránt
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
