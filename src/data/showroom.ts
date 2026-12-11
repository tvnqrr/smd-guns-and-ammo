/**
 * SMD GUNS & AMMO — sample showroom & special-order catalog
 * ==========================================================
 * THIS IS THE ONLY PLACE THE CATALOG LIVES, and it is written to be swapped.
 *
 * Every entry is a real, factually named product a West Valley counter would
 * plausibly carry. NOTHING here says an item is in stock today, and there are
 * deliberately NO PRICES — availability and pricing change daily and are
 * confirmed at the counter or by phone.
 *
 * Affiliate links
 * ---------------
 * `affiliateUrl` is what every visitor sees. It ships as `null` (no link) until
 * the owner supplies the real destination. The Owner Affiliate Manager on
 * /inventory lets him paste links and preview them, but those are saved in his
 * own browser only — to publish one for every visitor, put it here.
 *
 * Art
 * ---
 * Cards use technical silhouettes (`art`) rather than photos, so a card never
 * shows the wrong gun. Swap in real counter photos when the store sends them.
 */

export type InventoryCategory = "handguns" | "rifles" | "shotguns" | "optics" | "ammunition";

export type ArtKind =
  | "pistol-compact"
  | "pistol-subcompact"
  | "pistol-full"
  | "pistol-competition"
  | "rifle-ar"
  | "rifle-bolt"
  | "rifle-lever"
  | "rifle-rimfire"
  | "shotgun-pump"
  | "shotgun-semi"
  | "optic-reflex"
  | "optic-lpvo"
  | "ammo-pistol"
  | "ammo-rifle"
  | "ammo-rimfire";

export const MAKERS = [
  "Glock",
  "SIG Sauer",
  "Smith & Wesson",
  "Ruger",
  "Daniel Defense",
  "CZ",
  "Springfield Armory",
  "Mossberg",
  "Benelli",
  "Henry",
  "Savage",
  "Holosun",
  "Trijicon",
  "Vortex",
  "Federal",
  "Winchester",
  "CCI",
  "Hornady",
] as const;

export type Maker = (typeof MAKERS)[number];

export type Spec = { label: string; value: string };

export type InventoryItem = {
  id: string;
  name: string;
  brand: Maker;
  category: InventoryCategory;
  /** Display caliber / gauge, or "—" for optics. */
  caliber: string;
  summary: string;
  /** Three headline specs shown on the card. */
  specs: Spec[];
  /** Caliber, mount, footprint and platform details for the detail modal. */
  details: Spec[];
  /** Counter notes — factual, no claims about stock. */
  platformNotes: string[];
  art: ArtKind;
  /** Published affiliate destination for every visitor. null = not set yet. */
  affiliateUrl: string | null;
  /** Label for the partner retailer behind the link. */
  partnerLabel: string;
  featured?: boolean;
};

