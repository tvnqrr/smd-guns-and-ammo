/**
 * Verified ground truth for SMD GUNS & AMMO.
 * Everything here comes from the store's Google Business Profile and Instagram.
 * Do not add prices, licence numbers, testimonials or customer names.
 */
export const BUSINESS = {
  name: "SMD GUNS & AMMO",
  shortName: "SMD",
  descriptor: "Licensed Firearms Retailer — West Valley, AZ",
  phoneDisplay: "(623) 398-9058",
  phoneHref: "tel:+16233989058",
  phoneRaw: "+1 623-398-9058",
  street: "3673 S Bullard Ave #122",
  city: "Goodyear",
  state: "AZ",
  zip: "85338",
  country: "United States",
  addressOneLine: "3673 S Bullard Ave #122, Goodyear, AZ 85338",
  /** Verified on the Google Business Profile — the only rating we show. */
  rating: "5.0",
  reviewCount: 33,
  googleUrl:
    "https://www.google.com/maps/place/SMD+GUNS+%26+AMMO/@33.4121286,-112.374504,947m/data=!3m2!1e3!4b1!4m6!3m5!1s0x872b3928246fb591:0x4c54bb1d737a19bc!8m2!3d33.4121286!4d-112.374504!16s%2Fg%2F11z3zqgbxk?entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=3673+S+Bullard+Ave+%23122%2C+Goodyear%2C+AZ+85338",
  mapEmbedUrl:
    "https://www.google.com/maps?q=SMD+GUNS+%26+AMMO,+3673+S+Bullard+Ave+%23122,+Goodyear,+AZ+85338&z=15&output=embed",
  instagramUrl: "https://www.instagram.com/smd_gunsnammo/",
  instagramHandle: "@smd_gunsnammo",
  timeZone: "America/Phoenix",
  lat: 33.4121286,
  lng: -112.374504,
} as const;

export const SERVICE_AREA = [
  "Goodyear",
  "Avondale",
  "Litchfield Park",
  "Buckeye",
  "Tolleson",
  "Surprise",
] as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Inventory", href: "/inventory" },
  { label: "Brands", href: "/brands" },
  { label: "Services", href: "/services" },
  { label: "Visit", href: "/visit" },
] as const;

export type DepartmentIcon = "store" | "package" | "shield" | "crosshair" | "users";

export type Department = {
  id: string;
  index: string;
  name: string;
  short: string;
  icon: DepartmentIcon;
  blurb: string;
  detail: string;
  categories: string[];
  turnaround: { label: string; value: string }[];
  checklist: string[];
};

