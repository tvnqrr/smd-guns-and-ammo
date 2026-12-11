/**
 * SMD GUNS & AMMO — sample showroom & special-order catalog
 * ==========================================================
 * THIS IS THE ONLY PLACE THE CATALOG LIVES, and it is written to be swapped.
 *
 * Every item is shown with a REAL photograph of that exact model: either the
 * store's own Instagram photo (source "store") or a licensed photo from
 * Wikimedia Commons / Openverse (source "licensed", credited on /credits).
 * NOTHING here says an item is in stock today, and there are NO PRICES.
 *
 * `affiliateUrl` ships as `null` until the owner supplies the real link. The
 * Owner Affiliate Manager only saves links in one browser — publish here.
 */

import { CATALOG_PHOTOS, STORE_PHOTOS, type Photo } from "./media";

export type InventoryCategory = "handguns" | "rifles" | "shotguns" | "optics" | "ammunition";

export type ItemPhoto = Photo & {
  source: "store" | "licensed";
  /** "cover" fills the frame; "contain" keeps long guns whole on a blurred stage. */
  fit: "cover" | "contain";
  position?: string;
  /** Link to the store's Instagram post for store photos. */
  post?: string;
  /** Photographer for licensed photos (full credit on /credits). */
  author?: string;
};

export type Spec = { label: string; value: string };

export type InventoryItem = {
  id: string;
  name: string;
  brand: string;
  category: InventoryCategory;
  caliber: string;
  summary: string;
  specs: Spec[];
  details: Spec[];
  platformNotes: string[];
  photo: ItemPhoto;
  affiliateUrl: string | null;
  partnerLabel: string;
  featured?: boolean;
};

const PARTNER = "Partner retailer";

function licensed(key: string, fit: "cover" | "contain" = "cover", position?: string): ItemPhoto {
  const p = CATALOG_PHOTOS[key];
  return { src: p.src, w: p.w, h: p.h, source: "licensed", fit, position, author: p.author };
}

function store(key: string, position?: string): ItemPhoto {
  const p = STORE_PHOTOS[key];
  return { src: p.src, w: p.w, h: p.h, source: "store", fit: "cover", position, post: p.post };
}

