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
    <section id="gyik" className="scroll-mt-20 bg-brand-surface px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <SectionHeading
            eyebrow="GYIK"
            title="Ami leggyakrabban felmerül"
            description="Nem találod a választ? Hívj bátran, szívesen segítünk a saját autódhoz igazítva."
          />
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-12 divide-y divide-brand-border rounded-xl border border-brand-border bg-brand-card">
            {faqItems.map((item, index) => {
              const isOpen = openIndex === index;
              const panelId = `faq-panel-${index}`;

              return (
                <div key={item.question}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-brand-surface-muted/70"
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
                    <div className="px-5 pb-4 text-sm leading-relaxed text-brand-muted">{item.answer}</div>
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
