"use client";

import { Box, ChevronDown, Layers, Maximize2, Phone, Weight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { AccordionPanel } from "@/components/AccordionPanel";
import type { Product } from "@/data/products";
import { contact, exampleTripPrice, formatPrice } from "@/data/products";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const [expanded, setExpanded] = useState(false);
  const panelId = `product-details-${product.id}`;

  return (
    <article
      id={`product-${product.id}`}
      className="surface-card surface-card-interactive scroll-mt-28 flex h-full flex-col overflow-hidden rounded-2xl"
    >
      <div className="relative aspect-[16/10] bg-brand-surface-muted">
        {product.popular ? (
          <span className="absolute left-3 top-3 z-10 rounded-md bg-brand-badge px-2.5 py-1 text-[10px] font-medium tracking-[0.04em] text-brand-badge-foreground">
            Legnépszerűbb
          </span>
        ) : null}
        <Image
          src="/images/thule_base.png"
          alt={product.name}
          fill
          className="object-contain p-5"
          sizes="(max-width: 1024px) 100vw, 33vw"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-brand-accent">
          {product.brand}
        </p>
        <h3 className="font-display mt-1.5 text-lg font-semibold tracking-[-0.02em] text-brand-dark">
          {product.name}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-snug text-brand-muted">
          {product.tagline}
        </p>

        <div className="mt-4 flex items-baseline gap-1.5">
          <span className="font-display text-2xl font-semibold tracking-[-0.03em] text-brand-dark">
            {formatPrice(product.pricing.daily)}
          </span>
          <span className="text-sm text-brand-muted">/ nap</span>
        </div>

        <AccordionPanel open={expanded} id={panelId}>
          <div className="pt-4">
            <div className="grid grid-cols-2 gap-2.5 text-sm text-brand-muted">
              <span className="inline-flex items-center gap-1.5">
                <Box className="h-3.5 w-3.5 shrink-0" />
                {product.capacity} l
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Maximize2 className="h-3.5 w-3.5 shrink-0" />
                {product.dimensions}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Layers className="h-3.5 w-3.5 shrink-0" />
                {product.opening}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Weight className="h-3.5 w-3.5 shrink-0" />
                {product.maxLoad} kg
              </span>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2 rounded-lg bg-brand-surface-muted p-2.5 text-center">
              <div>
                <p className="text-[10px] text-brand-muted">Napi</p>
                <p className="mt-0.5 text-sm font-semibold text-brand-dark">
                  {formatPrice(product.pricing.daily)}
                </p>
              </div>
              <div>
                <p className="text-[10px] text-brand-muted">Heti</p>
                <p className="mt-0.5 text-sm font-semibold text-brand-dark">
                  {formatPrice(product.pricing.weekly)}
                </p>
              </div>
              <div>
                <p className="text-[10px] text-brand-muted">Havi</p>
                <p className="mt-0.5 text-sm font-semibold text-brand-dark">
                  {formatPrice(product.pricing.monthly)}
                </p>
              </div>
            </div>

            <p className="mt-2 text-center text-xs text-brand-muted">
              Példa: 5 nap ={" "}
              <span className="font-semibold text-brand-dark">
                {exampleTripPrice(product.pricing.daily, 5)}
              </span>
            </p>

            {product.specs ? (
              <dl className="mt-3 space-y-2 rounded-lg border border-brand-border bg-brand-surface-muted p-3 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-brand-muted">Súly</dt>
                  <dd className="font-medium text-brand-dark">{product.specs.weight}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-brand-muted">Rögzítés</dt>
                  <dd className="text-right font-medium text-brand-dark">
                    {product.specs.mounting}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-brand-muted">Ajánlott</dt>
                  <dd className="text-right font-medium text-brand-dark">
                    {product.specs.recommended}
                  </dd>
                </div>
                <div>
                  <dt className="text-brand-muted">Tartozék</dt>
                  <dd className="mt-1 font-medium text-brand-dark">{product.specs.includes}</dd>
                </div>
              </dl>
            ) : null}
          </div>
        </AccordionPanel>

        <div className="mt-auto flex gap-2.5 pt-5">
          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1 rounded-[12px] border border-brand-border px-3 py-2.5 text-sm font-medium text-brand-dark transition hover:bg-brand-surface"
            aria-expanded={expanded}
            aria-controls={panelId}
          >
            {expanded ? "Kevesebb" : "Részletek"}
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
            />
          </button>
          <a
            href={contact.phoneHref}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-[12px] bg-brand-accent px-3 py-2.5 text-sm font-semibold text-brand-accent-foreground shadow-[0_6px_18px_var(--color-accent-shadow)] transition duration-200 hover:-translate-y-px hover:bg-brand-accent-hover hover:shadow-[0_8px_22px_var(--color-accent-shadow)] active:translate-y-0 active:bg-brand-accent-active"
          >
            <Phone className="h-4 w-4" />
            Foglalás
          </a>
        </div>
      </div>
    </article>
  );
}
