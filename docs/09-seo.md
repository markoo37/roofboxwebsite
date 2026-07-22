# 09 – SEO és teljesítmény

## SEO célok

- Helyi keresés: *„tetőbox bérlés [város]”*, *„roof box bérlés”*
- Modell specifikus long-tail: *„Thule Motion bérlés [régió]”*
- Organikus forgalom növelése a kapcsolatfelvételi konverzióra

## Kulcsszó térkép

| Prioritás | Kulcsszó / intent | Céloldal |
| --------- | ----------------- | -------- |
| P1 | tetőbox bérlés [város] | Főoldal |
| P1 | tetőbox bérlés árak | Árlista |
| P2 | tetőbox bérlés [modell név] | Modell oldal |
| P2 | tetőbox méret választás | FAQ / Modellek |
| P3 | roof box rental [város] | Főoldal (ha angol keresés is releváns) |

## Oldalankénti meta sablonok

### Főoldal

```
Title: [Vállalkozás] – Tetőbox bérlés [Város] | Gyors és megbízható
Description: Bérelj prémium tetőboxot [Város] környékén. Átlátható árak, elérhetőség ellenőrzés, egyszerű kapcsolatfelvétel. [X] modell elérhető.
```

### Modellek lista

```
Title: Bérelhető tetőboxok – [Vállalkozás]
Description: Ismerd meg bérelhető tetőbox modelljeinket. Űrtartalom, méretek, árak egy helyen. Találd meg a megfelelő boxot az utazásodhoz.
```

### Modell oldal

```
Title: [Modell neve] bérlés – [Űrtartalom] | [Vállalkozás]
Description: [Modell] bérlés [Város] környékén. [Űrtartalom], [szélesség] cm max. szélesség. Napi ár: [X] Ft. Ellenőrizd az elérhetőséget!
```

### Árlista

```
Title: Tetőbox bérlés árak – [Vállalkozás]
Description: Átlátható tetőbox bérleti díjak napi, hétvégi és heti csomagokban. Kaució és feltételek részletesen.
```

## Technikai SEO

### Kötelező

- [ ] Egyedi `<title>` és meta description minden oldalon
- [ ] Canonical URL-ek
- [ ] `robots.txt` + `sitemap.xml` (automatikus generálás)
- [ ] Semantic HTML (`header`, `main`, `nav`, `footer`, heading hierarchia)
- [ ] Open Graph + Twitter Card meta tag-ek
- [ ] Favicon + apple-touch-icon
- [ ] 404 oldal hasznos linkekkel
- [ ] HTTPS (hosting szinten)

### Structured Data (JSON-LD)

**LocalBusiness** (főoldal):

```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "[Vállalkozás neve]",
  "description": "[Rövid leírás]",
  "telephone": "+36...",
  "email": "info@...",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "[Város]",
    "addressCountry": "HU"
  },
  "areaServed": "[Régió]",
  "priceRange": "$$"
}
```

**Product** (modell oldal – bérlés, nem eladás):

```json
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "[Modell neve]",
  "description": "[Leírás]",
  "image": ["https://..."],
  "offers": {
    "@type": "Offer",
    "price": "4500",
    "priceCurrency": "HUF",
    "availability": "https://schema.org/InStock",
    "priceSpecification": {
      "@type": "UnitPriceSpecification",
      "price": "4500",
      "priceCurrency": "HUF",
      "unitText": "DAY"
    }
  }
}
```

**FAQPage** (FAQ szekció / oldal)

**BreadcrumbList** (modell oldalak)

## Teljesítmény célok (Core Web Vitals)

| Metrika | Cél |
| ------- | --- |
| LCP | < 2.5 s |
| INP | < 200 ms |
| CLS | < 0.1 |
| Lighthouse Performance | ≥ 90 |
| Lighthouse SEO | ≥ 95 |
| Lighthouse Accessibility | ≥ 90 |

## Teljesítmény optimalizálás

### Képek

- WebP / AVIF, `srcset` + `sizes`
- Lazy loading below the fold
- Explicit width/height (CLS elkerülés)
- CDN (Vercel / Cloudflare)

### JavaScript és CSS

- Minimal JS (statikus oldal preferált: Astro / Next static)
- Critical CSS inline vagy font preload
- Tree shaking, code splitting

### Fontok

- Max 2 weight betöltése
- `font-display: swap`
- Self-host vagy Google Fonts preconnect

### Hosting

- Edge CDN
- HTTP/2 vagy HTTP/3
- Gzip / Brotli tömörítés
- Cache headers statikus assetekre

## Analytics (ajánlott, de adatvédelmi compliance-szel)

- **Plausible** vagy **Google Analytics 4** + cookie banner
- Események: űrlap submit, tel kattintás, elérhetőség check
- Search Console regisztráció indítás után

## Ellenőrző lista go-live előtt

- [ ] Sitemap beküldve Google Search Console-ba
- [ ] Meta tag-ek ellenőrizve (social share preview)
- [ ] Mobilbarát teszt (Google)
- [ ] Rich Results Test (structured data)
- [ ] PageSpeed Insights mobil + desktop
- [ ] Broken link ellenőrzés
- [ ] robots.txt nem blokkol fontos oldalakat

## Kapcsolódó dokumentumok

- [02 – Site map](./02-site-map.md)
- [04 – Homepage](./04-homepage.md)
- [05 – Model pages](./05-model-pages.md)
