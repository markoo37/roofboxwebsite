import { CalendarCheck, Car, Phone, RotateCcw, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { contact } from "@/data/products";

type Step = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const steps: Step[] = [
  {
    icon: CalendarCheck,
    title: "Egyeztetünk telefonon",
    description:
      "Melyik modell kell, milyen autóra, mikor veszed át. Ha nem vagy biztos a kompatibilitásban, azt is megnézzük.",
  },
  {
    icon: Car,
    title: "Átvétel és felszerelés",
    description:
      "Szegeden, előre egyeztetett időpontban. Megmutatjuk a rögzítést, vagy együtt szereljük fel.",
  },
  {
    icon: RotateCcw,
    title: "Visszaadás, kész",
    description:
      "Ugyanott adod vissza. Ellenőrizzük a boxot, a kauciót pedig azonnal rendezzük.",
  },
];

/**
 * How renting works: the shared section head, then three numbered steps
 * as concrete cards. Styles: `.fj-how*`.
 */
export function HowItWorks() {
  return (
    <section id="hogyan" className="fj-how scroll-mt-[4.75rem]">
      <div className="page-container">
        <Reveal>
          <div className="fj-head">
            <div>
              <p className="fj-kicker">Hogyan működik · {steps.length} lépés</p>
              <h2 className="fj-title fj-how-title">Három lépés, aztán már úton is lehetsz</h2>
            </div>
            <div className="fj-head-aside">
              <p className="fj-desc">
                Nincs bonyolult online rendszer: beszélünk, egyeztetünk, és kész. Pont, ahogy egy
                helyi bérlőnél elvárható.
              </p>
              <a href={contact.phoneHref} className="fj-model-btn fj-model-btn-solid fj-how-call">
                <Phone className="h-4 w-4" aria-hidden />
                {contact.phone}
              </a>
            </div>
          </div>
        </Reveal>

        <ol className="fj-how-steps">
          {steps.map(({ icon: Icon, title, description }, index) => (
            <li key={title} className="fj-how-item">
              <Reveal delay={index * 90} className="h-full">
                <article className="fj-how-step">
                  <div className="fj-how-step-top">
                    <p className="fj-how-num">
                      <span className="fj-how-num-label">Lépés</span>
                      <span className="fj-how-num-value">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </p>
                    <span className="fj-how-icon" aria-hidden>
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                  </div>
                  <h3 className="fj-how-step-title">{title}</h3>
                  <p className="fj-how-step-text">{description}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
