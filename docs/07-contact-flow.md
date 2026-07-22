# 07 – Kapcsolatfelvételi folyamat

## Cél

Minél **kevesebb súrlódással** juttassuk el az érdeklődőt a tulajdonoshoz, miközben **elegendő információt** gyűjtünk a gyors válaszadáshoz.

## Kapcsolati csatornák

| Csatorna | Prioritás | Megjegyzés |
| -------- | --------- | ---------- |
| **Telefon** | Magas | Egy kattintás mobilon (`tel:+36...`) |
| **E-mail** | Magas | Űrlap vagy `mailto:` link |
| **Űrlap** | Közepes | Strukturált adat, spam védelem |

## Oldal – `/contact`

### Szekciók

1. **Fejléc** – H1: *„Lépj kapcsolatba velünk”*
2. **Elérhetőségek** – telefon, e-mail, átvételi hely / város
3. **Nyitvatartás / válaszidő** – pl. *„Általában 24 órán belül válaszolunk”*
4. **Kapcsolati űrlap**
5. **Térkép** (opcionális) – átvételi pont Google Maps embed
6. **FAQ link** – gyakori kérdések

## Kapcsolati űrlap mezői

| Mező | Kötelező | Megjegyzés |
| ---- | -------- | ---------- |
| Név | Igen | |
| E-mail | Igen | Formátum validáció |
| Telefon | Ajánlott | Magyar formátum hint |
| Modell | Nem | Select – előtölthető URL-ből |
| Bérlet kezdete | Nem | Elérhetőség oldalról |
| Bérlet vége | Nem | Elérhetőség oldalról |
| Üzenet | Igen | Min 10 karakter |
| Adatvédelmi checkbox | Igen | GDPR |

**Nem kérünk:** számlázási adat, bankkártya, regisztráció.

## URL paraméterek (deep link)

| Param | Példa | Hatás |
| ----- | ----- | ----- |
| `model` | `thule-motion-xt-l` | Modell select előválasztva |
| `from` | `2026-08-10` | Kezdő dátum |
| `to` | `2026-08-17` | Befejező dátum |
| `source` | `availability` | Analytics / üzenet prefix |

## Űrlap beküldés folyamat

```mermaid
sequenceDiagram
    participant U as Látogató
    participant W as Weboldal
    participant S as Email szolgáltatás
    participant O as Tulajdonos

    U->>W: Kitölti és elküldi az űrlapot
    W->>W: Validáció + spam ellenőrzés
    W->>S: Email küldés (tulaj + auto-reply)
    S->>O: Értesítés új érdeklődésről
    S->>U: Automatikus visszaigazolás
    W->>U: Köszönő oldal / inline siker
```

## Email tartalom (tulajdonosnak)

**Tárgy:** `[Új érdeklődés] Tetőbox bérlés – [Név]`

**Törzs:**

- Név, e-mail, telefon
- Kiválasztott modell
- Kért időszak
- Üzenet
- Forrás oldal / időbélyeg

## Automatikus válasz (látogatónak)

Rövid, barátságos megerősítés:

> Köszönjük az üzeneted! Hamarosan jelentkezünk a megadott elérhetőségeken. Sürgős esetben hívj: [telefon].

## Spam és biztonság

- **Honeypot** mező (rejtett)
- **Rate limiting** (IP alapú, backend)
- reCAPTCHA v3 vagy Turnstile (ha spam probléma)
- Szerver oldali validáció (soha csak frontend)

## Technikai opciók (fejlesztéskor)

| Megoldás | Előny | Hátrány |
| -------- | ----- | ------- |
| Formspree / Getform | Gyors, nincs backend | Korlátok, kevesebb kontroll |
| Resend / SendGrid + API route | Profi, skálázható | Beállítás szükséges |
| `mailto:` link | Zero setup | Rossz UX, nincs tracking |

**Ajánlás MVP:** API route + email szolgáltatás (Resend) vagy Formspree kezdésnek.

## Telefon CTA elhelyezés

Minden oldalon elérhető:

- Header: telefon ikon (mobil)
- Sticky alsó sáv (mobil, opcionális)
- Footer
- Modell oldal + elérhetőség eredmény

## Sikermérés

- Űrlap beküldések száma
- Telefon kattintások (`tel:` click event)
- Konverziós arány: látogató → kapcsolat

## Kapcsolódó dokumentumok

- [06 – Availability](./06-availability.md)
- [08 – Content](./08-content.md)
- [10 – Future roadmap](./10-future-roadmap.md)
