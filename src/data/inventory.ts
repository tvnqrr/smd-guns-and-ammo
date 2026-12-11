/**
 * SMD GUNS & AMMO — showroom inventory
 * =====================================
 * THIS FILE IS THE ONLY PLACE INVENTORY LIVES. It is written to be swapped.
 *
 * Every entry below is a real, factually-named product that a West Valley shop
 * would plausibly stock. NOTHING here asserts that the item is in stock today,
 * and there are deliberately NO PRICES anywhere in this file — availability and
 * pricing change daily and are confirmed in store or by phone only.
 *
 * To put the owner's real stock on the site:
 *   1. Edit / add / remove entries in INVENTORY below.
 *   2. Set `affiliateUrl` to the real affiliate destination for that product.
 *      Until it is set, it points at the reserved example.com placeholder and
 *      the UI labels it as not yet configured.
 *   3. Swap `image` for a real photo of the item on the counter.
 */

export const EXAMPLE_AFFILIATE_URL = "https://example.com/affiliate-placeholder";

/** example.com is IANA-reserved, so a placeholder link is never a dead or deceptive link. */
export function isAffiliateConfigured(url: string | null): url is string {
  return Boolean(url) && !url!.includes("example.com");
}

export type InventoryCategory =
  | "handguns"
  | "rifles"
  | "shotguns"
  | "optics"
  | "ammunition";

export type InventoryItem = {
  id: string;
  name: string;
  brand: string;
  category: InventoryCategory;
  /** Display caliber / gauge, or "—" for non-caliber gear. */
  caliber: string;
  /** Short, factual description of the platform. No claims about stock. */
  summary: string;
  /** Two or three factual spec rows. */
  specs: { label: string; value: string }[];
  /** Affiliate destination. Placeholder until the owner supplies the real one. */
  affiliateUrl: string | null;
  image: string;
};

