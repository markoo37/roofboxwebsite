# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** families, holidaymakers and weekend travellers in and around Szeged who need extra luggage space for a trip, for a short period. They want a clean, well-kept roof box that fits their car, and they want to know quickly what it costs and how to get it.
- **Secondary:** skiers, cyclists and other sports travellers who need more capacity or specific mounting.
- **Occasional:** one-off renters passing through, who need fast orientation and an easy way to make contact.

Most visitors arrive on a phone while planning a trip. The job is "pick the right box for my car and dates, see the price, and get in touch".

## Product Purpose

A website for a small, local roof-box rental business in Szeged. It replaces word of mouth and Facebook posts as the central, trustworthy source of information. It explains what can be rented, for how much and how, and sends qualified enquiries to the owner by phone or email.

Success means:
- a professional first impression that builds trust in an unknown provider;
- fewer repeat questions about price, size and car compatibility;
- a visitor finds a suitable model and its price within three clicks;
- the way to make contact is reachable from every page.

## Positioning

Personal, hands-on rental from a local owner, not a shop counter:
- **Fitting help at pickup:** the owner mounts the box together with the customer, sets the fixings and shows how the lock works, so they leave safely.
- **Flexible periods:** daily, weekly or monthly prices; extending is a phone call or message away.
- **Personal, local service:** a small Szeged business, with Saturday pickup and quick personal answers about which box fits which car.
- **Premium, well-kept boxes:** branded boxes (Thule, Hapro and others) kept clean and in good condition.

## Operating Context

- Booking is manual: the owner takes enquiries by phone and email and records bookings by hand (calendar or spreadsheet). The website informs and routes; it does not take bookings.
- Pickup and return are at an address in Szeged, sent at booking time, by appointment, including Saturday mornings.
- A deposit is taken at the start of the rental and returned when the box comes back undamaged. The amount depends on the model and is agreed in advance.
- Site language is Hungarian.

## Capabilities and Constraints

- **Version 1 scope:**
  - landing page;
  - list of rentable boxes, with a detail view per model;
  - prices (daily, weekly, monthly);
  - technical specs;
  - FAQ;
  - phone and email contact;
  - mobile-first responsive layout;
  - basic SEO.
- **Planned (see `docs/`):**
  - per-model pages;
  - a gallery of real photos;
  - a date-based availability check, which is informational only, never a booking;
  - a contact form with prefilled model and dates.
- **Out of scope for v1:**
  - online booking or payment;
  - user accounts;
  - a shop or cart, automatic invoicing, online contracts;
  - real-time calendar sync.
- **Architecture:** must stay extensible for a later admin, booking and payment system.
- **Stack:** Next.js (App Router), React 19, Tailwind CSS v4, TypeScript. Product data lives in `src/data/products.ts`.
- **Performance target:** Lighthouse Performance and SEO ≥ 90, on mobile as well.
- **Availability wording:** results shown to visitors must say they are indicative; booking becomes final only after personal confirmation.

## Brand Commitments

- **Name:** "Napfény tetőbox" (confirmed). "Napfény" refers to Szeged, "the city of sunshine". The earlier "KARGO" name is retired.
- **Voice:** Hungarian, informal second person ("te"), friendly, practical and reassuring.

## Evidence on Hand

Everything currently on the site is **placeholder content** and must not be presented as fact or expanded into new claims:
- contact details (phone `+36 30 123 4567`, email `info@tetobox.hu`);
- the three models (Thule Motion XL, Hapro Traxer 8.6, Northline Tirol 420), with their specs and prices;
- the testimonials (Gábor, Eszter, Tamás);
- the product photo, the same `public/images/thule_base.png` reused for every model.

Hero photography (`public/images/hero-bridge.jpg`, `public/images/hero-3@2x.jpg`, `public/images/cinematic_hero_pic.png`) is lifestyle imagery, not proof of the actual fleet.

Do not invent:
- customers, reviews or ratings;
- fleet size or booking numbers;
- response-time guarantees;
- prices or discounts beyond `src/data/products.ts`.

## Product Principles

1. **Answer before asking.** Price, size, compatibility and how pickup works should be answerable on the page, so a phone call is for booking, not for basic facts.
2. **One clear path to a person.** Phone (one tap on mobile) and email are always within reach. The site leads to a conversation with the owner, not to a checkout.
3. **Trust through clarity, not claims.** Build confidence with transparent terms, real specs and real photos when available, never with fabricated proof.
4. **Personal over transactional.** The hands-on fitting help and local service are the product's edge; keep them visible.
5. **Honest about availability.** Any availability signal is indicative until confirmed personally.
