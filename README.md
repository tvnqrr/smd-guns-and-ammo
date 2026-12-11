# SMD GUNS & AMMO

Multi-page flagship site for **SMD GUNS & AMMO**, a licensed firearms retailer in Goodyear,
Arizona serving the West Valley. Live at **https://smd-guns-and-ammo.vercel.app**.

- **Address** — 3673 S Bullard Ave #122, Goodyear, AZ 85338
- **Phone** — (623) 398-9058
- **Hours** — Mon–Fri 10:00 AM – 6:00 PM · Sat 10:00 AM – 3:00 PM · Sun closed (Arizona time, no DST)
- **Rating** — 5.0 ★ from 33 Google reviews (verified on the Google Business Profile)
- **Instagram** — [@smd_gunsnammo](https://www.instagram.com/smd_gunsnammo/)

## Stack

Next.js 16 (App Router, all routes static) · TypeScript · Tailwind CSS v4 · Framer Motion · Lenis ·
lucide-react. Fonts via `next/font/google`: Barlow Condensed (display), Plus Jakarta Sans (subheads),
Inter (body), JetBrains Mono (specs, hours, telemetry).

```bash
npm install
npm run dev
npx tsc --noEmit && npm run build
npx eslint src --max-warnings=0
```

## Routes

| Route | What's on it |
|---|---|
| `/` | Desert-tactical hero with counter spotlight, live counter status bar, the collab video stage, flagship brand strip, the bottom-up showroom pop-in, how buying works |
| `/inventory` | Searchable / filterable sample catalog (category, caliber, maker), detail modal, partner links, Owner Affiliate Manager |
| `/brands` | Filter + A–Z jump index, five flagship editorial cards, full carried & special-order roster |
| `/services` | The five departments in detail, the 4-step counter & FFL brief builder, Arizona pickup checklist |
| `/visit` | Address with copy / call / directions, map embed, weekly schedule with today highlighted, service area |
| `/credits` | Photo and video credits (store posts + licensed catalog photos) |

Shared header (crest, route links with a sliding active indicator, live Phoenix open/closed badge,
phone, Owner Affiliate Links) and footer live in `src/components/layout/`.

## Where things live

- **Business facts** — `src/lib/business.ts`. No invented prices, testimonials, customer names or
  licence numbers anywhere. The only rating shown is the verified Google one.
- **Hours / live status** — `src/lib/hours.ts` + `src/lib/useStoreStatus.ts` (America/Phoenix).
- **Catalog and brands** — `src/data/showroom.ts`.
- **Collab video** — `src/data/collab.ts`.
- **Design tokens** — `src/app/globals.css` (component classes sit in `@layer components` so
  Tailwind utilities like `hidden md:inline-flex` can override them — keep it that way).

## What the owner still has to supply

1. **Real inventory.** `src/data/showroom.ts` is a *sample showroom & special-order catalog*: real
   product names and calibers, but not live stock. Every item reads "Call for price", and the site
   says availability is confirmed by phone. Replace the `INVENTORY` array with his stock.
2. **Affiliate links.** Every item's `affiliateUrl` is `null`, so visitors see "Partner link
   pending". Put real URLs in `showroom.ts` to publish them. The **Owner Affiliate Manager**
   (header button, or on `/inventory`) lets the owner paste links and preview them, **but it saves
   to that browser only** — it doesn't sync between devices and visitors never see it. Export JSON
   from the manager and copy each `affiliateUrl` into `showroom.ts`. Click counts in the manager are
   local too; the affiliate network's dashboard is the real record. Links open in a new tab with
   `rel="sponsored noopener noreferrer"`, and the site carries an affiliate disclosure. Still no
   cart and no checkout.
3. **The collab video.** The home page shows an interactive demo reel badged
   "DEMO PLACEHOLDER — READY FOR COLLAB VIDEO", running over royalty-free Pexels range footage
   (`public/media/hero-placeholder.mp4`). Swap it with one line in `src/data/collab.ts`:
   `source: { kind: "mp4", src: "/media/collab.mp4" }`, or `{ kind: "youtube", id: "…" }`, or
   `{ kind: "vimeo", id: "…" }`.
4. **Photos & video are real.** Store photos and the three range clips come from the store's own
   Instagram posts (`public/media/store/`, links in `src/data/media.ts`). Catalog photos of specific
   models are licensed from Wikimedia Commons / Openverse (`public/media/catalog/`) and credited on
   `/credits`. Swap any catalog photo for a counter shot of the actual item when the store has one.
   A serial number visible in the Beretta photo was blurred.

## Compliance notes — keep these true

- **No cart, no checkout for regulated items.** Every call to action ends in a visit, a call, a
  counter brief, or an outbound partner link.
- **The counter brief is generated in the browser** and says so ("has not been sent anywhere"). If a
  real intake endpoint is ever wired up, that wording must change with it.
- **Brands are names only** — no manufacturer logos, no dealer-status or partnership claims, and the
  list is labelled as not exhaustive.

## Motion

Scroll choreography (all in `src/components/home/*` and `src/components/motion/Scroll.tsx`): the hero's
store footage grows from a card to full screen, a statement lights up word by word, a pinned rail turns
vertical scroll into a horizontal walk past the store's walls, the collab stage scales up out of a frame,
the how-it-works cards stack, the services page swaps a sticky photo per department, and photos parallax
or open from an inset window across the inner pages.

Lenis (`lerp: 0.08`) + Framer Motion. Route transitions come from `src/app/template.tsx`. Every reveal
uses `viewport={{ once: true, amount: "some" }}` and everything checks `useReducedMotion()`.
Scroll-linked `useTransform` **array** input ranges must stay inside `[0, 1]` and never decrease, or
Framer's accelerated path throws at mount — the brand strip uses the function form for this reason.
The reticle cursor and magnetic buttons (`src/components/Atmosphere.tsx`) only run on fine pointers.

## Link preview & icons

`src/lib/ogCard.tsx` renders the 1200×630 card for `/opengraph-image` and `/twitter-image` with the
committed Barlow Condensed fonts in `assets/fonts/` (SIL OFL). `src/app/icon.tsx` and
`apple-icon.tsx` use the store's own logo (`public/brand/smd-logo.jpg`, from their Instagram,
150×150 only). Inner routes set their preview image explicitly in `src/lib/site.ts`, because a
route's own `openGraph` block replaces the inherited one.
