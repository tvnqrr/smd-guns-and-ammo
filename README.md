# SMD GUNS & AMMO

Marketing site for **SMD GUNS & AMMO**, a licensed firearms retailer in Goodyear, Arizona
serving the West Valley and Greater Phoenix.

- **Address** — 3673 S Bullard Ave #122, Goodyear, AZ 85338
- **Phone** — (623) 398-9058
- **Hours** — Mon–Fri 10:00 AM – 6:00 PM · Sat 10:00 AM – 3:00 PM · Sun closed
- **Instagram** — [@smd_gunsnammo](https://www.instagram.com/smd_gunsnammo/)

## Stack

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · Lenis

## Running locally

```bash
npm install
npm run dev
```

```bash
npx tsc --noEmit && npm run build
```

## Notes for whoever picks this up

- **No cart, no checkout.** Every call to action ends in an in-store visit, a phone
  call, or an inquiry brief the visitor carries in themselves. Regulated items are
  never transacted online. Keep it that way.
- **The FFL Transfer & Special Order Desk** (`src/components/TransferDesk.tsx`)
  generates its brief entirely in the browser. Nothing is submitted or transmitted,
  and the copy says so explicitly. If a real intake endpoint is ever wired up, that
  wording has to change with it.
- **Store status** is computed live from the hours in `src/lib/hours.ts` against
  `America/Phoenix`, which does not observe DST.
- **Business facts** all live in `src/lib/business.ts`. There are no invented prices,
  testimonials, customer names or licence numbers anywhere in the site.
- **The logo is the store's own**, taken from their Instagram profile
  (@smd_gunsnammo) and committed at `public/brand/smd-logo.jpg`. It is only
  available at 150x150, so it is always masked to a circle (`LogoMark.tsx`) and
  never scaled past ~104px. If the store sends a higher-resolution or transparent
  version, drop it in at the same path — nothing else needs to change. The same
  file serves as the favicon (`src/app/icon.jpg`).
- **Photography is licensed stock imagery** (Unsplash), standing in until the store
  supplies its own showroom photos. Swap the `img()` URLs in `src/lib/business.ts`
  and the `*_IMAGE` exports below them; the "Stock photography" badges in
  `Credibility.tsx` and `Storefront.tsx` should come out at the same time.
  `public/brand/og-backdrop.jpg` is the link-preview backdrop and is committed
  locally so the card never depends on a third-party CDN.

## Link preview

`src/app/opengraph-image.tsx` renders the 1200×630 card at `/opengraph-image`;
`/twitter-image` serves the same artwork. Metadata lives in `src/app/layout.tsx`.
