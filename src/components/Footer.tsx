import { Facebook, Instagram } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { navItems } from "@/data/navigation";
import { contact } from "@/data/products";

export function Footer() {
  return (
    <footer className="bg-brand-darker text-text-light">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-9 w-9 shrink-0 overflow-hidden rounded-full bg-white">
                <Image
                  src="/images/tetobox-logo.png"
                  alt=""
                  width={36}
                  height={36}
                  className="h-full w-full object-contain"
                  aria-hidden
                />
              </span>
              <span className="font-display text-lg font-bold">Napfény tetőbox</span>
            </div>
            <p className="font-subtext mt-4 max-w-sm text-base leading-relaxed text-text-light-muted">
              Tetőbox bérlés Szegeden, a Napfény városában. Thule és Hapro modellek, személyes átvétel, segítség a
              felszereléshez.
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-sm bg-text-light/10 transition hover:bg-text-light/20"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-sm bg-text-light/10 transition hover:bg-text-light/20"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-display font-semibold">Navigáció</h3>
            <ul className="mt-4 space-y-2">
              {navItems.map((link) => (
                <li key={link.id}>
                  <Link
                    href={link.href}
                    className="text-sm text-text-light-muted transition hover:text-text-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display font-semibold">Kapcsolat</h3>
            <ul className="mt-4 space-y-2 text-sm text-text-light-muted">
              <li>{contact.address}</li>
              <li>
                <a href={contact.phoneHref} className="transition hover:text-text-light">
                  {contact.phone}
                </a>
              </li>
              <li>
                <a href={contact.emailHref} className="transition hover:text-text-light">
                  {contact.email}
                </a>
              </li>
              <li>{contact.hours}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border-dark pt-8 text-center text-sm text-text-light/45">
          © {new Date().getFullYear()} Napfény tetőbox. Minden jog fenntartva.
        </div>
      </div>
    </footer>
  );
}
