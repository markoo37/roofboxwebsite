import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { contact } from "@/data/products";

export function Contact() {
  return (
    <section
      id="kapcsolat"
      className="scroll-mt-[4.75rem] bg-brand-card px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow="Kapcsolat"
            title="Foglalás vagy kérdés? Írj vagy hívj"
            description="Mondd el, milyen autód van és mikor utaznál. Visszajelzünk a szabad időpontokkal és a pontos árral."
          />
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <Reveal delay={80}>
            <div className="surface-card overflow-hidden rounded-md">
              <iframe
                title="Napfény tetőbox átvételi hely térképe"
                src={`https://maps.google.com/maps?q=${contact.mapQuery}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
                className="h-64 w-full border-0 lg:h-full lg:min-h-[360px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="flex h-full flex-col justify-between rounded-md border border-border-dark bg-brand-elevated p-8 text-text-light sm:p-9">
              <div>
                <h3 className="font-display text-2xl font-semibold tracking-[-0.02em]">
                  Elérhetőségek
                </h3>
                <ul className="mt-8 space-y-5">
                  <li className="flex gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-accent" aria-hidden />
                    <div>
                      <p className="font-medium">{contact.address}</p>
                      <p className="font-subtext mt-1 text-sm text-text-light-muted">
                        {contact.addressDetail}
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-accent" aria-hidden />
                    <a
                      href={contact.phoneHref}
                      className="font-medium transition hover:text-brand-accent-hover"
                    >
                      {contact.phone}
                    </a>
                  </li>
                  <li className="flex gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand-accent" aria-hidden />
                    <a
                      href={contact.emailHref}
                      className="font-medium transition hover:text-brand-accent-hover"
                    >
                      {contact.email}
                    </a>
                  </li>
                  <li className="flex gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand-accent" aria-hidden />
                    <p className="font-subtext text-sm text-text-light-muted">{contact.hours}</p>
                  </li>
                </ul>
              </div>

              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <a
                  href={contact.phoneHref}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-brand-accent px-5 py-3 text-sm font-semibold text-brand-accent-foreground shadow-[0_6px_18px_var(--color-accent-shadow)] transition duration-200 hover:-translate-y-px hover:bg-brand-accent-hover active:translate-y-0 active:bg-brand-accent-active"
                >
                  <Phone className="h-4 w-4" aria-hidden />
                  Hívás most
                </a>
                <a
                  href={contact.emailHref}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm border border-border-dark px-5 py-3 text-sm font-semibold text-text-light transition hover:bg-text-light/10"
                >
                  <Mail className="h-4 w-4" aria-hidden />
                  E-mail küldése
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
