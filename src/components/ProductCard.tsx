"use client";

import { Phone } from "lucide-react";
import Image from "next/image";
import type { Product } from "@/data/products";
import { contact, formatPrice } from "@/data/products";

export type RentalPeriod = keyof Product["pricing"];

export const rentalPeriods: { key: RentalPeriod; label: string; unit: string; days: number }[] = [
  { key: "daily", label: "Napi", unit: "nap", days: 1 },
  { key: "weekly", label: "Heti", unit: "hét", days: 7 },
  { key: "monthly", label: "Havi", unit: "hónap", days: 30 },
];

type ProductCardProps = {
  product: Product;
  period: RentalPeriod;
  onShowDetails: (product: Product) => void;
};

/** For longer rentals: what the same days would cost at the daily rate, and the saving. */
export function priceSaving(product: Product, period: RentalPeriod) {
  const { days } = rentalPeriods.find((p) => p.key === period)!;
  if (days === 1) return null;
  const atDaily = product.pricing.daily * days;
  const percent = Math.round((1 - product.pricing[period] / atDaily) * 100);
  return percent > 0 ? { atDaily, percent } : null;
}

export function ProductCard({ product, period, onShowDetails }: ProductCardProps) {
  const { unit } = rentalPeriods.find((p) => p.key === period)!;
  const saving = priceSaving(product, period);

  return (
    <article id={`product-${product.id}`} className="fj-model scroll-mt-28">
      <div className="fj-model-media">
        {product.popular ? <span className="fj-model-badge">Legnépszerűbb</span> : null}
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="fj-model-img"
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 45vw, 100vw"
        />
      </div>

      <div className="fj-model-body">
        {product.specs?.recommended ? (
          <p className="fj-model-fit">{product.specs.recommended}</p>
        ) : null}
        <h3 className="fj-model-name">{product.name}</h3>
        <p className="fj-model-tagline">{product.tagline}</p>

        <dl className="fj-model-specs">
          <div className="fj-model-spec">
            <dt>Űrtartalom</dt>
            <dd>{product.capacity} L</dd>
          </div>
          <div className="fj-model-spec">
            <dt>Nyitás</dt>
            <dd>{product.opening}</dd>
          </div>
          <div className="fj-model-spec">
            <dt>Terhelés</dt>
            <dd>{product.maxLoad} kg</dd>
          </div>
        </dl>

        {/* Keyed on period: each switch remounts the figures so they roll in */}
        <div key={period} className="fj-model-price">
          <p className="fj-model-price-row">
            {saving ? (
              <s className="fj-model-was">
                <span className="sr-only">Napi díjjal számolva </span>
                {formatPrice(saving.atDaily)}
              </s>
            ) : null}
            <span className="fj-model-amount">{formatPrice(product.pricing[period])}</span>
            <span className="fj-model-unit">/ {unit}</span>
            {saving ? <span className="fj-model-sale">−{saving.percent}%</span> : null}
          </p>
          <p className="fj-model-note">Rögzítőkészlettel együtt</p>
        </div>

        <div className="fj-model-actions">
          <button
            type="button"
            onClick={() => onShowDetails(product)}
            className="fj-model-btn fj-model-btn-ghost"
          >
            Részletek
          </button>
          <a href={contact.phoneHref} className="fj-model-btn fj-model-btn-solid">
            <Phone className="h-4 w-4" aria-hidden />
            Foglalás
          </a>
        </div>
      </div>
    </article>
  );
}
