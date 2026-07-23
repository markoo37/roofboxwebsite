"use client";

import { useState } from "react";
import { ModelDetailsDialog } from "@/components/ModelDetailsDialog";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { products, type Product } from "@/data/products";

export function ProductGrid() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <section
      id="modellek"
      className="scroll-mt-[4.75rem] bg-brand-surface px-4 pb-20 pt-12 sm:px-6 sm:pt-14 lg:px-8 lg:pb-24 lg:pt-16"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow="Flottánk"
            title="Bérelhető tetőboxok"
            description="Minden ár tartalmazza a rögzítőkészletet és a használati útmutatót. Hosszabb bérlésnél a heti és havi díj kedvezőbb."
          />
        </Reveal>

        <div id="arak" className="mt-14 grid gap-7 scroll-mt-24 lg:grid-cols-3">
          {products.map((product, index) => (
            <Reveal key={product.id} delay={index * 90}>
              <ProductCard
                product={product}
                onShowDetails={setSelectedProduct}
              />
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