export const INVENTORY: InventoryItem[] = [
  /* ---------------- Handguns ---------------- */
  {
    id: "glock-43x-mos",
    name: "Glock 43X MOS",
    brand: "Glock",
    category: "handguns",
    caliber: "9mm",
    summary:
      "Slimline 9mm with a full-length grip and an optic-ready MOS slide. The store posted these back on the counter — call to check today's count.",
    specs: [
      { label: "Action", value: "Striker-fired" },
      { label: "Capacity", value: "10+1 standard" },
      { label: "Barrel", value: "3.41 in" },
    ],
    details: [
      { label: "Caliber", value: "9×19mm Parabellum" },
      { label: "Optic mount", value: "MOS cut for micro red dots" },
      { label: "Profile", value: "Slimline carry frame" },
      { label: "Photo", value: "The store's own counter shot" },
    ],
    platformNotes: [
      "Roughly single-stack width with a full-length grip.",
      "MOS slide takes a micro red dot without gunsmithing.",
      "Posted by the store as back in stock — availability changes, so call first.",
    ],
    photo: store("glock-43x-mos", "50% 55%"),
    affiliateUrl: null,
    partnerLabel: PARTNER,
    featured: true,
  },
  {
    id: "glock-19-gen4",
    name: "Glock 19 Gen4",
    brand: "Glock",
    category: "handguns",
    caliber: "9mm",
    summary:
      "The compact Glock most people end up comparing everything else against — the Gen4 with interchangeable backstraps and the dual recoil spring.",
    specs: [
      { label: "Action", value: "Striker-fired" },
      { label: "Capacity", value: "15+1 standard" },
      { label: "Barrel", value: "4.02 in" },
    ],
    details: [
      { label: "Caliber", value: "9×19mm Parabellum" },
      { label: "Grip", value: "Interchangeable backstraps" },
      { label: "Recoil system", value: "Dual recoil spring assembly" },
      { label: "Optic mount", value: "Not cut — MOS versions exist" },
    ],
    platformNotes: [
      "The size most people should handle first.",
      "Gen4 frame texture and backstraps let you tune the grip.",
      "Compare it against the 43X and P365 XL at the counter.",
    ],
    photo: licensed("glock-19-gen4"),
    affiliateUrl: null,
    partnerLabel: PARTNER,
  },
  {
    id: "sig-p365-xl",
    name: "SIG SAUER P365 XL",
    brand: "SIG Sauer",
    category: "handguns",
    caliber: "9mm",
    summary:
      "The micro-compact that started high-capacity carry, in the longer XL slide with an optic-ready cut.",
    specs: [
      { label: "Action", value: "Striker-fired" },
      { label: "Capacity", value: "12+1 standard" },
      { label: "Barrel", value: "3.7 in" },
    ],
    details: [
      { label: "Caliber", value: "9×19mm Parabellum" },
      { label: "Optic mount", value: "Optic-ready slide, RMSc footprint" },
      { label: "Trigger", value: "Flat-blade" },
      { label: "Use", value: "Concealed carry" },
    ],
    platformNotes: [
      "Longer XL slide and grip than the original P365.",
      "Slide is cut for micro red dots.",
      "One of the most-handled pistols at any carry counter.",
    ],
    photo: licensed("sig-p365-xl"),
    affiliateUrl: null,
    partnerLabel: PARTNER,
    featured: true,
  },
  {
    id: "sig-p320-xcarry",
    name: "SIG SAUER P320 X-Carry",
    brand: "SIG Sauer",
    category: "handguns",
    caliber: "9mm",
    summary:
      "Built around a serialized fire-control unit, so grip module and slide can change around it as your needs change.",
    specs: [
      { label: "Action", value: "Striker-fired" },
      { label: "Capacity", value: "17+1 standard" },
      { label: "Barrel", value: "3.9 in" },
    ],
    details: [
      { label: "Caliber", value: "9×19mm Parabellum" },
      { label: "Optic mount", value: "Optic-ready X-Series slide" },
      { label: "System", value: "Serialized fire-control unit" },
      { label: "Lineage", value: "U.S. Army M17 / M18 family" },
    ],
    platformNotes: [
      "Grips and slides swap around the fire-control unit.",
      "Full-size grip on a carry-length slide.",
      "Pictured in coyote finish.",
    ],
    photo: licensed("sig-p320-xcarry"),
    affiliateUrl: null,
    partnerLabel: PARTNER,
  },
  {
    id: "sw-mp-shield",
    name: "Smith & Wesson M&P9 Shield",
    brand: "Smith & Wesson",
    category: "handguns",
    caliber: "9mm",
    summary: "The thin single-stack carry pistol that put the M&P line in a lot of waistbands.",
    specs: [
      { label: "Action", value: "Striker-fired" },
      { label: "Capacity", value: "7+1 / 8+1" },
      { label: "Barrel", value: "3.1 in" },
    ],
    details: [
      { label: "Caliber", value: "9×19mm Parabellum" },
      { label: "Profile", value: "Single-stack, thin" },
      { label: "Magazines", value: "Flush and extended" },
      { label: "Successors", value: "Shield Plus, Shield M2.0" },
    ],
    platformNotes: [
      "Thin enough for appendix or strong-side carry.",
      "Ask about the Shield Plus if you want more capacity in the same size.",
      "Pictured with the extended magazine.",
    ],
    photo: licensed("sw-mp-shield"),
    affiliateUrl: null,
    partnerLabel: PARTNER,
  },
  {
    id: "springfield-hellcat",
    name: "Springfield Armory Hellcat",
    brand: "Springfield Armory",
    category: "handguns",
    caliber: "9mm",
    summary: "Micro-compact 9mm with a big capacity for its size. Pictured in the desert FDE finish.",
    specs: [
      { label: "Action", value: "Striker-fired" },
      { label: "Capacity", value: "11+1 / 13+1" },
      { label: "Barrel", value: "3.0 in" },
    ],
    details: [
      { label: "Caliber", value: "9×19mm Parabellum" },
      { label: "Optic mount", value: "OSP models are cut for red dots" },
      { label: "Grip", value: "Adaptive grip texture" },
      { label: "Use", value: "Deep concealment" },
    ],
    platformNotes: [
      "Flush and extended magazines.",
      "OSP slides take a micro red dot.",
      "Compare with the P365 XL — similar job, different feel.",
    ],
    photo: licensed("springfield-hellcat"),
    affiliateUrl: null,
    partnerLabel: PARTNER,
  },
  {
    id: "cz-shadow-2",
    name: "CZ Shadow 2",
    brand: "CZ",
    category: "handguns",
    caliber: "9mm",
    summary: "Heavy all-steel competition pistol. Not a carry gun — match shooters ask for it by name.",
    specs: [
      { label: "Action", value: "Hammer-fired SA/DA" },
      { label: "Capacity", value: "17+1 standard" },
      { label: "Barrel", value: "4.89 in" },
    ],
    details: [
      { label: "Caliber", value: "9×19mm Parabellum" },
      { label: "Frame", value: "All steel, roughly 46 oz" },
      { label: "Safety", value: "Ambidextrous manual safety" },
      { label: "Use", value: "USPSA / IDPA-style competition" },
    ],
    platformNotes: [
      "The weight soaks up recoil.",
      "Lineage runs straight back to the CZ 75.",
      "Usually a special order — call and we'll check distributors.",
    ],
    photo: licensed("cz-shadow-2", "contain"),
    affiliateUrl: null,
    partnerLabel: PARTNER,
  },
  {
    id: "beretta-92-50-years",
    name: "Beretta 92 — 50 Years of the 90 Series",
    brand: "Beretta",
    category: "handguns",
    caliber: "9mm",
    summary:
      "Limited edition engraved \"Celebrating 50 Years of the 90 Series\", No. 1174 of 1,526 — photographed in its case at the counter.",
    specs: [
      { label: "Action", value: "DA/SA" },
      { label: "Edition", value: "1,526 made" },
      { label: "Caliber", value: "9mm" },
    ],
    details: [
      { label: "Engraving", value: "Celebrating 50 Years of the 90 Series" },
      { label: "Number shown", value: "1174 of 1526" },
      { label: "Platform", value: "Beretta 92" },
      { label: "Photo", value: "The store's own counter shot" },
    ],
    platformNotes: [
      "A collector piece — ask whether this one is still at the counter.",
      "Ships in its presentation case.",
      "Serial number blurred in the photo.",
    ],
    photo: store("beretta-92-limited", "50% 60%"),
    affiliateUrl: null,
    partnerLabel: PARTNER,
    featured: true,
  },
  {
    id: "colt-38-super-el-gallo",
    name: "Colt 38 Super \"El Gallo\"",
    brand: "Colt",
    category: "handguns",
    caliber: ".38 Super",
    summary:
      "Engraved custom Colt 38 Super — the store posted it as number 1 of 25. Photographed on an SMD shirt at the counter.",
    specs: [
      { label: "Platform", value: "1911" },
      { label: "Run", value: "No. 1 of 25" },
      { label: "Finish", value: "Engraved custom" },
    ],
    details: [
      { label: "Caliber", value: ".38 Super" },
      { label: "Maker", value: "Colt" },
      { label: "Status", value: "Collector piece — call" },
      { label: "Photo", value: "The store's own counter shot" },
    ],
    platformNotes: [
      "One of a 25-piece run, per the store.",
      "Collector pieces move fast — call before you drive in.",
      "Ask about the other engraved Colts the store has shown.",
    ],
    photo: store("colt-el-gallo", "55% 60%"),
    affiliateUrl: null,
    partnerLabel: PARTNER,
  },
  {
    id: "ruger-mark-iv-2245-lite",
    name: "Ruger Mark IV 22/45 Lite",
    brand: "Ruger",
    category: "handguns",
    caliber: ".22 LR",
    summary:
      "Rimfire pistol with an aluminum receiver and a threaded barrel — cheap to shoot and quiet with a can. Pictured with an optic and suppressor.",
    specs: [
      { label: "Action", value: "Semi-auto rimfire" },
      { label: "Capacity", value: "10+1" },
      { label: "Barrel", value: "4.4 in, threaded" },
    ],
    details: [
      { label: "Caliber", value: ".22 Long Rifle" },
      { label: "Receiver", value: "Aluminum, ventilated" },
      { label: "Takedown", value: "One-button" },
      { label: "Optic mount", value: "Top rail" },
    ],
    platformNotes: [
      "The store has shown Ruger .22 pairs on the wall, suppressed.",
      "One-button takedown makes cleaning easy.",
      "A great first pistol for new shooters.",
    ],
    photo: licensed("ruger-mark-iv-2245", "contain"),
    affiliateUrl: null,
    partnerLabel: PARTNER,
  },

  /* ---------------- Rifles ---------------- */
  {
    id: "fn-ps90",
    name: "FN PS90",
    brand: "FN",
    category: "rifles",
    caliber: "5.7×28mm",
    summary:
      "Bullpup carbine with the top-mounted 50-round magazine, photographed at the counter with boxes of FNH 5.7×28mm.",
    specs: [
      { label: "Action", value: "Semi-auto bullpup" },
      { label: "Magazine", value: "50-round top-mounted" },
      { label: "Barrel", value: "16 in" },
    ],
    details: [
      { label: "Caliber", value: "5.7×28mm" },
      { label: "Ammo pictured", value: "FNH USA 5.7×28mm" },
      { label: "Ejection", value: "Downward" },
      { label: "Photo", value: "The store's own counter shot" },
    ],
    platformNotes: [
      "Fully ambidextrous with downward ejection.",
      "Ask the counter about 5.7×28mm availability.",
      "Pictured in FDE.",
    ],
    photo: store("fn-ps90", "50% 55%"),
    affiliateUrl: null,
    partnerLabel: PARTNER,
    featured: true,
  },
  {
    id: "ruger-ar-556",
    name: "Ruger AR-556",
    brand: "Ruger",
    category: "rifles",
    caliber: "5.56 NATO",
    summary: "American-built AR at the accessible end of the rack — a common first rifle and a common truck gun.",
    specs: [
      { label: "Platform", value: "AR-15, DI" },
      { label: "Barrel", value: "16.1 in" },
      { label: "Stock", value: "Six-position" },
    ],
    details: [
      { label: "Caliber", value: "5.56×45mm NATO" },
      { label: "Barrel", value: "Cold hammer-forged" },
      { label: "Twist", value: "1:8" },
      { label: "Optic mount", value: "Top Picatinny rail" },
    ],
    platformNotes: [
      "Cold hammer-forged barrel at an entry-level price point.",
      "Six-position stock adjusts to the shooter.",
      "Easy to upgrade later.",
    ],
    photo: licensed("ruger-ar-556", "contain"),
    affiliateUrl: null,
    partnerLabel: PARTNER,
  },
  {
    id: "sw-mp15",
    name: "Smith & Wesson M&P15",
    brand: "Smith & Wesson",
    category: "rifles",
    caliber: "5.56 NATO",
    summary: "The straightforward way into the AR platform, from the maker of the M&P pistols.",
    specs: [
      { label: "Platform", value: "AR-15, DI" },
      { label: "Barrel", value: "16 in" },
      { label: "Upper", value: "Flat-top" },
    ],
    details: [
      { label: "Caliber", value: "5.56×45mm NATO / .223 Rem" },
      { label: "Stock", value: "Six-position" },
      { label: "Front sight", value: "A2-style post" },
      { label: "Optic mount", value: "Top Picatinny rail" },
    ],
    platformNotes: [
      "Current Sport III models add a free-float M-LOK handguard.",
      "A no-surprises first rifle.",
      "Ask about optic pairings at the counter.",
    ],
    photo: licensed("sw-mp15", "contain"),
    affiliateUrl: null,
    partnerLabel: PARTNER,
  },
  {
    id: "ruger-precision-308",
    name: "Ruger Precision Rifle .308",
    brand: "Ruger",
    category: "rifles",
    caliber: ".308 Win",
    summary: "Bolt-action precision chassis rifle with an adjustable folding stock and the Ruger Marksman trigger.",
    specs: [
      { label: "Action", value: "Bolt-action" },
      { label: "Barrel", value: "20 in" },
      { label: "Trigger", value: "Marksman Adjustable" },
    ],
    details: [
      { label: "Caliber", value: ".308 Winchester" },
      { label: "Magazine", value: "AICS-pattern detachable" },
      { label: "Stock", value: "Folding, adjustable" },
      { label: "Pictured", value: "Gen 1" },
    ],
    platformNotes: [
      "Adjustable length of pull and comb height.",
      "Top rail ready for a scope and rings.",
      "Ask about scope pairings for longer range.",
    ],
    photo: licensed("ruger-precision-308", "contain"),
    affiliateUrl: null,
    partnerLabel: PARTNER,
  },
  {
    id: "springfield-m1a-nm",
    name: "Springfield Armory M1A National Match",
    brand: "Springfield Armory",
    category: "rifles",
    caliber: ".308 Win",
    summary: "Walnut-stocked semi-auto in .308 with the heavier National Match barrel. Pictured scoped.",
    specs: [
      { label: "Action", value: "Semi-auto, gas" },
      { label: "Barrel", value: "22 in National Match" },
      { label: "Stock", value: "Walnut" },
    ],
    details: [
      { label: "Caliber", value: ".308 Winchester / 7.62×51" },
      { label: "Magazine", value: "10-round detachable" },
      { label: "Sights", value: "National Match sights" },
      { label: "Lineage", value: "M14 pattern" },
    ],
    platformNotes: [
      "M14-pattern rifle built for accuracy.",
      "Pictured with an optic and cheek riser.",
      "Usually a special order — ask the counter.",
    ],
    photo: licensed("springfield-m1a", "contain"),
    affiliateUrl: null,
    partnerLabel: PARTNER,
  },
  {
    id: "ruger-10-22",
    name: "Ruger 10/22 Carbine",
    brand: "Ruger",
    category: "rifles",
    caliber: ".22 LR",
    summary: "In production since 1964 and still the rifle most first-time shooters learn on.",
    specs: [
      { label: "Action", value: "Semi-auto rimfire" },
      { label: "Capacity", value: "10-round rotary" },
      { label: "Barrel", value: "18.5 in" },
    ],
    details: [
      { label: "Caliber", value: ".22 Long Rifle" },
      { label: "Magazine", value: "Flush 10-round rotary" },
      { label: "Stock", value: "Hardwood carbine" },
      { label: "Use", value: "Training, plinking, small game" },
    ],
    platformNotes: [
      "Continuous production since 1964.",
      "Rotary magazine sits flush.",
      "Huge aftermarket for stocks, barrels and triggers.",
    ],
    photo: licensed("ruger-1022", "contain"),
    affiliateUrl: null,
    partnerLabel: PARTNER,
  },
  {
    id: "henry-golden-boy",
    name: "Henry Golden Boy",
    brand: "Henry",
    category: "rifles",
    caliber: ".22 LR",
    summary: "Lever-action rimfire with a polished Brasslite receiver and American walnut.",
    specs: [
      { label: "Action", value: "Lever-action" },
      { label: "Capacity", value: "16 rds .22 LR" },
      { label: "Barrel", value: "20 in octagonal" },
    ],
    details: [
      { label: "Caliber", value: ".22 S / L / LR" },
      { label: "Receiver", value: "Polished Brasslite" },
      { label: "Stock", value: "American walnut" },
      { label: "Made in", value: "USA" },
    ],
    platformNotes: [
      "Tube magazine under the barrel.",
      "A popular gift and first rifle.",
      "Octagonal barrel and brass receiver.",
    ],
    photo: licensed("henry-golden-boy", "contain"),
    affiliateUrl: null,
    partnerLabel: PARTNER,
  },

  /* ---------------- Shotguns ---------------- */
  {
    id: "mossberg-500",
    name: "Mossberg 500 Field",
    brand: "Mossberg",
    category: "shotguns",
    caliber: "12 Gauge",
    summary: "Pump-action workhorse with a top-tang safety. Pictured with a second barrel — they swap without tools.",
    specs: [
      { label: "Action", value: "Pump-action" },
      { label: "Chamber", value: "3 in" },
      { label: "Barrels", value: "Swap without tools" },
    ],
    details: [
      { label: "Gauge", value: "12 gauge" },
      { label: "Safety", value: "Top-tang, ambidextrous" },
      { label: "Operation", value: "Dual extractors, twin action bars" },
      { label: "Stock", value: "Wood (pictured)" },
    ],
    platformNotes: [
      "Same safety for left- and right-handed shooters.",
      "Field, clays and home-defense barrels on one receiver.",
      "Pictured with two barrels.",
    ],
    photo: licensed("mossberg-500", "contain"),
    affiliateUrl: null,
    partnerLabel: PARTNER,
  },
  {
    id: "benelli-m4",
    name: "Benelli M4",
    brand: "Benelli",
    category: "shotguns",
    caliber: "12 Gauge",
    summary: "Gas-operated semi-auto built to run hard. Pictured in its British service configuration (L128A1).",
    specs: [
      { label: "Action", value: "Semi-auto, ARGO gas" },
      { label: "Chamber", value: "3 in" },
      { label: "Barrel", value: "18.5 in" },
    ],
    details: [
      { label: "Gauge", value: "12 gauge" },
      { label: "Sights", value: "Ghost-ring" },
      { label: "Optic mount", value: "Picatinny rail on receiver" },
      { label: "Service", value: "USMC M1014 / British L128A1" },
    ],
    platformNotes: [
      "ARGO auto-regulating gas operation.",
      "Frequently a special order.",
      "We'll check distributor availability for you.",
    ],
    photo: licensed("benelli-m4", "contain"),
    affiliateUrl: null,
    partnerLabel: PARTNER,
  },

  /* ---------------- Optics ---------------- */
  {
    id: "trijicon-rmr",
    name: "Trijicon RMR Type 2",
    brand: "Trijicon",
    category: "optics",
    caliber: "—",
    summary: "Forged aluminum housing built to take abuse on a slide. Pictured mounted on a Smith & Wesson M&P.",
    specs: [
      { label: "Type", value: "Open reflex" },
      { label: "Reticle", value: "LED dot" },
      { label: "Footprint", value: "RMR (the original)" },
    ],
    details: [
      { label: "Housing", value: "Forged 7075-T6 aluminum" },
      { label: "Brightness", value: "Adjustable LED" },
      { label: "Fits", value: "RMR-cut slides and plates" },
      { label: "Use", value: "Duty and carry pistols" },
    ],
    platformNotes: [
      "The footprint many slide cuts are built around.",
      "Bring your slide in to confirm plate fit.",
      "Ask about dot size options.",
    ],
    photo: licensed("trijicon-rmr", "cover", "45% 45%"),
    affiliateUrl: null,
    partnerLabel: PARTNER,
    featured: true,
  },
  {
    id: "eotech-hws",
    name: "EOTech Holographic Weapon Sight",
    brand: "EOTech",
    category: "optics",
    caliber: "—",
    summary: "Holographic sight with the big ring-and-dot reticle — fast at close range. Pictured on an AR.",
    specs: [
      { label: "Type", value: "Holographic" },
      { label: "Reticle", value: "Ring + dot" },
      { label: "Mount", value: "Picatinny" },
    ],
    details: [
      { label: "Pairs with", value: "AR-15 flat-tops" },
      { label: "Magnifier", value: "Compatible with flip magnifiers" },
      { label: "Models", value: "EXPS / XPS series" },
      { label: "Use", value: "Close to mid range" },
    ],
    platformNotes: [
      "Both-eyes-open sighting.",
      "Ask about magnifier pairings.",
      "Model pictured may differ from current stock.",
    ],
    photo: licensed("eotech-hws", "cover"),
    affiliateUrl: null,
    partnerLabel: PARTNER,
  },

  /* ---------------- Ammunition ---------------- */
  {
    id: "magtech-9mm-bulk",
    name: "Magtech 9mm Luger 115gr FMJ — bulk cases",
    brand: "Magtech",
    category: "ammunition",
    caliber: "9mm",
    summary:
      "Bulk cases stacked at the counter — the store posted a 9mm and 7.62×39 restock with Magtech, Winchester and TelaAmmo cases.",
    specs: [
      { label: "Load", value: "115 gr FMJ (9A)" },
      { label: "Packaging", value: "Bulk cases" },
      { label: "Use", value: "Range & practice" },
    ],
    details: [
      { label: "Caliber", value: "9mm Luger" },
      { label: "Also pictured", value: "Winchester, TelaAmmo cases" },
      { label: "Quantity", value: "Confirmed against live stock" },
      { label: "Photo", value: "The store's own counter shot" },
    ],
    platformNotes: [
      "Bulk moves fast — call for a live count.",
      "7.62×39 came in on the same restock.",
      "In-store purchase only.",
    ],
    photo: store("bulk-ammo", "50% 45%"),
    affiliateUrl: null,
    partnerLabel: PARTNER,
  },
  {
    id: "federal-hst-9mm",
    name: "Federal Premium HST 9mm",
    brand: "Federal",
    category: "ammunition",
    caliber: "9mm",
    summary: "Jacketed hollow point widely issued as a duty load. Worth running a box through the pistol you carry.",
    specs: [
      { label: "Bullet", value: "HST JHP" },
      { label: "Use", value: "Defensive" },
      { label: "Line", value: "Federal Premium LE" },
    ],
    details: [
      { label: "Caliber", value: "9mm Luger" },
      { label: "Weights", value: "124 gr and 147 gr" },
      { label: "Packaging", value: "Box" },
      { label: "Quantity", value: "Confirmed against live stock" },
    ],
    platformNotes: [
      "Widely issued as a law-enforcement duty load.",
      "Function-test it in your carry pistol.",
      "Call for current grain weights.",
    ],
    photo: licensed("federal-hst-9mm", "cover"),
    affiliateUrl: null,
    partnerLabel: PARTNER,
  },
  {
    id: "hornady-critical-duty-9mm",
    name: "Hornady Critical Duty 9mm Luger",
    brand: "Hornady",
    category: "ammunition",
    caliber: "9mm",
    summary: "Duty-grade 9mm with Hornady's FlexLock bullet, built to perform through barriers.",
    specs: [
      { label: "Bullet", value: "FlexLock" },
      { label: "Use", value: "Duty / defensive" },
      { label: "Case", value: "Nickel-plated" },
    ],
    details: [
      { label: "Caliber", value: "9mm Luger" },
      { label: "Line", value: "Critical Duty" },
      { label: "Packaging", value: "Box" },
      { label: "Quantity", value: "Confirmed against live stock" },
    ],
    platformNotes: [
      "Designed around barrier performance.",
      "A sibling to Critical Defense for everyday carry.",
      "Call for availability.",
    ],
    photo: licensed("hornady-critical-duty-9mm", "cover"),
    affiliateUrl: null,
    partnerLabel: PARTNER,
  },
];

