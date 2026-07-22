import { Quote } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { testimonials } from "@/data/products";

export function Testimonials() {
  return (
    <section className="border-y border-brand-border bg-brand-card px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow="Visszajelzések"
            title="Akik már velünk utaztak"
            description="Valós tapasztalatok, mert fontos, hogy ne csak specifikációkat olvass, hanem tudd, mire számíthatsz."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <Reveal key={item.name} delay={index * 90}>
              <figure className="flex h-full flex-col rounded-xl border border-brand-border bg-brand-surface p-6">
                <Quote className="h-8 w-8 text-brand-accent/40" aria-hidden />
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-brand-dark">
                  „{item.quote}”
                </blockquote>
                <figcaption className="mt-6 border-t border-brand-border pt-4">
                  <p className="font-semibold text-brand-dark">{item.name}</p>
                  <p className="mt-1 text-xs text-brand-muted">{item.context}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
