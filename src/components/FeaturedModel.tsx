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
    <section id="kiemelt" className="scroll-mt-24 border-y border-brand-border bg-brand-surface px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <div className="relative">
            <div className="absolute -left-3 -top-3 h-full w-full rounded-xl bg-brand-accent-soft" aria-hidden />
            <div className="relative overflow-hidden rounded-xl border border-brand-border bg-brand-card shadow-sm">
              <Image
                src="/images/thule_base.png"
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
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-accent">
              Kiemelt ajánlat
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold text-brand-dark sm:text-4xl">
              {featuredProduct.name}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-brand-muted">{featuredProduct.tagline}</p>

            <ul className="mt-8 space-y-3">
              {highlights.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-brand-dark">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-4">
              <div className="rounded-lg bg-brand-surface-muted px-5 py-3">
                <p className="text-xs text-brand-muted">Napi díj</p>
                <p className="font-display text-xl font-bold text-brand-dark">
                  {formatPrice(featuredProduct.pricing.daily)}
                </p>
              </div>
              <div className="rounded-lg bg-brand-surface-muted px-5 py-3">
                <p className="text-xs text-brand-muted">Heti díj</p>
                <p className="font-display text-xl font-bold text-brand-dark">
                  {formatPrice(featuredProduct.pricing.weekly)}
                </p>
              </div>
            </div>

            <a
              href={contact.phoneHref}
              className="mt-8 inline-flex items-center gap-2 rounded-md bg-brand-accent px-6 py-3.5 text-sm font-semibold text-brand-accent-foreground transition hover:bg-brand-accent-hover active:bg-brand-accent-active"
            >
              <Phone className="h-4 w-4" />
              Érdeklődöm a Motion XL iránt
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
