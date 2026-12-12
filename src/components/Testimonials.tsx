import { Quote } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { testimonials } from "@/data/products";

export function Testimonials() {
  return (
    <section className="border-y border-border bg-surface-elevated px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow="Visszajelzések"
            title="Akik már velünk utaztak"
            description="Valós tapasztalatok, mert fontos, hogy ne csak specifikációkat olvass, hanem tudd, mire számíthatsz."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3 md:gap-7">
          {testimonials.map((item, index) => (
            <Reveal key={item.name} delay={index * 90}>
              <figure className="surface-card flex h-full flex-col rounded-md p-6 sm:p-7">
                <Quote className="h-7 w-7 text-subtle-foreground/45" aria-hidden />
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground">
                  „{item.quote}”
                </blockquote>
                <figcaption className="mt-6 border-t border-border pt-4">
                  <p className="font-medium text-foreground">{item.name}</p>
                  <p className="font-subtext mt-1 text-sm text-subtle-foreground">{item.context}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
