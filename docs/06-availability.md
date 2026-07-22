# 06 – Elérhetőség ellenőrzése

## Cél

A látogató **gyors orientációt** kapjon arról, hogy egy adott időszakban valószínűleg szabad-e a kívánt tetőbox. Ez **nem foglalás** – a végleges egyeztetés telefonon vagy e-mailben történik.

## Fontos üzenet a felhasználónak

> Az itt megjelenő elérhetőség tájékoztató jellegű. A foglalás a kapcsolatfelvételt követően, személyes egyeztetéssel válik véglegessé.

Ezt a szöveget mindig jelenítsd meg az eredmény közelében.

## Elérési pontok

- Dedikált oldal: `/availability`
- Beágyazott widget modell oldalakon
- Főoldal hero / záró CTA
- (Opcionális) header gyorslink

## Felhasználói folyamat

```mermaid
flowchart TD
    A[Belépés] --> B[Modell kiválasztása]
    B --> C[Kezdő dátum]
    C --> D[Befejező dátum]
    D --> E[Ellenőrzés gomb]
    E --> F{Eredmény}
    F -->|available| G[Zöld: Valószínűleg elérhető]
    F -->|unavailable| H[Piros: Ez időszakban foglalt]
    F -->|partial| I[Sárga: Részben / más modell javasolt]
    F -->|unknown| J[Szürke: Egyeztess velünk]
    G --> K[CTA: Kapcsolatfelvétel]
    H --> L[CTA: Más dátum / más modell]
    I --> K
    J --> K
```

## Űrlap mezők

| Mező | Típus | Kötelező | Validáció |
| ---- | ----- | -------- | --------- |
| Modell | Select / radio | Igen | Érvényes slug |
| Kezdő dátum | Date | Igen | ≥ ma |
| Befejező dátum | Date | Igen | ≥ kezdő dátum |
| (Opcionális) Megjegyzés | Textarea | Nem | Max 500 karakter |

**UX szabályok:**

- Alapértelmezett: ma + 7 nap (vagy üres – döntés design fázisban)
- Mobilon natív date picker
- Hibák inline, magyar nyelven

## Eredmény állapotok

| Állapot | Vizuál | Üzenet (példa) |
| ------- | ------ | -------------- |
| `available` | Zöld ikon | *„Jó hír! A [modell] valószínűleg elérhető [dátum–dátum] között.”* |
| `unavailable` | Piros ikon | *„Sajnos ez időszakban a [modell] foglalt. Próbálj más dátumot vagy modellt.”* |
| `partial` | Sárga ikon | *„Egyes napokon már van foglalás – kérjük, egyeztess velünk.”* |
| `unknown` | Semleges | *„Nem tudjuk automatikusan megállapítani – írj vagy hívj, és  gyorsan visszajelzünk.”* |

## Adatforrás (MVP)

Version 1-ben az elérhetőség **statikus vagy félig statikus**:

### Opció A – JSON fájl (ajánlott MVP-hez)

```json
{
  "bookings": [
    {
      "model_slug": "thule-motion-xt-l",
      "start": "2026-08-01",
      "end": "2026-08-07"
    }
  ]
}
```

- Tulajdonos időnként frissíti (később admin felület)
- Frontend összehasonlítja a kért tartományt

### Opció B – Mindig „érdeklődj”

- Ha nincs megbízható adat, csak `unknown` + erős CTA
- Leggyorsabb launch, de kevesebb érték

**Ajánlás:** Opció A – már most is értéket ad, admin nélkül is karbantartható.

## Logika (pseudocode)

```
function checkAvailability(model, start, end, bookings):
  overlapping = bookings.filter(b =>
    b.model_slug == model &&
    rangesOverlap(b.start, b.end, start, end)
  )
  if overlapping.length == 0:
    return "available"
  if fullyCovered(start, end, overlapping):
    return "unavailable"
  return "partial"
```

## Kapcsolat oldal integráció

Sikeres / bizonytalan eredmény után a **„Kapcsolatfelvétel”** gomb query paraméterekkel:

```
/contact?model=thule-motion-xt-l&from=2026-08-10&to=2026-08-17
```

A kapcsolati űrlap ezeket előtölti (readonly vagy hidden mezők).

## Hibakezelés

- Hálózati hiba → „Ellenőrizd az internetkapcsolatot, vagy hívj minket.”
- Érvénytelen dátum → inline validáció
- Ismeretlen modell → redirect `/models`

## Jövőbeli bővítés

- Google Calendar kétirányú sync
- Valós idejű foglalás
- Több példány ugyanabból a modellből (quantity)
- Admin CRUD foglalásokhoz

Lásd: [10 – Future roadmap](./10-future-roadmap.md)

## Kapcsolódó dokumentumok

- [07 – Contact flow](./07-contact-flow.md)
- [05 – Model pages](./05-model-pages.md)
