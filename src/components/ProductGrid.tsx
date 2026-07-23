import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { products } from "@/data/products";

export function ProductGrid() {
  return (
    <section id="modellek" className="scroll-mt-20 bg-brand-surface px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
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
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
