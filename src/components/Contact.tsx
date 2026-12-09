import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { contact } from "@/data/products";

/* "H-P: 8:00-18:00 · Szo: 9:00-13:00" → one line per day range */
const hours = contact.hours.split(" · ");

export function Contact() {
  return (
    <section id="kapcsolat" className="fj-contact scroll-mt-[4.75rem]">
      <div className="page-container">
        <Reveal>
          <div className="fj-head">
            <div>
              <p className="fj-kicker">Kapcsolat</p>
              <h2 className="fj-title">Foglalás vagy kérdés? Írj vagy hívj</h2>
            </div>
            <p className="fj-desc">
              Mondd el, milyen autód van és mikor utaznál. Visszajelzünk a szabad időpontokkal és a
              pontos árral.
            </p>
          </div>
        </Reveal>

        <div className="fj-contact-grid">
          <Reveal delay={80} className="h-full">
            <div className="fj-contact-card">
              <p className="fj-contact-label">Foglalás telefonon</p>
              <a href={contact.phoneHref} className="fj-contact-phone">
                {contact.phone}
              </a>

              <dl className="fj-contact-list">
                <div className="fj-contact-row">
                  <dt className="fj-contact-icon">
                    <MapPin className="h-4 w-4" aria-hidden />
                    <span className="sr-only">Átvétel</span>
                  </dt>
                  <dd>
                    <span className="fj-contact-value">{contact.address}</span>
                    <span className="fj-contact-detail">{contact.addressDetail}</span>
                  </dd>
                </div>
                <div className="fj-contact-row">
                  <dt className="fj-contact-icon">
                    <Mail className="h-4 w-4" aria-hidden />
                    <span className="sr-only">E-mail</span>
                  </dt>
                  <dd>
                    <a href={contact.emailHref} className="fj-contact-value fj-contact-link">
                      {contact.email}
                    </a>
                  </dd>
                </div>
                <div className="fj-contact-row">
                  <dt className="fj-contact-icon">
                    <Clock className="h-4 w-4" aria-hidden />
                    <span className="sr-only">Nyitvatartás</span>
                  </dt>
                  <dd>
                    {hours.map((line) => (
                      <span key={line} className="fj-contact-value fj-contact-hours">
                        {line}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>

              <div className="fj-contact-actions">
                <a href={contact.phoneHref} className="fj-btn fj-btn-light">
                  <Phone className="h-4 w-4" aria-hidden />
                  Hívás most
                </a>
                <a href={contact.emailHref} className="fj-btn fj-btn-outline-light">
                  <Mail className="h-4 w-4" aria-hidden />
                  E-mail küldése
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={160} className="h-full">
            <div className="fj-contact-map">
              <iframe
                title="Napfény tetőbox átvételi hely térképe"
                src={`https://maps.google.com/maps?q=${contact.mapQuery}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