export const MAKERS: string[] = [...new Set(INVENTORY.map((i) => i.brand))];

export const CATEGORY_FILTERS: { id: "all" | InventoryCategory; label: string }[] = [
  { id: "all", label: "Everything" },
  { id: "handguns", label: "Handguns" },
  { id: "rifles", label: "Rifles" },
  { id: "shotguns", label: "Shotguns" },
  { id: "optics", label: "Optics" },
  { id: "ammunition", label: "Ammunition" },
];

export const CALIBER_FILTERS = ["9mm", "5.56 NATO", ".308 Win", ".22 LR", "12 Gauge"] as const;

export const CATEGORY_LABEL: Record<InventoryCategory, string> = {
  handguns: "Handgun",
  rifles: "Rifle",
  shotguns: "Shotgun",
  optics: "Optic",
  ammunition: "Ammunition",
};

export const FEATURED_ITEMS = INVENTORY.filter((item) => item.featured);

export function findItem(id: string | null | undefined): InventoryItem | undefined {
  if (!id) return undefined;
  return INVENTORY.find((item) => item.id === id);
}

/* ==========================================================================
   Brands — names only, no manufacturer logos, no dealer/partnership claims.
   Carried and special-ordered through distributors; owner confirms the list.
   ========================================================================== */

export type BrandCategory = "handguns" | "rifles" | "shotguns" | "optics" | "ammunition" | "gear";