const PARTNER = "Partner retailer";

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
      { label: "Action", value: "Striker-fired" },
      { label: "Capacity", value: "15+1 standard" },
      { label: "Barrel", value: "4.02 in" },
    ],
    details: [
      { label: "Caliber", value: "9×19mm Parabellum" },
      { label: "Optic mount", value: "MOS slide cut with adapter plates" },
      { label: "Controls", value: "Ambidextrous slide stop, reversible mag catch" },
      { label: "Frame", value: "Polymer, no finger grooves" },
    ],
    platformNotes: [
      "Gen5 Marksman barrel and a flatter-feeling trigger than earlier generations.",
      "The MOS cut takes a red dot through adapter plates — bring your optic and we'll talk through plate fit.",
      "The size most people should handle first, then compare everything else against.",
    ],
    art: "pistol-compact",
    affiliateUrl: null,
    partnerLabel: PARTNER,
    featured: true,
  },
  {
    id: "glock-43x",
    name: "Glock 43X",
    brand: "Glock",
    category: "handguns",
    caliber: "9mm",
    summary:
      "Slimline frame with a full-length grip — a common first carry pistol for people with smaller hands.",
    specs: [
      { label: "Action", value: "Striker-fired" },
      { label: "Capacity", value: "10+1 standard" },
      { label: "Barrel", value: "3.41 in" },
    ],
    details: [
      { label: "Caliber", value: "9×19mm Parabellum" },
      { label: "Profile", value: "Slimline carry frame" },
      { label: "Optic mount", value: "Not cut — the 43X MOS variant is" },
      { label: "Use", value: "Concealed carry" },
    ],
    platformNotes: [
      "Roughly single-stack width with a full-length grip, so it carries thin and shoots bigger.",
      "Want an optic? Ask for the 43X MOS — it can be special-ordered.",
      "A good one to compare side by side with the P365 XL and Hellcat Pro.",
    ],
    art: "pistol-subcompact",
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
      { label: "Trigger", value: "Flat-blade from the factory" },
      { label: "Use", value: "Concealed carry" },
    ],
    platformNotes: [
      "Longer XL slide and grip than the original P365 for a fuller hold.",
      "Slide is cut for micro red dots on the RMSc footprint.",
      "One of the most-handled pistols at any carry counter.",
    ],
    art: "pistol-subcompact",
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
      "Built around a serialized fire-control unit, so the grip module and slide can change around it as your needs change.",
    specs: [
      { label: "Action", value: "Striker-fired" },
      { label: "Capacity", value: "17+1 standard" },
      { label: "Barrel", value: "3.9 in" },
    ],
    details: [
      { label: "Caliber", value: "9×19mm Parabellum" },
      { label: "Optic mount", value: "Optic-ready X-Series slide" },
      { label: "System", value: "Serialized fire-control unit" },
      { label: "Grip", value: "X-Series, high beavertail" },
    ],
    platformNotes: [
      "The serialized part is the fire-control unit — grips and slides swap around it.",
      "Shares its lineage with the U.S. Army's M17 and M18 service pistols.",
      "Full-size grip on a carry-length slide.",
    ],
    art: "pistol-compact",
    affiliateUrl: null,
    partnerLabel: PARTNER,
  },
  {
    id: "sw-shield-plus",
    name: "Smith & Wesson M&P9 Shield Plus",
    brand: "Smith & Wesson",
    category: "handguns",
    caliber: "9mm",
    summary:
      "Thin micro-compact carry pistol with a flat-face trigger and noticeably more capacity than the original Shield.",
    specs: [
      { label: "Action", value: "Striker-fired" },
      { label: "Capacity", value: "10+1 / 13+1" },
      { label: "Barrel", value: "3.1 in" },
    ],
    details: [
      { label: "Caliber", value: "9×19mm Parabellum" },
      { label: "Trigger", value: "Flat-face with tactile reset" },
      { label: "Optic mount", value: "Optics-ready variants available" },
      { label: "Use", value: "Concealed carry" },
    ],
    platformNotes: [
      "Ships with flush and extended magazines on most configurations.",
      "Thin enough for appendix or strong-side inside-the-waistband carry.",
      "Optics-ready versions can be special-ordered.",
    ],
    art: "pistol-subcompact",
    affiliateUrl: null,
    partnerLabel: PARTNER,
  },
  {
    id: "springfield-hellcat-pro",
    name: "Springfield Armory Hellcat Pro",
    brand: "Springfield Armory",
    category: "handguns",
    caliber: "9mm",
    summary:
      "A longer grip and slide than the standard Hellcat, which makes it easier to shoot well while staying carryable.",
    specs: [
      { label: "Action", value: "Striker-fired" },
      { label: "Capacity", value: "15+1 standard" },
      { label: "Barrel", value: "3.7 in" },
    ],
    details: [
      { label: "Caliber", value: "9×19mm Parabellum" },
      { label: "Optic mount", value: "OSP slide, micro red dot cut" },
      { label: "Sights", value: "U-Dot front sight" },
      { label: "Use", value: "Carry and range" },
    ],
    platformNotes: [
      "OSP slides are cut for micro red dots from the factory.",
      "Adaptive grip texture that holds without chewing through a shirt.",
      "Compare it against the P365 XL — similar size, different feel.",
    ],
    art: "pistol-compact",
    affiliateUrl: null,
    partnerLabel: PARTNER,
  },
  {
    id: "cz-shadow-2",
    name: "CZ Shadow 2",
    brand: "CZ",
    category: "handguns",
    caliber: "9mm",
    summary:
      "Heavy all-steel competition pistol. Not a carry gun — it's here because match shooters keep asking for it.",
    specs: [
      { label: "Action", value: "Hammer-fired SA/DA" },
      { label: "Capacity", value: "17+1 standard" },
      { label: "Barrel", value: "4.89 in" },
    ],
    details: [
      { label: "Caliber", value: "9×19mm Parabellum" },
      { label: "Frame", value: "All steel, roughly 46 oz unloaded" },
      { label: "Safety", value: "Ambidextrous manual safety" },
      { label: "Use", value: "USPSA / IDPA-style competition" },
    ],
    platformNotes: [
      "The weight soaks up recoil, which is the point on a match gun.",
      "Lineage runs straight back to the CZ 75.",
      "Usually a special order — call and we'll check distributor availability.",
    ],
    art: "pistol-competition",
    affiliateUrl: null,
    partnerLabel: PARTNER,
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
      { label: "Platform", value: "AR-15, direct impingement" },
      { label: "Barrel", value: "16 in CHF" },
      { label: "Rail", value: "15 in M-LOK" },
    ],
    details: [
      { label: "Caliber", value: "5.56×45mm NATO" },
      { label: "Gas system", value: "Mid-length" },
      { label: "Twist", value: "1:7" },
      { label: "Optic mount", value: "Continuous top Picatinny rail" },
    ],
    platformNotes: [
      "Cold hammer-forged, chrome-moly vanadium barrel.",
      "Free-floating 15-inch M-LOK rail with a continuous top rail for optics.",
      "Daniel Defense buttstock and pistol grip from the factory.",
    ],
    art: "rifle-ar",
    affiliateUrl: null,
    partnerLabel: PARTNER,
    featured: true,
  },
  {
    id: "sw-mp15-sport-3",
    name: "Smith & Wesson M&P15 Sport III",
    brand: "Smith & Wesson",
    category: "rifles",
    caliber: "5.56 NATO",
    summary:
      "The straightforward entry into the AR platform — optic-ready, M-LOK handguard, and nothing you have to replace on day one.",
    specs: [
      { label: "Platform", value: "AR-15, direct impingement" },
      { label: "Barrel", value: "16 in" },
      { label: "Rail", value: "M-LOK free-float" },
    ],
    details: [
      { label: "Caliber", value: "5.56×45mm NATO / .223 Rem" },
      { label: "Twist", value: "1:8" },
      { label: "Upper", value: "Flat-top with forward assist" },
      { label: "Optic mount", value: "Top Picatinny rail" },
    ],
    platformNotes: [
      "Free-float M-LOK handguard and an optic-ready flat-top.",
      "Forward assist and dust cover included.",
      "A no-surprises first rifle.",
    ],
    art: "rifle-ar",
    affiliateUrl: null,
    partnerLabel: PARTNER,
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
      { label: "Platform", value: "AR-15, direct impingement" },
      { label: "Barrel", value: "16.1 in" },
      { label: "Stock", value: "Six-position" },
    ],
    details: [
      { label: "Caliber", value: "5.56×45mm NATO" },
      { label: "Barrel", value: "Cold hammer-forged chrome-moly" },
      { label: "Twist", value: "1:8" },
      { label: "Optic mount", value: "Top Picatinny rail" },
    ],
    platformNotes: [
      "Cold hammer-forged barrel at an entry-level price point.",
      "Six-position collapsible stock adjusts to the shooter.",
      "Easy to upgrade later — handguards, triggers, optics.",
    ],
    art: "rifle-ar",
    affiliateUrl: null,
    partnerLabel: PARTNER,
  },
  {
    id: "ruger-10-22",
    name: "Ruger 10/22 Carbine",
    brand: "Ruger",
    category: "rifles",
    caliber: ".22 LR",
    summary:
      "In production since 1964 and still the rifle most first-time shooters learn on. Cheap to feed, endlessly customizable.",
    specs: [
      { label: "Action", value: "Semi-auto rimfire" },
      { label: "Capacity", value: "10-round rotary" },
      { label: "Barrel", value: "18.5 in" },
    ],
    details: [
      { label: "Caliber", value: ".22 Long Rifle" },
      { label: "Magazine", value: "Flush 10-round rotary" },
      { label: "Optic mount", value: "Scope base adapter included" },
      { label: "Use", value: "Training, plinking, small game" },
    ],
    platformNotes: [
      "In continuous production since 1964.",
      "The rotary magazine sits flush with the stock.",
      "Enormous aftermarket — stocks, barrels, triggers.",
    ],
    art: "rifle-rimfire",
    affiliateUrl: null,
    partnerLabel: PARTNER,
  },
  {
    id: "savage-110-tactical",
    name: "Savage 110 Tactical",
    brand: "Savage",
    category: "rifles",
    caliber: ".308 Win",
    summary:
      "Bolt-action precision rifle with Savage's adjustable AccuTrigger and an AccuFit stock you set to your own length of pull.",
    specs: [
      { label: "Action", value: "Bolt-action" },
      { label: "Trigger", value: "AccuTrigger" },
      { label: "Stock", value: "AccuFit" },
    ],
    details: [
      { label: "Caliber", value: ".308 Winchester" },
      { label: "Barrel", value: "Threaded heavy barrel" },
      { label: "Magazine", value: "Detachable box" },
      { label: "Optic mount", value: "One-piece Picatinny rail" },
    ],
    platformNotes: [
      "User-adjustable AccuTrigger.",
      "AccuFit inserts set length of pull and comb height.",
      "Ask us about scope and ring pairings for the rail.",
    ],
    art: "rifle-bolt",
    affiliateUrl: null,
    partnerLabel: PARTNER,
  },
  {
    id: "henry-golden-boy",
    name: "Henry Golden Boy",
    brand: "Henry",
    category: "rifles",
    caliber: ".22 LR",
    summary:
      "Lever-action rimfire with a polished Brasslite receiver and American walnut. The one people take off the rack just to look at.",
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
      "Octagonal barrel and polished Brasslite receiver.",
      "A popular gift and first rifle.",
    ],
    art: "rifle-lever",
    affiliateUrl: null,
    partnerLabel: PARTNER,
  },
  {
    id: "mossberg-500-field",
    name: "Mossberg 500 Field",
    brand: "Mossberg",
    category: "shotguns",
    caliber: "12 Gauge",
    summary:
      "Pump-action workhorse with the top-tang safety that works the same whichever hand you shoot with.",
    specs: [
      { label: "Action", value: "Pump-action" },
      { label: "Chamber", value: "3 in" },
      { label: "Barrel", value: "Vent-rib field" },
    ],
    details: [
      { label: "Gauge", value: "12 gauge" },
      { label: "Safety", value: "Top-tang, ambidextrous" },
      { label: "Operation", value: "Dual extractors, twin action bars" },
      { label: "Barrels", value: "Swap without tools" },
    ],
    platformNotes: [
      "Top-tang safety is the same for left- and right-handed shooters.",
      "Barrels swap without tools.",
      "Field, clays and home-defense configurations exist on the same platform.",
    ],
    art: "shotgun-pump",
    affiliateUrl: null,
    partnerLabel: PARTNER,
  },
  {
    id: "benelli-m4-tactical",
    name: "Benelli M4 Tactical",
    brand: "Benelli",
    category: "shotguns",
    caliber: "12 Gauge",
    summary:
      "Gas-operated semi-automatic built to run hard. Special order more often than not — ask and we'll check distributor availability.",
    specs: [
      { label: "Action", value: "Semi-auto, ARGO gas" },
      { label: "Chamber", value: "3 in" },
      { label: "Barrel", value: "18.5 in" },
    ],
    details: [
      { label: "Gauge", value: "12 gauge" },
      { label: "Sights", value: "Ghost-ring" },
      { label: "Optic mount", value: "Picatinny rail on receiver" },
      { label: "Service", value: "Adopted by the USMC as the M1014" },
    ],
    platformNotes: [
      "ARGO auto-regulating gas operation.",
      "Ghost-ring sights with a receiver rail for an optic.",
      "Frequently a special order — we'll check distributor availability.",
    ],
    art: "shotgun-semi",
    affiliateUrl: null,
    partnerLabel: PARTNER,
  },
  {
    id: "holosun-507c-x2",
    name: "Holosun 507C X2",
    brand: "Holosun",
    category: "optics",
    caliber: "—",
    summary:
      "Open-emitter pistol red dot with a selectable circle-dot reticle and solar backup. One of the most-fitted optics on the bench.",
    specs: [
      { label: "Type", value: "Open reflex" },
      { label: "Reticle", value: "2 MOA dot / 32 MOA circle" },
      { label: "Footprint", value: "RMR" },
    ],
    details: [
      { label: "Power", value: "Side-loading battery + solar failsafe" },
      { label: "Feature", value: "Shake Awake motion sensing" },
      { label: "Housing", value: "7075 aluminum" },
      { label: "Fits", value: "RMR-cut slides and plates" },
    ],
    platformNotes: [
      "Multi-reticle system: dot, circle, or both.",
      "Side-loading battery — no need to pull the optic to change it.",
      "Bring the slide in and we'll confirm footprint and plate fit.",
    ],
    art: "optic-reflex",
    affiliateUrl: null,
    partnerLabel: PARTNER,
    featured: true,
  },
  {
    id: "trijicon-rmr-type-2",
    name: "Trijicon RMR Type 2",
    brand: "Trijicon",
    category: "optics",
    caliber: "—",
    summary:
      "Forged aluminum housing designed to take abuse on a slide. The footprint much of the industry now cuts for.",
    specs: [
      { label: "Type", value: "Open reflex" },
      { label: "Reticle", value: "LED dot" },
      { label: "Footprint", value: "RMR (the original)" },
    ],
    details: [
      { label: "Housing", value: "Forged 7075-T6 aluminum" },
      { label: "Brightness", value: "Adjustable LED, manual and auto" },
      { label: "Fits", value: "RMR-cut slides and plates" },
      { label: "Use", value: "Duty and carry pistols" },
    ],
    platformNotes: [
      "Housing shape is designed to deflect impact away from the lens.",
      "The footprint many slide cuts are built around.",
      "Ask about dot size options when you order.",
    ],
    art: "optic-reflex",
    affiliateUrl: null,
    partnerLabel: PARTNER,
  },
  {
    id: "vortex-strike-eagle-1-6",
    name: "Vortex Strike Eagle 1-6x24",
    brand: "Vortex",
    category: "optics",
    caliber: "—",
    summary:
      "Low-power variable that works at 1× like a red dot and gets you to 6× when you need to identify something further out.",
    specs: [
      { label: "Type", value: "LPVO 1–6×24" },
      { label: "Tube", value: "30 mm" },
      { label: "Reticle", value: "Illuminated BDC" },
    ],
    details: [
      { label: "Focal plane", value: "Second focal plane" },
      { label: "Mount", value: "30 mm cantilever mount" },
      { label: "Warranty", value: "Vortex VIP lifetime" },
      { label: "Pairs with", value: "AR-15 / AR-10 flat-tops" },
    ],
    platformNotes: [
      "True 1× at the low end for both-eyes-open use.",
      "Illuminated BDC reticle in the second focal plane.",
      "Pairs naturally with the ARs on the rack.",
    ],
    art: "optic-lpvo",
    affiliateUrl: null,
    partnerLabel: PARTNER,
  },
  {
    id: "federal-american-eagle-9mm",
    name: "Federal American Eagle 9mm 115gr FMJ",
    brand: "Federal",
    category: "ammunition",
    caliber: "9mm",
    summary:
      "The box and bulk practice load that moves most. Clean enough for a long range session.",
    specs: [
      { label: "Bullet", value: "115 gr FMJ" },
      { label: "Use", value: "Target & practice" },
      { label: "Case", value: "Brass, reloadable" },
    ],
    details: [
      { label: "Caliber", value: "9mm Luger" },
      { label: "Primer", value: "Boxer" },
      { label: "Packaging", value: "Box and bulk" },
      { label: "Quantity", value: "Confirmed against live stock" },
    ],
    platformNotes: [
      "Brass-cased and boxer-primed.",
      "Our most common practice load request.",
      "Call for a live count before driving in for bulk.",
    ],
    art: "ammo-pistol",
    affiliateUrl: null,
    partnerLabel: PARTNER,
  },
  {
    id: "federal-hst-9mm",
    name: "Federal Premium HST 9mm 124gr",
    brand: "Federal",
    category: "ammunition",
    caliber: "9mm",
    summary:
      "Jacketed hollow point widely issued as a duty load. Worth running a box through the gun you actually carry.",
    specs: [
      { label: "Bullet", value: "124 gr JHP" },
      { label: "Use", value: "Defensive" },
      { label: "Line", value: "Federal Premium" },
    ],
    details: [
      { label: "Caliber", value: "9mm Luger" },
      { label: "Also offered", value: "147 gr" },
      { label: "Packaging", value: "Box" },
      { label: "Quantity", value: "Confirmed against live stock" },
    ],
    platformNotes: [
      "Widely issued as a law-enforcement duty load.",
      "Function-test it in your carry pistol before you rely on it.",
      "Also offered in 147 grain.",
    ],
    art: "ammo-pistol",
    affiliateUrl: null,
    partnerLabel: PARTNER,
  },
  {
    id: "winchester-m193-556",
    name: "Winchester USA 5.56 M193 55gr",
    brand: "Winchester",
    category: "ammunition",
    caliber: "5.56 NATO",
    summary: "M193-spec full metal jacket — the standard training load for AR platforms.",
    specs: [
      { label: "Bullet", value: "55 gr FMJ" },
      { label: "Spec", value: "M193" },
      { label: "Use", value: "Training" },
    ],
    details: [
      { label: "Caliber", value: "5.56×45mm NATO" },
      { label: "Case", value: "Brass, boxer-primed" },
      { label: "Chamber", value: "Confirm your rifle is chambered for 5.56" },
      { label: "Quantity", value: "Confirmed against live stock" },
    ],
    platformNotes: [
      "M193-spec 55-grain full metal jacket.",
      "Check your chamber marking before buying 5.56 for a .223-only rifle.",
      "Bulk quantities confirmed by phone.",
    ],
    art: "ammo-rifle",
    affiliateUrl: null,
    partnerLabel: PARTNER,
  },
  {
    id: "cci-mini-mag-22lr",
    name: "CCI Mini-Mag .22 LR 40gr",
    brand: "CCI",
    category: "ammunition",
    caliber: ".22 LR",
    summary: "The rimfire load most .22s are tested against. Reliable, consistent, everywhere.",
    specs: [
      { label: "Bullet", value: "40 gr CPRN" },
      { label: "Velocity", value: "1,235 fps" },
      { label: "Box", value: "100 rounds" },
    ],
    details: [
      { label: "Caliber", value: ".22 Long Rifle" },
      { label: "Bullet", value: "Copper-plated round nose" },
      { label: "Priming", value: "Rimfire" },
      { label: "Quantity", value: "Confirmed against live stock" },
    ],
    platformNotes: [
      "Copper plating cuts down on lead fouling.",
      "100-round flip-top box.",
      "Runs reliably in the 10/22 and most rimfire semi-autos.",
    ],
    art: "ammo-rimfire",
    affiliateUrl: null,
    partnerLabel: PARTNER,
  },
  {
    id: "hornady-frontier-556",
    name: "Hornady Frontier 5.56 M193 55gr",
    brand: "Hornady",
    category: "ammunition",
    caliber: "5.56 NATO",
    summary: "Hornady's practice line, produced to M193 specification for AR training.",
    specs: [
      { label: "Bullet", value: "55 gr FMJ" },
      { label: "Spec", value: "M193" },
      { label: "Use", value: "Training" },
    ],
    details: [
      { label: "Caliber", value: "5.56×45mm NATO" },
      { label: "Case", value: "Brass, boxer-primed" },
      { label: "Line", value: "Frontier" },
      { label: "Quantity", value: "Confirmed against live stock" },
    ],
    platformNotes: [
      "Produced to M193 specification.",
      "Brass-cased and boxer-primed.",
      "Pairs with any of the 5.56 rifles on the rack.",
    ],
    art: "ammo-rifle",
    affiliateUrl: null,
    partnerLabel: PARTNER,
  },
];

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
   Brands
   Typographic treatment only — no manufacturer logos are reproduced, and no
   partnership or dealer status is stated or implied. These are brands carried
   and special-ordered through distributors; the owner confirms the final list.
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
  maker: Maker;
  origin: string;
  since: string;
  knownFor: string;
  note: string;
  requests: string[];
  calibers: string[];
  categories: BrandCategory[];
  art: ArtKind;
};

