# 05 – Model pages (Tetőbox részletező)

## Lista oldal – `/models`

### Cél

Minden bérelhető modell áttekintése, összehasonlítás támogatása.

### Elemek

- Oldalcím (H1): *„Bérelhető tetőboxok”*
- Rövid bevezető (1–2 mondat)
- **Szűrés / rendezés** (MVP-ben egyszerű):
  - Rendezés: ár, űrtartalom, népszerűség
  - Szűrő (opcionális v1): űrtartalom kategória (S / M / L / XL)
- Modell kártyák grid (2–3 oszlop desktop, 1 mobil)
- Összehasonlító táblázat link vagy inline toggle (opcionális v1.1)

### Modell kártya mezői

| Mező | Kötelező |
| ---- | -------- |
| Név | ✓ |
| Fő kép | ✓ |
| Űrtartalom (l) | ✓ |
| Szélesség max. (cm) | ✓ |
| Napi ár | ✓ |
| Rövid leírás (1 sor) | ✓ |
| „Részletek” link | ✓ |

---

## Részletező oldal – `/models/[slug]`

### Cél

A látogató eldönthesse: **ez a modell megfelel-e**, és **elérhető-e** a kívánt időszakban.

### Oldal felépítés

#### 1. Fejléc

- Modell neve (H1)
- Rövid alcím (pl. *„Ideális családi nyaraláshoz – 480 liter”*)

#### 2. Képgaléria

- 1 fő kép + thumbnail-ek
- Minimum 3–5 fotó / modell (szín, méret, rögzítés, autón)

#### 3. Gyors specifikációk (spec grid)

| Paraméter | Példa |
| --------- | ----- |
| Űrtartalom | 480 l |
| Hossz × szélesség × magasság | 230 × 94 × 40 cm |
| Max. terhelés | 75 kg |
| Súly (box) | 18 kg |
| Nyitás | kétoldali / egyoldali |
| Rögzítés típusa | Thule Rapid / stb. |
| Kompatibilitás | Thule / universal tetőcsomagtartó |

#### 4. Árak (modell-specifikus)

- Napi ár
- Hétvége csomag (opcionális)
- Heti ár (opcionális)
- Kaució összege (ha van)
- Link a teljes árlistára

#### 5. Leírás

- 2–3 bekezdés: kinek ajánlott, mire jó, milyen extrák (pl. zár, színezés)

#### 6. „Mi fér el?” (használati példák)

Bullet lista:

- 2–3 utazótáska + hátizsák
- Sílécek / snowboard
- Gyermekbuggy (ha elfér)

#### 7. Elérhetőség widget (beágyazott)

- Dátumtartomány választó
- Modell előre kiválasztva
- Eredmény + CTA → Kapcsolat (lásd [06-availability](./06-availability.md))

#### 8. CTA blokk

- **Elérhetőség ellenőrzése**
- **Kapcsolatfelvétel** (modell slug query paraméterrel)
- **Telefonhívás**

#### 9. Kapcsolódó modellek

- „Ezek is érdekelhetnek” – 2 másik modell kártya

---

## Adatmodell (tartalom / CMS)

Minden modellhez tárolandó mezők fejlesztéshez:

```yaml
slug: thule-motion-xt-l
name: Thule Motion XT L
brand: Thule
tagline: "Családi nyaralásokhoz – extra űrtartalom"
capacity_liters: 480
dimensions: { length: 230, width: 94, height: 40 }
max_load_kg: 75
weight_kg: 18
opening: dual-side
mount_type: "Thule Rapid System"
compatible_racks: ["Thule WingBar", "Egyéb T-track"]
pricing:
  daily: 4500
  weekend: 12000
  weekly: 25000
  deposit: 50000
images:
  - /images/models/thule-motion-xt-l-1.webp
  - /images/models/thule-motion-xt-l-2.webp
description: "..."
use_cases: ["3 nagy bőrönd", "Sífelszerelés 4 főre"]
featured: true
sort_order: 1
```

---

## URL és slug szabályok

- Slug = márka + modell, kisbetű, kötőjel
- Egy modell = egy canonical URL
- Átirányítás modell átnevezésnél (301)

## Kapcsolódó dokumentumok

- [02 – Site map](./02-site-map.md)
- [06 – Availability](./06-availability.md)
- [08 – Content](./08-content.md)