export const DEPARTMENTS: Department[] = [
  {
    id: "firearms-showroom",
    index: "01",
    name: "Firearms Showroom & Special Orders",
    short: "Showroom",
    icon: "store",
    blurb:
      "Handguns, rifles, shotguns and optic-ready platforms on the counter — plus distributor sourcing for anything not in the case.",
    detail:
      "Come in, handle the platform, and compare it against the alternatives before you commit. If what you want is not on the shelf, we can place a special order through our distributors and keep you updated on allocation and arrival.",
    categories: [
      "Compact & full-size handguns",
      "Modern sporting rifles",
      "Precision & bolt-action rifles",
      "Pump and semi-auto shotguns",
      "Optic-ready / slide-cut platforms",
      "Rimfire trainers",
      "Distributor special orders",
    ],
    turnaround: [
      { label: "Special order", value: "Distributor availability checked in store" },
      { label: "Allocation items", value: "Waitlist confirmed by phone" },
      { label: "Inquiry response", value: "Same business day during open hours" },
    ],
    checklist: [
      "Valid government-issued photo ID",
      "Current Arizona address verification",
      "Federal background check completed in store",
      "No online checkout — pickup is in person",
    ],
  },
  {
    id: "ammunition",
    index: "02",
    name: "Ammunition & Range Supplies",
    short: "Ammunition",
    icon: "package",
    blurb:
      "Bulk and box target, defense, rimfire and rifle calibers, plus magazines and eye and ear protection for range day.",
    detail:
      "Stock moves, so call ahead or stop in for a live count on the caliber you need. We carry practice and defensive loads across the common pistol and rifle calibers, along with the magazines and protection that go with them.",
    categories: [
      "9mm target & defense",
      "5.56 / .223",
      ".308 / 7.62",
      ".22 LR and rimfire",
      ".45 ACP, .40 S&W, .380",
      "Bulk and box quantities",
      "Magazines & loaders",
      "Eye and ear protection",
    ],
    turnaround: [
      { label: "Availability check", value: "Call or ask at the counter" },
      { label: "Bulk quantities", value: "Confirmed against current stock" },
      { label: "Caliber not listed", value: "Submit an inquiry and we will look" },
    ],
    checklist: [
      "Valid government-issued photo ID",
      "Age requirements verified in store",
      "Quantities confirmed against live stock",
      "In-store purchase only",
    ],
  },
  {
    id: "ffl-transfers",
    index: "03",
    name: "FFL Transfers & Compliance Processing",
    short: "FFL Transfers",
    icon: "shield",
    blurb:
      "Inbound and outbound transfer intake, background check processing and status coordination with the sending dealer.",
    detail:
      "Buying from an online retailer or a dealer out of state? Have it shipped to us. We receive it, log it, run the background check and coordinate the handoff so you know exactly where your firearm is and what is needed at pickup.",
    categories: [
      "Inbound transfer intake",
      "Outbound transfer shipping",
      "Background check processing",
      "Shipment status coordination",
      "Private party processing",
      "Estate and collection transfers",
    ],
    turnaround: [
      { label: "Intake", value: "Logged on arrival during open hours" },
      { label: "Notification", value: "We contact you once it is processed" },
      { label: "Pickup", value: "In person, with ID and background check" },
    ],
    checklist: [
      "Valid government-issued photo ID",
      "Current Arizona address verification",
      "Sender's FFL details for inbound transfers",
      "Tracking or order reference, if you have it",
    ],
  },
  {
    id: "optics-accessories",
    index: "04",
    name: "Optics, Mounts & Accessories",
    short: "Optics & Gear",
    icon: "crosshair",
    blurb:
      "Red dots, LPVOs, weapon lights, holsters, cleaning kits and safe storage — matched to the platform you actually run.",
    detail:
      "The right optic depends on the gun, the mount height and what you use it for. Bring the platform in and we will talk through footprint, mounting options and what fits your setup before you spend anything.",
    categories: [
      "Red dot sights",
      "LPVOs and magnified optics",
      "Mounts & optic footprints",
      "Weapon lights",
      "Holsters & carry gear",
      "Cleaning kits & maintenance",
      "Safes & secure storage",
      "Slings and furniture",
    ],
    turnaround: [
      { label: "Fitment check", value: "Done in store against your platform" },
      { label: "Not in stock", value: "Special order through distributors" },
      { label: "Mounting questions", value: "Walked through at the counter" },
    ],
    checklist: [
      "Bring the firearm or know the exact model",
      "Note the optic footprint if you have one",
      "Valid photo ID for regulated accessories",
      "Fitment confirmed before purchase",
    ],
  },
  {
    id: "consultation",
    index: "05",
    name: "In-Store Consultation & First-Time Buyer Guidance",
    short: "Consultation",
    icon: "users",
    blurb:
      "Fitment, platform comparison and safe-handling orientation — unhurried, at the counter, with no pressure to buy.",
    detail:
      "First firearm, or first in a long while? Sit down with us. We go through grip and fitment, compare platforms side by side, and cover safe handling and storage so you leave understanding what you are carrying and why it suits you.",
    categories: [
      "First-time buyer walkthrough",
      "Grip & fitment assessment",
      "Platform comparison",
      "Safe-handling orientation",
      "Storage & securing advice",
      "Caliber selection guidance",
    ],
    turnaround: [
      { label: "Consultation", value: "Walk in or arrange a visit window" },
      { label: "Typical length", value: "As long as the questions take" },
      { label: "Obligation", value: "None — guidance comes first" },
    ],
    checklist: [
      "Valid government-issued photo ID",
      "Current Arizona address verification",
      "Questions written down, if it helps",
      "No purchase required to talk it through",
    ],
  },
];

export const PICKUP_CHECKLIST = [
  "Valid government-issued photo ID",
  "Current Arizona address verification",
  "Sender FFL details for inbound transfers",
] as const;

/** Shown wherever the catalog appears. Keep the wording plain. */
export const CATALOG_NOTICE =
  "Sample showroom & special-order catalog — not a live stock list. Confirm current counter availability by phone, and every firearm transfer is completed in person at the showroom.";