const img = (id: string, w = 1000) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=72`;

/* Representative stock photography (Unsplash) — not photographs of the
   individual items in the Goodyear case. Replace per item when the owner
   sends counter photos. */
const PHOTO = {
  pistolDark: img("photo-1595590424283-b8f17842773f"),
  pistolCase: img("photo-1771537510532-e786ab266593"),
  pistolTable: img("photo-1718729611703-26c40ced4ed1"),
  revolver: img("photo-1595590426346-a9d0348d802f"),
  rifleMetal: img("photo-1788186824125-2c88a641f2d5"),
  rifleBench: img("photo-1610165539774-791ae89d0574"),
  rifleClose: img("photo-1681680122225-a8bf46251b6d"),
  rifleGreen: img("photo-1620396159302-e9334733d178"),
  rifleWood: img("photo-1591123720164-de1348028a82"),
  rack: img("photo-1676496649276-1493ac46827f"),
  antique: img("photo-1787483901594-7903fdaf0b51"),
  opticBench: img("photo-1788186838553-5bf5c8eaff97"),
  opticClose: img("photo-1774866380426-f188e332976b"),
  opticCamo: img("photo-1793121535224-0ebececf7340"),
  ammoMag: img("photo-1551485913-b5dbedb723bb"),
  ammoMags: img("photo-1782176716902-f1a491128db5"),
  ammoCases: img("photo-1783572954399-353cccd8de82"),
  ammoRounds: img("photo-1592514727890-8286ab197060"),
  parts: img("photo-1788186805506-fa26fe22bc35"),
};

export const INVENTORY: InventoryItem[] = [
  {
    id: "glock-19-gen5-mos",
    name: "Glock 19 Gen5 MOS",
    brand: "Glock",
    category: "handguns",
    caliber: "9mm",
    summary:
      "The compact Glock most people end up comparing everything else against. Gen5 trigger and barrel, and the MOS cut takes a red dot without gunsmithing.",
    specs: [
      { label: "Action", value: "Striker-fired, semi-automatic" },
      { label: "Capacity", value: "15+1 standard" },
      { label: "Optic", value: "MOS cut, plate system" },
    ],
    affiliateUrl: null,
    image: PHOTO.pistolDark,
  },
  {
    id: "glock-43x",
    name: "Glock 43X",
    brand: "Glock",
    category: "handguns",
    caliber: "9mm",
    summary:
      "Slimline single-stack-width frame with a full-length grip — a common first carry pistol for people with smaller hands.",
    specs: [
      { label: "Action", value: "Striker-fired, semi-automatic" },
      { label: "Capacity", value: "10+1 standard" },
      { label: "Profile", value: "Slimline carry" },
    ],
    affiliateUrl: null,
    image: PHOTO.pistolTable,
  },
  {
    id: "sig-p365-xl",
    name: "SIG SAUER P365 XL",
    brand: "SIG Sauer",
    category: "handguns",
    caliber: "9mm",
    summary:
      "Micro-compact that started the high-capacity carry category, in the longer XL slide with an optic-ready plate.",
    specs: [
      { label: "Action", value: "Striker-fired, semi-automatic" },
      { label: "Capacity", value: "12+1 standard" },
      { label: "Optic", value: "Direct-mount ROMEO footprint" },
    ],
    affiliateUrl: null,
    image: PHOTO.pistolCase,
  },
  {
    id: "sig-p320-xcarry",
    name: "SIG SAUER P320 X-Carry",
    brand: "SIG Sauer",
    category: "handguns",
    caliber: "9mm",
    summary:
      "Built around a serialised fire-control unit, so grip module and slide can be changed around it as your needs change.",
    specs: [
      { label: "Action", value: "Striker-fired, semi-automatic" },
      { label: "Capacity", value: "17+1 standard" },
      { label: "System", value: "Modular fire-control unit" },
    ],
    affiliateUrl: null,
    image: PHOTO.pistolDark,
  },
  {
    id: "sw-shield-plus",
    name: "Smith & Wesson M&P9 Shield Plus",
    brand: "Smith & Wesson",
    category: "handguns",
    caliber: "9mm",
    summary:
      "Thin micro-compact carry pistol with a flat-face trigger and a noticeably better capacity than the original Shield.",
    specs: [
      { label: "Action", value: "Striker-fired, semi-automatic" },
      { label: "Capacity", value: "13+1 with extended magazine" },
      { label: "Profile", value: "Micro-compact carry" },
    ],
    affiliateUrl: null,
    image: PHOTO.pistolTable,
  },
  {
    id: "springfield-hellcat-pro",
    name: "Springfield Armory Hellcat Pro",
    brand: "Springfield Armory",
    category: "handguns",
    caliber: "9mm",
    summary:
      "A longer grip and slide than the standard Hellcat, which makes it easier to shoot well while staying genuinely carryable.",
    specs: [
      { label: "Action", value: "Striker-fired, semi-automatic" },
      { label: "Capacity", value: "15+1 standard" },
      { label: "Optic", value: "Optics-ready slide" },
    ],
    affiliateUrl: null,
    image: PHOTO.pistolCase,
  },
  {
    id: "cz-shadow-2",
    name: "CZ Shadow 2",
    brand: "CZ",
    category: "handguns",
    caliber: "9mm",
    summary:
      "Heavy steel competition pistol. Not a carry gun — it is here because people who shoot matches keep asking for it.",
    specs: [
      { label: "Action", value: "Hammer-fired, SA/DA" },
      { label: "Frame", value: "Steel, competition weight" },
      { label: "Use", value: "Range and competition" },
    ],
    affiliateUrl: null,
    image: PHOTO.revolver,
  },
  {
    id: "dd-ddm4-v7",
    name: "Daniel Defense DDM4 V7",
    brand: "Daniel Defense",
    category: "rifles",
    caliber: "5.56 NATO",
    summary:
      "Cold hammer-forged barrel and Daniel Defense's own rail and furniture — the reference point when people ask what a premium AR feels like.",
    specs: [
      { label: "Platform", value: "Direct impingement AR-15" },
      { label: "Barrel", value: "16in cold hammer-forged" },
      { label: "Rail", value: "M-LOK free-float" },
    ],
    affiliateUrl: null,
    image: PHOTO.rifleMetal,
  },
  {
    id: "sw-mp15-sport",
    name: "Smith & Wesson M&P15 Sport III",
    brand: "Smith & Wesson",
    category: "rifles",
    caliber: "5.56 NATO",
    summary:
      "The straightforward entry into the AR platform — optic-ready, M-LOK handguard, and nothing you have to immediately replace.",
    specs: [
      { label: "Platform", value: "Direct impingement AR-15" },
      { label: "Barrel", value: "16in" },
      { label: "Rail", value: "M-LOK free-float" },
    ],
    affiliateUrl: null,
    image: PHOTO.rifleClose,
  },
  {
    id: "ruger-ar-556",
    name: "Ruger AR-556",
    brand: "Ruger",
    category: "rifles",
    caliber: "5.56 NATO",
    summary:
      "American-built AR at the accessible end of the rack. A common first rifle and a common truck gun.",
    specs: [
      { label: "Platform", value: "Direct impingement AR-15" },
      { label: "Barrel", value: "16in" },
      { label: "Furniture", value: "Six-position stock" },
    ],
    affiliateUrl: null,
    image: PHOTO.rifleGreen,
  },
  {
    id: "ruger-10-22",
    name: "Ruger 10/22 Carbine",
    brand: "Ruger",
    category: "rifles",
    caliber: ".22 LR",
    summary:
      "In production since 1964 and still the rifle we hand most first-time shooters. Cheap to feed, endlessly customisable.",
    specs: [
      { label: "Action", value: "Semi-automatic rimfire" },
      { label: "Capacity", value: "10-round rotary magazine" },
      { label: "Use", value: "Training, plinking, small game" },
    ],
    affiliateUrl: null,
    image: PHOTO.rifleWood,
  },
  {
    id: "savage-110-tactical",
    name: "Savage 110 Tactical",
    brand: "Savage",
    category: "rifles",
    caliber: ".308 Win",
    summary:
      "Bolt-action precision rifle with Savage's adjustable AccuTrigger and an AccuFit stock you can set up to your own length of pull.",
    specs: [
      { label: "Action", value: "Bolt-action" },
      { label: "Barrel", value: "Heavy threaded" },
      { label: "Stock", value: "AccuFit adjustable" },
    ],
    affiliateUrl: null,
    image: PHOTO.rifleBench,
  },
  {
    id: "henry-golden-boy",
    name: "Henry Golden Boy",
    brand: "Henry",
    category: "rifles",
    caliber: ".22 LR",
    summary:
      "Lever-action rimfire with a brasslite receiver and American walnut. The one that comes off the rack when somebody just wants something beautiful.",
    specs: [
      { label: "Action", value: "Lever-action" },
      { label: "Stock", value: "American walnut" },
      { label: "Made in", value: "USA" },
    ],
    affiliateUrl: null,
    image: PHOTO.antique,
  },
  {
    id: "mossberg-500",
    name: "Mossberg 500 Field",
    brand: "Mossberg",
    category: "shotguns",
    caliber: "12 Gauge",
    summary:
      "Pump-action workhorse with the tang safety that makes it easy to run regardless of which hand you shoot with.",
    specs: [
      { label: "Action", value: "Pump-action" },
      { label: "Safety", value: "Ambidextrous tang" },
      { label: "Use", value: "Field, home, clays" },
    ],
    affiliateUrl: null,
    image: PHOTO.rack,
  },
  {
    id: "benelli-m4",
    name: "Benelli M4 Tactical",
    brand: "Benelli",
    category: "shotguns",
    caliber: "12 Gauge",
    summary:
      "Gas-operated semi-automatic built to run hard. Special order more often than not — ask and we will check distributor availability.",
    specs: [
      { label: "Action", value: "Semi-automatic, gas-operated" },
      { label: "Finish", value: "Phosphate / black" },
      { label: "Note", value: "Frequently special order" },
    ],
    affiliateUrl: null,
    image: PHOTO.rack,
  },
  {
    id: "holosun-507c-x2",
    name: "Holosun 507C X2",
    brand: "Holosun",
    category: "optics",
    caliber: "—",
    summary:
      "Open-emitter pistol red dot with a selectable circle-dot reticle and a shake-awake solar backup. The most-fitted optic on our bench.",
    specs: [
      { label: "Type", value: "Open-emitter reflex" },
      { label: "Reticle", value: "Selectable circle / dot" },
      { label: "Footprint", value: "RMR" },
    ],
    affiliateUrl: null,
    image: PHOTO.opticClose,
  },
  {
    id: "trijicon-rmr-type-2",
    name: "Trijicon RMR Type 2",
    brand: "Trijicon",
    category: "optics",
    caliber: "—",
    summary:
      "Forged aluminium housing designed to take abuse on a slide. The footprint half the industry now copies.",
    specs: [
      { label: "Type", value: "Open-emitter reflex" },
      { label: "Housing", value: "Forged 7075-T6 aluminium" },
      { label: "Footprint", value: "RMR (the original)" },
    ],
    affiliateUrl: null,
    image: PHOTO.opticBench,
  },
  {
    id: "vortex-strike-eagle-1-6",
    name: "Vortex Strike Eagle 1-6x24",
    brand: "Vortex",
    category: "optics",
    caliber: "—",
    summary:
      "Low-power variable that works at 1x like a red dot and gets you to 6x when you need to identify something further out.",
    specs: [
      { label: "Type", value: "LPVO, 1-6x24" },
      { label: "Reticle", value: "Illuminated BDC" },
      { label: "Warranty", value: "Vortex VIP, unlimited" },
    ],
    affiliateUrl: null,
    image: PHOTO.opticCamo,
  },
  {
    id: "federal-american-eagle-9mm",
    name: "Federal American Eagle 9mm 115gr FMJ",
    brand: "Federal",
    category: "ammunition",
    caliber: "9mm",
    summary:
      "The box and bulk practice load we move most of. Clean enough for a range session without cleaning the gun twice.",
    specs: [
      { label: "Bullet", value: "115gr full metal jacket" },
      { label: "Use", value: "Target and practice" },
      { label: "Packaging", value: "Box and bulk" },
    ],
    affiliateUrl: null,
    image: PHOTO.ammoMag,
  },
  {
    id: "federal-hst-9mm",
    name: "Federal Premium HST 9mm 124gr",
    brand: "Federal",
    category: "ammunition",
    caliber: "9mm",
    summary:
      "Jacketed hollow point widely used as a duty and defensive load. Worth putting a box through the gun you actually carry.",
    specs: [
      { label: "Bullet", value: "124gr JHP" },
      { label: "Use", value: "Defensive" },
      { label: "Packaging", value: "Box" },
    ],
    affiliateUrl: null,
    image: PHOTO.ammoRounds,
  },
  {
    id: "winchester-m193-556",
    name: "Winchester USA 5.56 M193 55gr",
    brand: "Winchester",
    category: "ammunition",
    caliber: "5.56 NATO",
    summary:
      "Standard 55gr M193-spec practice ammunition for AR platforms, in box and bulk quantities.",
    specs: [
      { label: "Bullet", value: "55gr FMJ, M193 spec" },
      { label: "Use", value: "Target and practice" },
      { label: "Packaging", value: "Box and bulk" },
    ],
    affiliateUrl: null,
    image: PHOTO.ammoCases,
  },
  {
    id: "cci-mini-mag-22",
    name: "CCI Mini-Mag .22 LR 40gr",
    brand: "CCI",
    category: "ammunition",
    caliber: ".22 LR",
    summary:
      "The rimfire that reliably cycles semi-autos when cheaper bulk .22 will not. Ask at the counter for current count.",
    specs: [
      { label: "Bullet", value: "40gr copper-plated round nose" },
      { label: "Use", value: "Training and small game" },
      { label: "Packaging", value: "100-round box" },
    ],
    affiliateUrl: null,
    image: PHOTO.ammoMags,
  },
  {
    id: "hornady-frontier-556",
    name: "Hornady Frontier 5.56 55gr",
    brand: "Hornady",
    category: "ammunition",
    caliber: "5.56 NATO",
    summary:
      "Loaded with Hornady bullets in Lake City brass. A step up from the cheapest bulk practice ammunition.",
    specs: [
      { label: "Bullet", value: "55gr FMJ" },
      { label: "Brass", value: "Lake City" },
      { label: "Packaging", value: "Box and bulk" },
    ],
    affiliateUrl: null,
    image: PHOTO.parts,
  },
];

export const CATEGORY_FILTERS: {
  id: InventoryCategory | "all";
  label: string;
  short: string;
}[] = [
  { id: "all", label: "Everything", short: "All" },
  { id: "handguns", label: "Handguns", short: "Handguns" },
  { id: "rifles", label: "Rifles", short: "Rifles" },
  { id: "shotguns", label: "Shotguns", short: "Shotguns" },
  { id: "optics", label: "Optics", short: "Optics" },
  { id: "ammunition", label: "Ammunition", short: "Ammo" },
];

export const CALIBER_FILTERS = [
  "9mm",
  "5.56 NATO",
  ".308 Win",
  ".22 LR",
  "12 Gauge",
] as const;

export const INVENTORY_BRANDS = Array.from(
  new Set(INVENTORY.map((i) => i.brand)),
).sort();
