# 02 – Site map

## Oldalstruktúra

```
/                           → Főoldal (Landing)
/models                     → Összes bérelhető tetőbox
/models/[slug]              → Egyedi modell részletező
/pricing                    → Árlista és bérleti feltételek
/gallery                    → Fotógaléria
/availability               → Elérhetőség ellenőrzése
/contact                    → Kapcsolatfelvétel
/faq                        → Gyakori kérdések (opcionális, de ajánlott)
/privacy                    → Adatvédelmi tájékoztató (jogi kötelező)
/terms                      → Bérleti feltételek (ajánlott)
```

## Navigáció

### Főmenü (desktop)

| Elem | Útvonal | Megjegyzés |
| ---- | ------- | ---------- |
| Főoldal | `/` | Logo is ide mutat |
| Modellek | `/models` | Dropdown: egyedi modellek (opcionális) |
| Árak | `/pricing` | |
| Galéria | `/gallery` | |
| Elérhetőség | `/availability` | Kiemelt CTA lehet |
| Kapcsolat | `/contact` | Primary CTA gomb |

### Mobil navigáció

- Hamburger menü
- Sticky alsó sáv (opcionális): **Hívás** + **Elérhetőség ellenőrzése**
- Telefonszám kattintható (`tel:` link)

### Lábléc (Footer)

- Rövid bemutatkozás
- Gyors linkek (Modellek, Árak, Kapcsolat)
- Elérhetőségek (telefon, e-mail, cím / átvételi pont)
- Adatvédelem, ÁSZF / Bérleti feltételek
- © Év + vállalkozás neve

## Felhasználói folyamatok

### Folyamat A – „Tudom, mire van szükségem”

```mermaid
flowchart LR
    A[Főoldal] --> B[Modellek listája]
    B --> C[Modell részletező]
    C --> D[Elérhetőség ellenőrzése]
    D --> E[Kapcsolatfelvétel]
```

### Folyamat B – „Csak árat akarok tudni”

```mermaid
flowchart LR
    A[Főoldal] --> B[Árlista]
    B --> C[Kapcsolatfelvétel]
```

### Folyamat C – „Van dátumom, szabad-e?”

```mermaid
flowchart LR
    A[Főoldal / CTA] --> B[Elérhetőség]
    B --> C{Eredmény}
    C -->|Szabad| D[Kapcsolat – foglalás kérése]
    C -->|Foglalt| E[Más dátum / más modell]
    C -->|Bizonytalan| D
```

### Folyamat D – „Még nem biztos, összehasonlítok”

```mermaid
flowchart LR
    A[Főoldal] --> B[Modellek]
    B --> C[2–3 modell megtekintése]
    C --> D[Árlista]
    D --> E[Kapcsolat / Elérhetőség]
```

## Oldalankénti cél

| Oldal | Elsődleges cél | Másodlagos cél |
| ----- | -------------- | -------------- |
| Főoldal | Bizalom, gyors áttekintés | CTA irányítás |
| Modellek | Összehasonlítás, szűrés | Modellre navigálás |
| Modell oldal | Döntéstámogatás, specifikációk | Elérhetőség + kapcsolat |
| Árak | Átláthatóság, rejtett költség elkerülése | FAQ link |
| Galéria | Minőség, állapot bizonyítása | Bizalom |
| Elérhetőség | Gyors válasz dátumra | Átirányítás kapcsolatra |
| Kapcsolat | Konverzió | Adatok összegyűjtése érdeklődéshez |

## Belső linkelési szabályok

- Minden modell kártya → `/models/[slug]`
- Árlista sor → megfelelő modell oldal + visszalink
- Elérhetőség eredmény → Kapcsolat oldal **előtöltött paraméterekkel** (modell, dátum)
- Főoldal hero CTA → `/models` vagy `/availability` (A/B teszt később)
- FAQ válaszok → releváns aloldalakra linkelnek

## URL konvenciók

- Kisbetű, kötőjel: `/models/thule-motion-xt-l`
- Magyar slug vagy angol márkanév – **egy konvenció végig**
- Trailing slash: egységesen **nincs** (`/models` nem `/models/`)
- Canonical URL minden oldalon

## Kapcsolódó dokumentumok

- [04 – Homepage](./04-homepage.md)
- [05 – Model pages](./05-model-pages.md)
- [06 – Availability](./06-availability.md)
- [07 – Contact flow](./07-contact-flow.md)
