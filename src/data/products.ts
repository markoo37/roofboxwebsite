export type Product = {
  id: string;
  name: string;
  brand: string;
  tagline: string;
  image: string;
  capacity: number;
  dimensions: string;
  opening: string;
  maxLoad: number;
  pricing: {
    daily: number;
    weekly: number;
    monthly: number;
  };
  featured?: boolean;
  popular?: boolean;
  specs?: {
    weight: string;
    mounting: string;
    recommended: string;
    includes: string;
  };
};

export const products: Product[] = [
  {
    id: "thule-motion-xl",
    name: "Thule Motion XL",
    brand: "Thule",
    tagline: "A legtöbb családi utazáshoz: sílécek, bőröndök, babakocsi.",
    image: "/images/products/thule-motion-xl.webp",
    capacity: 500,
    dimensions: "230 × 94 × 40 cm",
    opening: "Kétoldali",
    maxLoad: 75,
    pricing: {
      daily: 2500,
      weekly: 14000,
      monthly: 45000,
    },
    featured: true,
    popular: true,
    specs: {
      weight: "18 kg",
      mounting: "Thule Rapid System",
      recommended: "Kombi, SUV, nagyobb családi autók",
      includes: "Tetőbox, kulcsok, rögzítőkészlet, rövid használati útmutató",
    },
  },
  {
    id: "hapro-traxer",
    name: "Hapro Traxer 8.6",
    brand: "Hapro",
    tagline: "Nagy űrtartalom, strapabíró kivitel, hosszabb nyaralásokhoz.",
    image: "/images/products/hapro-traxer-8-6.webp",
    capacity: 530,
    dimensions: "232 × 94 × 42 cm",
    opening: "Kétoldali",
    maxLoad: 75,
    pricing: {
      daily: 2200,
      weekly: 12500,
      monthly: 40000,
    },
    specs: {
      weight: "19 kg",
      mounting: "T-track / univerzális rögzítés",
      recommended: "SUV, nagyobb kombik",
      includes: "Tetőbox, kulcsok, rögzítőkészlet",
    },
  },
  {
    id: "northline-tirol",
    name: "Northline Tirol 420",
    brand: "Northline",
    tagline: "Kompakt méret kisebb autókhoz, városi kirándulásokhoz és hétvégéhez.",
    image: "/images/products/northline-tirol-420.webp",
    capacity: 420,
    dimensions: "210 × 90 × 38 cm",
    opening: "Egyoldali",
    maxLoad: 68,
    pricing: {
      daily: 1800,
      weekly: 10000,
      monthly: 32000,
    },
    specs: {
      weight: "16 kg",
      mounting: "Univerzális tetőcsomagtartóval",
      recommended: "Kisebb kombik, crossoverek",
      includes: "Tetőbox, kulcsok, rögzítőkészlet",
    },
  },
];

export const featuredProduct = products.find((product) => product.featured)!;

export const contact = {
  phone: "+36 30 123 4567",
  phoneHref: "tel:+36301234567",
  email: "info@tetobox.hu",
  emailHref: "mailto:info@tetobox.hu",
  address: "Szeged",
  addressDetail: "Pontos címet foglaláskor küldünk.",
  hours: "H-P: 8:00-18:00 · Szo: 9:00-13:00",
  mapQuery: "Szeged",
};

export const faqItems = [
  {
    question: "Milyen tetőcsomagtartó kell hozzá?",
    answer:
      "A legtöbb gyári és univerzális tetőcsomagtartóval kompatibilisek a boxaink. Ha nem vagy biztos benne, küldd el autód márkáját és évjáratát, 10 percen belül megmondjuk, melyik modell illik.",
  },
  {
    question: "Van kaució?",
    answer:
      "Igen, a bérlés kezdetén kauciót kérünk, amit a box sértetlen visszaadásakor azonnal visszautalunk. Az összeg a modelltől függ, telefonon vagy e-mailben előre egyeztetjük.",
  },
  {
    question: "Segítetek a felszerelésben?",
    answer:
      "Természetesen. Átvételkor végigmutatjuk a rögzítést, és ha kéred, együtt is felszereljük az autóra. A cél, hogy biztonságosan indulj el.",
  },
  {
    question: "Mi van, ha meghosszabbítom a bérlést?",
    answer:
      "Egy telefon vagy üzenet elég. Ha a box szabad, meghosszabbítjuk, nem kell újra kezdeni az egész folyamatot.",
  },
  {
    question: "Lehet hétvégére is?",
    answer:
      "Igen. Szombaton délelőtt is van átvétel és visszaadás, előre egyeztetett időpontban.",
  },
];

export const testimonials = [
  {
    quote:
      "Péntek este hívtam, szombat reggel már mentünk Ausztriába. Segítettek rögzíteni, nem kellett aggódni.",
    name: "Gábor",
    context: "Thule Motion XL · Skoda Octavia kombi",
  },
  {
    quote:
      "Végre nem kellett mindent a csomagtartóba zsúfolni. A heti díj kifejezetten megérte egy 10 napos útra.",
    name: "Eszter",
    context: "Hapro Traxer · Toyota RAV4",
  },
  {
    quote:
      "Kisebb autónk van, a Tirol 420 tökéletesen passzolt. Korrekt árak, gyors válaszok.",
    name: "Tamás",
    context: "Northline Tirol · VW Golf kombi",
  },
];

export function formatPrice(amount: number): string {
  return `${amount.toLocaleString("hu-HU")} Ft`;
}

export function exampleTripPrice(daily: number, days: number): string {
  return formatPrice(daily * days);
}
