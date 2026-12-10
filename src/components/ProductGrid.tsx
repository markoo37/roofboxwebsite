"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { ModelDetailsDialog } from "@/components/ModelDetailsDialog";
import { ProductCard } from "@/components/ProductCard";
import { priceSaving, rentalPeriods, type RentalPeriod } from "@/data/pricing";
import { Reveal } from "@/components/Reveal";
import { products, type Product } from "@/data/products";

/** Biggest saving any model gets on each period, shown on its tab */
const maxSaving = Object.fromEntries(
  rentalPeriods.map((p) => [
    p.key,
    Math.max(0, ...products.map((product) => priceSaving(product, p.key)?.percent ?? 0)),
  ]),
) as Record<RentalPeriod, number>;

/**
 * Segmented control for the rental period. The white thumb slides under
 * the chosen segment; arrow keys move between segments (radio semantics).
 */
function PeriodSwitch({
  value,
  onChange,
}: {
  value: RentalPeriod;
  onChange: (period: RentalPeriod) => void;
}) {
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const index = rentalPeriods.findIndex((p) => p.key === value);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (index + step + rentalPeriods.length) % rentalPeriods.length;
    onChange(rentalPeriods[next].key);
    buttons.current[next]?.focus();
  };

  return (
    <div className="fj-seg" role="radiogroup" aria-label="Bérleti időszak" onKeyDown={onKeyDown}>
      <span
        className="fj-seg-thumb"
        aria-hidden
        style={{ transform: `translateX(${index * 100}%)` }}
      />
      {rentalPeriods.map((period, i) => (
        <button
          key={period.key}
          ref={(el) => {
            buttons.current[i] = el;
          }}
          type="button"
          role="radio"
          aria-checked={period.key === value}
          tabIndex={period.key === value ? 0 : -1}
          className="fj-seg-btn"
          // Commit on press, so the thumb starts moving with the finger down
          onPointerDown={(e) => e.button === 0 && onChange(period.key)}
          onClick={() => onChange(period.key)}
        >
          {period.label}
          {maxSaving[period.key] > 0 ? (
            <span className="fj-seg-sale">
              <span className="sr-only">, akár </span>−{maxSaving[period.key]}%
            </span>
          ) : null}
        </button>
      ))}
    </div>
  );
}

export function ProductGrid() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [period, setPeriod] = useState<RentalPeriod>("daily");

  return (
    <section id="modellek" className="fj-models scroll-mt-[4.75rem]">
      <div className="page-container">
        <Reveal>
          <div className="fj-head">
            <div>
              <p className="fj-kicker">Flottánk · {products.length} modell</p>
              <h2 className="fj-title">Bérelhető tetőboxok</h2>
            </div>
            <div className="fj-head-aside">
              <p className="fj-desc">
                Minden ár tartalmazza a rögzítőkészletet és a használati útmutatót. Hosszabb
                bérlésnél a heti és havi díj kedvezőbb.
              </p>
              <PeriodSwitch value={period} onChange={setPeriod} />
            </div>
          </div>
        </Reveal>

        <div id="arak" className="fj-models-grid scroll-mt-24">
          {products.map((product, index) => (
            <Reveal key={product.id} delay={index * 90} className="h-full">
              <ProductCard product={product} period={period} onShowDetails={setSelectedProduct} />
            </Reveal>
          ))}
        </div>
      </div>

      <ModelDetailsDialog
        product={selectedProduct}
        open={selectedProduct !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedProduct(null);
        }}
      />
    </section>
  );
}
