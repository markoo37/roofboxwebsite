import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { contact } from "@/data/products";

export function Contact() {
  return (
    <section id="kapcsolat" className="scroll-mt-20 bg-brand-surface px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow="Kapcsolat"
            title="Foglalás vagy kérdés? Írj vagy hívj"
            description="Mondd el, milyen autód van és mikor utaznál. Visszajelzünk a szabad időpontokkal és a pontos árral."
          />
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <Reveal delay={80}>
            <div className="overflow-hidden rounded-xl border border-brand-border bg-brand-card shadow-sm">
              <iframe
                title="Tetőbox átvételi hely térképe"
                src={`https://maps.google.com/maps?q=${contact.mapQuery}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
                className="h-64 w-full border-0 lg:h-full lg:min-h-[360px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="flex h-full flex-col justify-between rounded-xl border border-border-dark bg-brand-elevated p-8 text-text-light">
              <div>
                <h3 className="font-display text-2xl font-bold">Elérhetőségek</h3>
                <ul className="mt-8 space-y-5">
                  <li className="flex gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-accent" />
                    <div>
                      <p className="font-medium">{contact.address}</p>
                      <p className="mt-1 text-sm text-text-light-muted">{contact.addressDetail}</p>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-accent" />
                    <a href={contact.phoneHref} className="font-medium transition hover:text-brand-accent-hover">
                      {contact.phone}
                    </a>
                  </li>
                  <li className="flex gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand-accent" />
                    <a href={contact.emailHref} className="font-medium transition hover:text-brand-accent-hover">
                      {contact.email}
                    </a>
                  </li>
                  <li className="flex gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand-accent" />
                    <p className="text-sm text-text-light-muted">{contact.hours}</p>
                  </li>
                </ul>
              </div>

              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <a
                  href={contact.phoneHref}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-brand-accent px-5 py-3 text-sm font-semibold text-brand-accent-foreground transition hover:bg-brand-accent-hover active:bg-brand-accent-active"
                >
                  <Phone className="h-4 w-4" />
                  Hívás most
                </a>
                <a
                  href={contact.emailHref}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-border-dark px-5 py-3 text-sm font-semibold text-text-light transition hover:bg-text-light/10"
                >
                  <Mail className="h-4 w-4" />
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
