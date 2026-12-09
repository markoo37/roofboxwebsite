"use client";

import { ArrowUpRight, Phone } from "lucide-react";
import Image from "next/image";
import type { Product } from "@/data/products";
import { contact, formatPrice } from "@/data/products";

type ProductCardProps = {
  product: Product;
  onShowDetails: (product: Product) => void;
};

export function ProductCard({ product, onShowDetails }: ProductCardProps) {
  return (
    <article
      id={`product-${product.id}`}
      className="product-card scroll-mt-28 flex h-full flex-col overflow-hidden rounded-md"
    >
      <div className="product-card-media relative aspect-[16/10]">
        {product.popular ? (
          <span className="absolute left-3 top-3 z-10 rounded-xs bg-brand-badge px-2.5 py-1 text-[10px] font-medium tracking-[0.04em] text-brand-badge-foreground">
            Legnépszerűbb
          </span>
        ) : null}
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-contain p-5"
          sizes="(max-width: 1024px) 100vw, 33vw"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="font-subtext text-xs font-semibold uppercase tracking-[0.12em] text-brand-accent">
          {product.brand}
        </p>
        <h3 className="font-display mt-1.5 text-lg font-semibold tracking-[-0.02em] text-brand-dark">
          {product.name}
        </h3>
        <p className="font-subtext mt-1.5 line-clamp-2 text-sm leading-relaxed text-brand-muted">
          {product.tagline}
        </p>

        <div className="mt-4 flex items-baseline gap-1.5">
          <span className="font-display text-2xl font-semibold tracking-[-0.03em] text-brand-dark">
            {formatPrice(product.pricing.daily)}
          </span>
          <span className="text-sm text-brand-muted">/ nap</span>
        </div>

        <div className="mt-auto flex gap-2.5 pt-5">
          <button
            type="button"
            onClick={() => onShowDetails(product)}
            className="product-card-details-btn"
          >
            Részletek
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </button>
          <a href={contact.phoneHref} className="product-card-book-btn">
            <Phone className="h-4 w-4" aria-hidden />
            Foglalás
          </a>
        </div>
      </div>
    </article>
  );
}
