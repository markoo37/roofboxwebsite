"use client";

import { Phone, Plus } from "lucide-react";
import { useState } from "react";
import { AccordionPanel } from "@/components/AccordionPanel";
import { Reveal } from "@/components/Reveal";
import { contact, faqItems } from "@/data/products";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="gyik" className="fj-faq scroll-mt-[4.75rem]">
      <div className="page-container fj-faq-layout">
        <Reveal className="fj-faq-intro">
          <p className="fj-kicker">GYIK</p>
          <h2 className="fj-title">Ami leggyakrabban felmerül</h2>
          <p className="fj-desc fj-faq-desc">
            Nem találod a választ? Hívj bátran, szívesen segítünk a saját autódhoz igazítva.
          </p>
          <a href={contact.phoneHref} className="fj-btn fj-btn-ghost fj-faq-call">
            <Phone className="h-4 w-4" aria-hidden />
            Kérdezz telefonon
          </a>
        </Reveal>

        <Reveal delay={120}>
          <ul className="fj-faq-list">
            {faqItems.map((item, index) => {
              const isOpen = openIndex === index;
              const panelId = `faq-panel-${index}`;
              const buttonId = `faq-button-${index}`;

              return (
                <li key={item.question} className="fj-faq-item" data-open={isOpen}>
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="fj-faq-question"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                    >
                      <span>{item.question}</span>
                      <span className="fj-faq-icon" aria-hidden>
                        <Plus className="h-4 w-4" strokeWidth={2.25} />
                      </span>
                    </button>
                  </h3>
                  <AccordionPanel open={isOpen} id={panelId}>
                    <p className="fj-faq-answer" role="region" aria-labelledby={buttonId}>
                      {item.answer}
                    </p>
                  </AccordionPanel>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
