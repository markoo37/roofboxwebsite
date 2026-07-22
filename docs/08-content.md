# 08 – Tartalom (Content)

## Tartalomgyűjtés checklist

A fejlesztés / design előtt össze kell gyűjteni az alábbi anyagokat a tulajdonostól.

### Kötelező

- [ ] Vállalkozás hivatalos neve
- [ ] Rövid bemutatkozó szöveg (2–3 mondat)
- [ ] Telefonszám
- [ ] E-mail cím
- [ ] Átvétel / átadás helye (város, pontos cím ha publikus)
- [ ] Tetőbox modellek listája műszaki adatokkal
- [ ] Árak (napi, hétvégi, heti, kaució)
- [ ] Min. 3–5 fotó / modell
- [ ] Galéria fotók (autó + box, részletek)
- [ ] Bérleti feltételek (kaució, késedelem, sérülés)
- [ ] Adatvédelmi tájékoztató szöveg

### Ajánlott

- [ ] FAQ válaszok (lásd alább)
- [ ] Google Maps koordináta
- [ ] Nyitvatartás / elérhetőségi idő
- [ ] Vélemények / testimonial (ha van)
- [ ] Logo (SVG vagy PNG, átlátszó háttér)

---

## Szövegek vázlat – Főoldal

### Hero főcím (választható variánsok)

1. *„Prémium tetőbox bérlés – indulj útnak több hellyel”*
2. *„Megbízható tetőbox bérlés [Város] környékén”*
3. *„Tetőbox bérlés egyszerűen – jó állapot, fair árak”*

### Hero alcím

*„Válassz a kínálatunkból, ellenőrizd az elérhetőséget, és egyeztess velünk pár perc alatt. Nincs bonyolult foglalás – csak gyors, személyes ügyintézés.”*

### Trust bar

- Karbantartott, tiszta tetőboxok
- Rugalmas bérleti időszakok
- Egyszerű átvétel és visszaadás
- Személyes tanácsadás méretválasztáshoz

---

## Szövegek vázlat – Árlista

| Csomag | Leírás | Példa ár |
| ------ | ------ | -------- |
| Napi bérlés | 1–6 nap | X Ft / nap |
| Hétvége | Péntek 17:00 – vasárnap 20:00 | X Ft |
| Heti csomag | 7 nap | X Ft |
| Kaució | Visszajár épségben visszaadáskor | X Ft |

**Megjegyzés blokk:**

> Az árak tájékoztató jellegűek. A pontos összeget az időszak és a modell alapján egyeztetjük. Nincs rejtett költség.

---

## FAQ – javasolt kérdések

1. **Milyen dokumentum kell a bérléshez?**
   - Személyi igazolvány, lakcímkártya, [egyéb – tulajdonos kitölti]

2. **Mennyi a kaució és mikor kapom vissza?**
   - [Összeg], visszaadás után X napon belül

3. **Mi van, ha megsérül a tetőbox?**
   - [Sérülési policy]

4. **Fér fel az autóm tetőjére?**
   - Általános útmutató + kapcsolat méretezéshez

5. **Hogyan történik az átvétel és visszaadás?**
   - Hely, idő, folyamat

6. **Lehet meghosszabbítani a bérlést?**
   - Igen, egyeztetés alapján, ha szabad

7. **Milyen fizetési módok vannak?**
   - Készpénz / utalás – [tulajdonos kitölti]

8. **Van minimum bérlési idő?**
   - [pl. 1 nap / hétvége minimum]

---

## Modell leírás sablon

```markdown
## [Modell neve]

**Kinek ajánljuk:** [családok / síelők / stb.]

**Fő előnyök:**
- [űrtartalom]
- [nyitás típusa]
- [zár / aerodinamika]

**Műszaki adatok:** lásd spec táblázat

**Ár:** X Ft / nap | [További csomagok]
```

---

## Jogi / compliance szövegek

| Dokumentum | Tartalom |
| ---------- | -------- |
| Adatvédelem | GDPR, adatkezelő, cél, megőrzés, jogok |
| Bérleti feltételek | Felek, időtartam, kaució, felelősség, vis major |
| Cookie tájékoztató | Ha analytics van |

*Jogi szövegeket érdemes sablonból / ügyvédtől ellenőriztetni.*

---

## Képi anyag specifikáció

| Típus | Min. felbontás | Formátum | Darab |
| ----- | -------------- | -------- | ----- |
| Hero | 1920×1080 | WebP | 1–2 |
| Modell főkép | 1200×800 | WebP | 1 / modell |
| Modell galéria | 1200×800 | WebP | 3–5 / modell |
| Galéria oldal | 1200×800 | WebP | 10–20 |
| OG image | 1200×630 | PNG/WebP | 1 + modellenként |

**Fotózási tippek:**

- Természetes fény, tiszta autó és box
- Különböző szögek: oldal, hátul (nyitás), rögzítés közelről
- Kontextus: csomagok betéve (opcionális)

---

## Lokalizáció

- **Első verzió:** magyar (hu)
- Nyelv kód: `hu-HU`
- Dátum formátum: `YYYY. MM. DD.` vagy `2026. augusztus 10.`
- Pénznem: `Ft` (pl. `4 500 Ft / nap`)

---

## Tartalom felelősség

| Szerep | Feladat |
| ------ | ------- |
| Tulajdonos | Nyers adatok, fotók, árak, policy |
| Fejlesztő / design | Struktúra, UI szövegek, placeholder |
| (Opcionális) Copywriter | Hero, FAQ finomítás |

## Kapcsolódó dokumentumok

- [04 – Homepage](./04-homepage.md)
- [05 – Model pages](./05-model-pages.md)
- [07 – Contact flow](./07-contact-flow.md)
