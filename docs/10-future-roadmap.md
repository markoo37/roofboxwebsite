# 10 – Future roadmap

## Filozófia

Minden jövőbeli fejlesztésnek illeszkednie kell az MVP alapelveihez: **egyszerűség, átláthatóság, bővíthetőség**. Az alábbi roadmap prioritás szerint van rendezve; a sorrend változhat üzleti igény alapján.

---

## Phase 2 – Tartalom és konverzió (rövid táv, 1–3 hónap post-launch)

| Feature | Leírás | Üzleti érték |
| ------- | ------ | ------------ |
| **FAQ bővítés** | Teljes FAQ oldal, keresés | Kevesebb telefonos ismétlés |
| **Testimonial / értékelések** | Google értékelés embed vagy idézetek | Bizalom növelés |
| **Blog / tippek** | „Mekkora tetőbox kell?” cikkek | SEO long-tail |
| **Összehasonlító táblázat** | Modellek side-by-side | Döntéstámogatás |
| **Plausible / GA4** | Analitika eseményekkel | Mérhető konverzió |
| **A/B teszt CTA-k** | Hero gomb variánsok | Optimalizálás |

---

## Phase 3 – Admin és elérhetőség (közép táv, 3–6 hónap)

| Feature | Leírás | Technikai megjegyzés |
| ------- | ------ | -------------------- |
| **Tulajdonosi admin** | Bejelentkezés, foglalások CRUD | Supabase Auth + RLS |
| **Foglalás naptár** | Vizuális timeline modellekként | FullCalendar vagy custom |
| **Google Calendar sync** | Események import/export | Google Calendar API |
| **Email értesítések** | Új foglalás / módosítás | Webhook / cron |
| **Több példány / modell** | Quantity mező | Adatmodell bővítés |

### Admin MVP funkciók

- Bejelentkezés (email + jelszó, magic link)
- Foglalások: létrehozás, szerkesztés, törlés
- Modell adatok szerkesztése (ár, leírás)
- Elérhetőség JSON helyett DB-ből

---

## Phase 4 – Online foglalás (hosszú táv, 6–12 hónap)

| Feature | Leírás | Függőség |
| ------- | ------ | -------- |
| **Online foglalási flow** | Dátum + modell + adatok + megerősítés | Phase 3 admin |
| **Foglalás státuszok** | pending / confirmed / cancelled | Email + admin |
| **Automatikus visszaigazoló email** | PDF melléklet (opcionális) | Email provider |
| **Szerződés PDF** | Generált bérleti szerződés | Template engine |

**Fontos:** A teljes online foglalás csak akkor éri meg, ha a tulajdonos napi szinten kezel több érdeklődést, és az admin már megbízhatóan működik.

---

## Phase 5 – Fizetés és számlázás (hosszú táv)

| Feature | Leírás |
| ------- | ------ |
| **Online fizetés** | Stripe / Barion / SimplePay integráció |
| **Kaució kezelés** | Előengedély / visszatartás |
| **Számlázás** | Billingo / Számlázz.hu API |
| **Fizetési emlékeztetők** | Automatikus email |

Magyar piacon: **Barion** vagy **SimplePay** + **Számlázz.hu** gyakori kombináció.

---

## Phase 6 – Skálázás és differenciálás

| Feature | Leírás |
| ------- | ------ |
| **Többnyelvű** | HU + EN (turisták) |
| **3D / AR megjelenítés** | Tetőbox az autón (Three.js / model viewer) |
| **Több átvételi pont** | Multi-location inventory |
| **Kedvezmény kódok** | Szezonális kampányok |
| **Partnerek** | Autószervizek, síközpontok |
| **Mobil app** | Csak ha indokolt forgalom mellett |

---

## Technológiai evolúció (javaslat)

```
MVP (v1)          Phase 3           Phase 4+
─────────         ─────────         ──────────
Static site   →   + Supabase    →   + Booking API
JSON bookings     Admin panel       Payment webhooks
Form API          Real-time DB      Invoice API
```

### Ajánlott stack evolúció

| Réteg | MVP | Később |
| ----- | --- | ------ |
| Frontend | Next.js / Astro | Ugyanaz |
| Styling | Tailwind CSS | + design tokens |
| Adat | JSON / MD fájlok | Supabase Postgres |
| Auth | – | Supabase Auth |
| Email | Resend / Formspree | Resend + templates |
| Hosting | Vercel | Vercel |
| Képek | `/public` vagy Cloudinary | Cloudinary |

---

## Döntési kapuk (Go / No-Go)

Mielőtt a következő fázisba lépünk, ellenőrizzük:

1. **Phase 3 (admin):** Hetente 5+ manuális foglalás? JSON karbantartás fárasztó?
2. **Phase 4 (online booking):** Admin használatban? Visszatérő ügyfelek?
3. **Phase 5 (fizetés):** Jogi / számlázási háttér rendben? Online fizetés igény?

---

## Nem cél (explicit kizárások)

- Marketplace több bérbeadóval (nem Uber-szerű platform)
- Native mobil app MVP-ben
- Webshop / tetőbox értékesítés (külön projekt lenne)
- Automatikus árazás / dynamic pricing

---

## Kapcsolódó dokumentumok

- [01 – Project overview](./01-project-overview.md)
- [06 – Availability](./06-availability.md)
- [07 – Contact flow](./07-contact-flow.md)