export const BRAND_CATEGORY_LABEL: Record<BrandCategory, string> = {
  handguns: "Handguns",
  rifles: "Rifles",
  shotguns: "Shotguns",
  optics: "Optics",
  ammunition: "Ammunition",
  gear: "Lights & Gear",
};

export type FlagshipBrand = {
  id: string;
  name: string;
  maker: string;
  origin: string;
  since: string;
  knownFor: string;
  note: string;
  requests: string[];
  calibers: string[];
  categories: BrandCategory[];
  photo: ItemPhoto;
};

export const FLAGSHIP_BRANDS: FlagshipBrand[] = [
  {
    id: "glock",
    name: "GLOCK",
    maker: "Glock",
    origin: "Deutsch-Wagram, Austria",
    since: "Founded 1963 · pistols since 1982",
    knownFor: "Polymer-framed, striker-fired pistols",
    note: "The pistol that reset the category. The store has posted the new Gen6 pistols in its case.",
    requests: ["G19", "G43X MOS", "G17", "Gen6"],
    calibers: ["9mm", ".40 S&W", ".45 ACP", "10mm"],
    categories: ["handguns"],
    photo: store("glock-gen6-case", "50% 40%"),
  },
  {
    id: "sig-sauer",
    name: "SIG SAUER",
    maker: "SIG Sauer",
    origin: "Newington, New Hampshire (U.S.)",
    since: "Swiss & German roots, 1750s–1850s",
    knownFor: "Modular pistols, rifles and optics",
    note: "The P320 became the U.S. Army's M17 and M18, and the P365 started the high-capacity micro-compact category.",
    requests: ["P365 XL", "P365X Macro", "P320", "P226"],
    calibers: ["9mm", ".380 ACP", "5.56 NATO", ".308 Win"],
    categories: ["handguns", "rifles", "optics"],
    photo: licensed("sig-p320-xcarry"),
  },
  {
    id: "smith-wesson",
    name: "SMITH & WESSON",
    maker: "Smith & Wesson",
    origin: "Maryville, Tennessee (HQ)",
    since: "Founded 1852",
    knownFor: "M&P pistols and rifles, revolvers",
    note: "From the M&P Shield for carry to the M&P15 as a first AR — and the revolvers that built the name.",
    requests: ["M&P9 Shield", "M&P9 M2.0", "M&P15", "Model 686"],
    calibers: ["9mm", ".38 Special", ".357 Magnum", "5.56 NATO"],
    categories: ["handguns", "rifles"],
    photo: licensed("sw-mp-shield"),
  },
  {
    id: "ruger",
    name: "RUGER",
    maker: "Ruger",
    origin: "Southport, Connecticut (HQ) · plant in Prescott, AZ",
    since: "Founded 1949",
    knownFor: "Rimfire, ARs, revolvers, precision rifles",
    note: "Part of Ruger's production runs out of Prescott, Arizona. The store has shown its suppressed Ruger .22 pairs on the wall.",
    requests: ["10/22", "AR-556", "Mark IV", "Precision Rifle"],
    calibers: [".22 LR", "9mm", "5.56 NATO", ".308 Win"],
    categories: ["handguns", "rifles"],
    photo: store("ruger-22-pair", "50% 55%"),
  },
  {
    id: "colt",
    name: "COLT",
    maker: "Colt",
    origin: "West Hartford, Connecticut",
    since: "Founded 1855",
    knownFor: "1911s, revolvers and collector pieces",
    note: "The store's engraved Colts — the 38 Super \"El Gallo\" and the gold \"Scarface\" 1911 — are some of its most-shared posts.",
    requests: ["1911 Government", "38 Super", "Python", "Engraved customs"],
    calibers: [".45 ACP", ".38 Super", "9mm", ".357 Magnum"],
    categories: ["handguns", "rifles"],
    photo: store("colt-scarface", "50% 55%"),
  },
];