export const FLAGSHIP_BRANDS: FlagshipBrand[] = [
  {
    id: "glock",
    name: "GLOCK",
    maker: "Glock",
    origin: "Deutsch-Wagram, Austria",
    since: "Founded 1963 · pistols since 1982",
    knownFor: "Polymer-framed, striker-fired pistols",
    note:
      "The pistol that reset the category. Gen5 refinements and MOS optic cuts mean a lot of carry conversations start here.",
    requests: ["G19 Gen5", "G43X", "G17", "G26"],
    calibers: ["9mm", ".40 S&W", ".45 ACP", "10mm"],
    categories: ["handguns"],
    art: "pistol-compact",
  },
  {
    id: "sig-sauer",
    name: "SIG SAUER",
    maker: "SIG Sauer",
    origin: "Newington, New Hampshire (U.S.)",
    since: "Swiss & German roots, 1750s–1850s",
    knownFor: "Modular pistols, rifles and optics",
    note:
      "The P320 became the U.S. Army's M17 and M18, and the P365 started the high-capacity micro-compact category.",
    requests: ["P365 XL", "P365X Macro", "P320", "P226"],
    calibers: ["9mm", ".380 ACP", "5.56 NATO", ".308 Win"],
    categories: ["handguns", "rifles", "optics"],
    art: "pistol-subcompact",
  },
  {
    id: "smith-wesson",
    name: "SMITH & WESSON",
    maker: "Smith & Wesson",
    origin: "Maryville, Tennessee (HQ)",
    since: "Founded 1852",
    knownFor: "M&P pistols and rifles, revolvers",
    note:
      "From the M&P Shield Plus for carry to the M&P15 as a first AR — and the revolvers that built the name.",
    requests: ["M&P9 Shield Plus", "M&P9 M2.0", "M&P15", "Model 686"],
    calibers: ["9mm", ".38 Special", ".357 Magnum", "5.56 NATO"],
    categories: ["handguns", "rifles"],
    art: "pistol-full",
  },
  {
    id: "ruger",
    name: "RUGER",
    maker: "Ruger",
    origin: "Southport, Connecticut (HQ) · plant in Prescott, AZ",
    since: "Founded 1949",
    knownFor: "Rimfire, ARs, revolvers, value pistols",
    note:
      "The 10/22 has taught more people to shoot than almost anything else, and part of Ruger's production runs out of Prescott, Arizona.",
    requests: ["10/22", "AR-556", "LCP MAX", "Security-9"],
    calibers: [".22 LR", "9mm", ".380 ACP", "5.56 NATO"],
    categories: ["handguns", "rifles"],
    art: "rifle-rimfire",
  },
  {
    id: "daniel-defense",
    name: "DANIEL DEFENSE",
    maker: "Daniel Defense",
    origin: "Black Creek, Georgia",
    since: "Founded 2000",
    knownFor: "Premium AR-15 rifles and rail systems",
    note:
      "Started out building rail systems before complete rifles — cold hammer-forged barrels throughout the line.",
    requests: ["DDM4 V7", "DDM4 MK18", "DD5 V4", "M4A1"],
    calibers: ["5.56 NATO", ".300 BLK", "7.62×51"],
    categories: ["rifles"],
    art: "rifle-ar",
  },
];

