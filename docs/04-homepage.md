# 04 – Homepage (Landing page)

## Cél

A főoldal **30 másodperc alatt** válaszoljon a látogató három fő kérdésére:

1. Mit kínálsz?
2. Mennyibe kerül?
3. Hogyan bérelhetek?

## Szekciók (felülről lefelé)

### 1. Header / Navigation

- Logo + vállalkozás neve
- Főmenü (lásd [02-site-map](./02-site-map.md))
- Kiemelt **„Kapcsolat”** gomb
- Mobil: hamburger + sticky telefon ikon

### 2. Hero

**Tartalom:**

- Főcím (H1): pl. *„Prémium tetőbox bérlés – gyorsan, egyszerűen”*
- Alcím: 1–2 mondat a szolgáltatásról (helyi, megbízható, jó állapot)
- Primary CTA: **„Modellek megtekintése”** → `/models`
- Secondary CTA: **„Elérhetőség ellenőrzése”** → `/availability`
- Háttér: nagy minőségű hero kép (autó + tetőbox, utazás)

**Megjegyzés:** Hero ne legyen túlzsúfolt; max. 2 CTA.

### 3. Bizalom sáv (Trust bar)

3–4 rövid elem ikonnal:

- ✓ Jó állapotú, karbantartott boxok
- ✓ Rugalmas bérleti időszak
- ✓ Egyszerű átvétel / átadás
- ✓ Személyes támogatás

### 4. Kiemelt modellek

- 2–3 legnépszerűbb modell kártya
- „Összes modell” link → `/models`
- Minden kártyán: kép, név, űrtartalom, napi ár, CTA

### 5. Hogyan működik? (3 lépés)

| Lépés | Cím | Leírás |
| ----- | --- | ------ |
| 1 | Válassz modellt | Böngészd a kínálatot, hasonlítsd össze a méreteket |
| 2 | Ellenőrizd az elérhetőséget | Add meg a bérleti időszakot |
| 3 | Vedd fel a kapcsolatot | Egyeztessünk telefonon vagy e-mailben |

CTA: **„Kezdjük el”** → `/models` vagy `/availability`

### 6. Árak előnézet

- Rövid táblázat vagy kártyák: napi / hétvégi / heti árak
- „Teljes árlista” link → `/pricing`
- Kiemelés: nincs rejtett költség (ha igaz)

### 7. Galéria előnézet

- 4–6 kép grid / carousel
- „További fotók” → `/gallery`

### 8. Gyakori kérdések (rövid)

- 3–4 legfontosabb FAQ accordion
- „Összes kérdés” → `/faq`

### 9. Záró CTA szekció

- Erős vizuális blokk (primary háttér)
- Szöveg: pl. *„Kész vagy az utazásra? Nézd meg, mi érhető el.”*
- Gombok: Elérhetőség + Hívás (`tel:`)

### 10. Footer

- Lásd site map dokumentum

## Tartalmi prioritás (mobil)

Mobilon a szekciók sorrendje megegyezik; figyelj:

- Hero CTA-k egymás alatt, full width
- Trust bar: 2×2 grid vagy horizontal scroll
- Kártyák: 1 oszlop

## SEO (főoldal)

- **Title:** `[Vállalkozás neve] – Tetőbox bérlés | [Város/régió]`
- **Meta description:** 150–160 karakter, kulcsszó + CTA
- **H1:** egy darab, a hero főcím
- Structured data: `LocalBusiness` + `OfferCatalog` (modellek)

## Mérhetőség (később)

- Hero CTA kattintás
- Telefon kattintás
- Scroll depth (25 / 50 / 75 / 100%)

## Kapcsolódó dokumentumok

- [03 – Design system](./03-design-system.md)
- [05 – Model pages](./05-model-pages.md)
- [08 – Content](./08-content.md)
- [09 – SEO](./09-seo.md)
