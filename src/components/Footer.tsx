import { Facebook, Instagram } from "lucide-react";
import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { navItems } from "@/data/navigation";
import { contact } from "@/data/products";

export function Footer() {
  return (
    <footer className="bg-inverse text-inverse-foreground">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <BrandLogo className="h-14" />
            <p className="font-subtext mt-4 max-w-sm text-base leading-relaxed text-inverse-muted-foreground">
              Tetőbox bérlés Szegeden, a Napfény városában. Thule és Hapro modellek, személyes átvétel, segítség a
              felszereléshez.
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-sm bg-inverse-foreground/10 transition hover:bg-inverse-foreground/20"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-sm bg-inverse-foreground/10 transition hover:bg-inverse-foreground/20"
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
                    className="text-sm text-inverse-muted-foreground transition hover:text-inverse-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display font-semibold">Kapcsolat</h3>
            <ul className="mt-4 space-y-2 text-sm text-inverse-muted-foreground">
              <li>{contact.address}</li>
              <li>
                <a href={contact.phoneHref} className="transition hover:text-inverse-foreground">
                  {contact.phone}
                </a>
              </li>
              <li>
                <a href={contact.emailHref} className="transition hover:text-inverse-foreground">
                  {contact.email}
                </a>
              </li>
              <li>{contact.hours}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-inverse-foreground/12 pt-8 text-center text-sm text-inverse-foreground/45">
          © {new Date().getFullYear()} Napfény tetőbox. Minden jog fenntartva.
        </div>
      </div>
    </footer>
  );
}
