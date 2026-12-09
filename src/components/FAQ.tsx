"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { AccordionPanel } from "@/components/AccordionPanel";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { faqItems } from "@/data/products";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="gyik"
      className="scroll-mt-[4.75rem] bg-brand-section-soft px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <SectionHeading
            eyebrow="GYIK"
            title="Ami leggyakrabban felmerül"
            description="Nem találod a választ? Hívj bátran, szívesen segítünk a saját autódhoz igazítva."
          />
        </Reveal>

        <Reveal delay={120}>
          <div className="surface-card mt-14 divide-y divide-brand-border overflow-hidden rounded-md">
            {faqItems.map((item, index) => {
              const isOpen = openIndex === index;
              const panelId = `faq-panel-${index}`;

              return (
                <div key={item.question}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4.5 text-left transition-colors hover:bg-brand-surface-muted/60 sm:px-6"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                  >
                    <span className="font-medium text-brand-dark">{item.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-brand-muted transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AccordionPanel open={isOpen} id={panelId}>
                    <div className="font-subtext px-5 pb-5 text-base leading-relaxed text-brand-muted sm:px-6">
                      {item.answer}
                    </div>
                  </AccordionPanel>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
