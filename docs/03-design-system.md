# 03 – Design system

## Design irány

**Prémium, letisztult, megbízható** – nem webshop-hangulat, hanem minőségi szolgáltatás érzete. Inspiráció: prémium autóbérlés, outdoor brandek, modern SaaS landing oldalak.

### Kulcsszavak

- Tiszta
- Professzionális
- Természetes fények (fotók)
- Sok whitespace
- Kontrasztos, de nem agresszív CTA-k

## Színpaletta (javaslat – finomítható design fázisban)

> Elavult javaslat. Az élő színrendszer: [12-color-themes.md](12-color-themes.md) (szemantikus tokenek, palettaregiszter).

| Token | Hex | Használat |
| ----- | --- | --------- |
| `--color-primary` | `#1B3A4B` | Fő márkaszín, fejléc, kiemelések |
| `--color-primary-light` | `#2D5F7A` | Hover, másodlagos elemek |
| `--color-accent` | `#E8A838` | CTA gombok, kiemelő badge |
| `--color-accent-hover` | `#D4952E` | CTA hover |
| `--color-background` | `#FAFAF8` | Oldal háttér |
| `--color-surface` | `#FFFFFF` | Kártyák, panelek |
| `--color-text` | `#1A1A1A` | Fő szöveg |
| `--color-text-muted` | `#6B7280` | Másodlagos szöveg |
| `--color-border` | `#E5E7EB` | Elválasztók, keretek |
| `--color-success` | `#059669` | Elérhető |
| `--color-warning` | `#D97706` | Korlátozott / érdeklődj |
| `--color-error` | `#DC2626` | Foglalt / hiba |

## Tipográfia

| Szint | Méret (desktop) | Méret (mobil) | Súly |
| ----- | --------------- | ------------- | ---- |
| H1 | 48px / 3rem | 32px | 700 |
| H2 | 36px / 2.25rem | 28px | 700 |
| H3 | 24px / 1.5rem | 22px | 600 |
| H4 | 20px / 1.25rem | 18px | 600 |
| Body | 16px / 1rem | 16px | 400 |
| Body small | 14px | 14px | 400 |
| Caption | 12px | 12px | 400 |

**Betűtípus javaslat:**

- **Heading:** [DM Sans](https://fonts.google.com/specimen/DM+Sans) vagy [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans)
- **Body:** Ugyanaz a család vagy [Inter](https://fonts.google.com/specimen/Inter)

**Sorköz:** body `1.6`, heading `1.2`

## Térköz és rács

- **Max content width:** 1200px
- **Section padding:** 80px függőleges (desktop), 48px (mobil)
- **Grid:** 12 oszlop, 24px gutter
- **Kártya padding:** 24px
- **Border radius:** 8px (kártyák), 6px (gombok), 12px (nagyobb hero elemek)

## Komponensek

### Gombok

| Típus | Stílus | Használat |
| ----- | ------ | --------- |
| Primary | Accent háttér, sötét vagy fehér szöveg | Fő CTA: Kapcsolat, Ellenőrzés |
| Secondary | Outline, primary border | Másodlagos akció |
| Ghost | Csak szöveg + ikon | Navigáció, vissza |
| Phone | Zöld vagy primary, telefon ikon | Kiemelt hívás gomb |

**Minimum touch target:** 44×44px (mobil)

### Kártyák (modell kártya)

- Fehér háttér, enyhe árnyék (`box-shadow: 0 1px 3px rgba(0,0,0,0.08)`)
- Kép 16:10 arány
- Modell neve, rövid spec (űrtartalom, szélesség)
- Ár „/ nap” formátumban
- „Részletek” link + „Elérhetőség” gyorslink

### Badge / címke

- `Elérhető` – success
- `Foglalt` – error
- `Népszerű` – accent
- `Nagy méret` – primary light

### Form elemek

- 48px magas input mezők mobilon
- Egyértelmű label minden mező felett
- Hibaüzenet piros, ikonnal
- Dátumválasztó: natív vagy lightweight date picker (mobilbarát)

### Ikonok

- [Lucide](https://lucide.dev/) vagy [Heroicons](https://heroicons.com/) – outline stílus
- Méret: 20–24px inline, 32–48px feature ikonok

## Képi irányelvek

- **Valós fotók** a tulajdonos tetőboxairól – stock kép csak placeholder
- Autó + tetőbox kontextusban (utazás érzet)
- Egységes színtónus (utólagos enyhe színezés elfogadható)
- WebP / AVIF formátum, lazy loading
- Hero: min. 1920px széles forrás

## Animáció és interakció

- **Finom, nem feltűnő** – fade-in scroll-on, gomb hover
- `prefers-reduced-motion` tiszteletben tartása
- Nincs auto-play slider hanggal
- Átmenetek: 150–250ms ease

## Reszponzív töréspontok

| Név | Szélesség |
| --- | --------- |
| Mobile | < 640px |
| Tablet | 640px – 1024px |
| Desktop | > 1024px |

**Mobile-first** fejlesztés.

## Akadálymentesség (a11y)

- Színkontraszt WCAG AA (minimum 4.5:1 body szöveg)
- Fókusz állapot minden interaktív elemen
- Alt szöveg minden tartalmi képen
- Form mezők `label` + `aria-describedby` hibákhoz
- Skip to content link

## Kapcsolódó dokumentumok

- [04 – Homepage](./04-homepage.md)
- [05 – Model pages](./05-model-pages.md)
- [09 – SEO](./09-seo.md)