export type RosterBrand = {
  name: string;
  country: string;
  knownFor: string;
  categories: BrandCategory[];
  /** Matching maker in the sample catalog, if any. */
  maker?: string;
};

export const BRAND_ROSTER: RosterBrand[] = [
  { name: "BERETTA", country: "Italy", knownFor: "The 92 series, APX and shotguns", categories: ["handguns", "shotguns"], maker: "Beretta" },
  { name: "CANIK", country: "Türkiye", knownFor: "Feature-rich striker pistols — TP9 and METE series", categories: ["handguns"] },
  { name: "DANIEL DEFENSE", country: "USA", knownFor: "Premium AR-15 rifles and rail systems", categories: ["rifles"] },
  { name: "FN", country: "Belgium", knownFor: "PS90, FN 509 and 545, SCAR", categories: ["handguns", "rifles"], maker: "FN" },
  { name: "TAURUS", country: "Brazil", knownFor: "G3 and GX4 pistols, revolvers", categories: ["handguns"] },
  { name: "KIMBER", country: "USA", knownFor: "1911s and the R7 Mako micro-compact", categories: ["handguns"] },
  { name: "AERO PRECISION", country: "USA", knownFor: "AR-15 and AR-10 uppers, lowers and builds", categories: ["rifles"] },
  { name: "HK", country: "Germany", knownFor: "MP5-pattern and VP pistols — see the store's HK wall", categories: ["handguns", "rifles"] },
  { name: "VORTEX", country: "USA", knownFor: "Red dots, LPVOs and riflescopes", categories: ["optics"] },
  { name: "HOLOSUN", country: "USA", knownFor: "Red dots with solar failsafe and Shake Awake", categories: ["optics"] },
  { name: "TRIJICON", country: "USA", knownFor: "RMR, ACOG and SRO optics", categories: ["optics"], maker: "Trijicon" },
  { name: "EOTECH", country: "USA", knownFor: "Holographic weapon sights and magnifiers", categories: ["optics"], maker: "EOTech" },
  { name: "STREAMLIGHT", country: "USA", knownFor: "TLR weapon lights and handheld lights", categories: ["gear"] },
  { name: "MAGPUL", country: "USA", knownFor: "PMAG magazines, stocks and furniture", categories: ["gear"] },
  { name: "CZ", country: "Czech Republic", knownFor: "CZ 75 lineage, P-10 and Shadow 2", categories: ["handguns", "rifles"], maker: "CZ" },
  { name: "SPRINGFIELD", country: "USA", knownFor: "Hellcat, XD and 1911 pistols; M1A rifles", categories: ["handguns", "rifles"], maker: "Springfield Armory" },
  { name: "MOSSBERG", country: "USA", knownFor: "500 and 590 pumps, 940 semi-auto", categories: ["shotguns", "rifles"], maker: "Mossberg" },
  { name: "BENELLI", country: "Italy", knownFor: "Inertia- and gas-driven semi-auto shotguns", categories: ["shotguns"], maker: "Benelli" },
  { name: "HENRY", country: "USA", knownFor: "Lever-action rifles", categories: ["rifles"], maker: "Henry" },
  { name: "SAVAGE", country: "USA", knownFor: "Bolt-action rifles with the AccuTrigger", categories: ["rifles"] },
  { name: "FEDERAL", country: "USA", knownFor: "American Eagle practice and HST defensive loads", categories: ["ammunition"], maker: "Federal" },
  { name: "HORNADY", country: "USA", knownFor: "Critical Duty, Critical Defense and match loads", categories: ["ammunition"], maker: "Hornady" },
  { name: "MAGTECH", country: "Brazil", knownFor: "Bulk 9mm range ammunition", categories: ["ammunition"], maker: "Magtech" },
  { name: "WINCHESTER", country: "USA", knownFor: "White Box practice ammunition", categories: ["ammunition"] },
  { name: "CCI", country: "USA", knownFor: "Rimfire — Mini-Mag, Stinger, Blazer", categories: ["ammunition"] },
];

export const BRAND_FILTERS: { id: "all" | BrandCategory; label: string }[] = [
  { id: "all", label: "All brands" },
  { id: "handguns", label: "Handguns" },
  { id: "rifles", label: "Rifles" },
  { id: "shotguns", label: "Shotguns" },
  { id: "optics", label: "Optics" },
  { id: "ammunition", label: "Ammunition" },
  { id: "gear", label: "Lights & Gear" },
];