export type RosterBrand = {
  name: string;
  country: string;
  knownFor: string;
  categories: BrandCategory[];
  /** Matching maker in the sample catalog, if any. */
  maker?: Maker;
};

export const BRAND_ROSTER: RosterBrand[] = [
  { name: "CANIK", country: "Türkiye", knownFor: "Feature-rich striker pistols — TP9 and METE series", categories: ["handguns"] },
  { name: "FN", country: "Belgium", knownFor: "FN 509 and 545 pistols, SCAR rifles", categories: ["handguns", "rifles"] },
  { name: "TAURUS", country: "Brazil", knownFor: "G3 and GX4 pistols, revolvers", categories: ["handguns"] },
  { name: "KIMBER", country: "USA", knownFor: "1911s and the R7 Mako micro-compact", categories: ["handguns"] },
  { name: "AERO PRECISION", country: "USA", knownFor: "AR-15 and AR-10 uppers, lowers and builds", categories: ["rifles"] },
  { name: "VORTEX", country: "USA", knownFor: "Red dots, LPVOs and riflescopes, VIP warranty", categories: ["optics"], maker: "Vortex" },
  { name: "HOLOSUN", country: "USA", knownFor: "Red dots with solar failsafe and Shake Awake", categories: ["optics"], maker: "Holosun" },
  { name: "TRIJICON", country: "USA", knownFor: "RMR, ACOG and SRO optics", categories: ["optics"], maker: "Trijicon" },
  { name: "EOTECH", country: "USA", knownFor: "Holographic weapon sights and magnifiers", categories: ["optics"] },
  { name: "STREAMLIGHT", country: "USA", knownFor: "TLR weapon lights and handheld lights", categories: ["gear"] },
  { name: "MAGPUL", country: "USA", knownFor: "PMAG magazines, stocks and furniture", categories: ["gear"] },
  { name: "CZ", country: "Czech Republic", knownFor: "CZ 75 lineage, P-10 and Shadow 2", categories: ["handguns", "rifles"], maker: "CZ" },
  { name: "SPRINGFIELD", country: "USA", knownFor: "Hellcat, XD and 1911 pistols; SAINT rifles", categories: ["handguns", "rifles"], maker: "Springfield Armory" },
  { name: "MOSSBERG", country: "USA", knownFor: "500 and 590 pumps, 940 semi-auto", categories: ["shotguns", "rifles"], maker: "Mossberg" },
  { name: "BENELLI", country: "Italy", knownFor: "Inertia- and gas-driven semi-auto shotguns", categories: ["shotguns"], maker: "Benelli" },
  { name: "HENRY", country: "USA", knownFor: "Lever-action rifles", categories: ["rifles"], maker: "Henry" },
  { name: "SAVAGE", country: "USA", knownFor: "Bolt-action rifles with the AccuTrigger", categories: ["rifles"], maker: "Savage" },
  { name: "FEDERAL", country: "USA", knownFor: "American Eagle practice and HST defensive loads", categories: ["ammunition"], maker: "Federal" },
  { name: "WINCHESTER", country: "USA", knownFor: "White Box practice ammunition", categories: ["ammunition"], maker: "Winchester" },
  { name: "CCI", country: "USA", knownFor: "Rimfire — Mini-Mag, Stinger, Blazer", categories: ["ammunition"], maker: "CCI" },
  { name: "HORNADY", country: "USA", knownFor: "Critical Defense, Frontier and match loads", categories: ["ammunition"], maker: "Hornady" },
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
