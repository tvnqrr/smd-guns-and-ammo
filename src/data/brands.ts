/**
 * Brands carried and special-ordered through distributors.
 *
 * Presented as typographic wordmarks only — no brand logos are reproduced and
 * nothing here claims a partnership, authorised-dealer status or an exclusive.
 * The owner confirms the final list; availability is always checked in store.
 *
 * Every line of `note` below is a plain, publicly-known fact about the maker.
 */

export type BrandStory = {
  id: string;
  name: string;
  /** Short line under the wordmark in the pinned panel. */
  kicker: string;
  /** Factual, non-promotional description of what the maker is known for. */
  note: string;
  specs: { label: string; value: string }[];
  image: string;
};

const img = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=72`;

/** Pinned scroll panels — the five makers people ask for by name. */
export const BRAND_STORIES: BrandStory[] = [
  {
    id: "glock",
    name: "GLOCK",
    kicker: "Deutsch-Wagram, Austria",
    note:
      "The polymer-framed, striker-fired pistol that reset the category in 1982. Gen5 refinements and MOS optic cuts mean most of the case starts here for a reason.",
    specs: [
      { label: "Known for", value: "Striker-fired duty pistols" },
      { label: "In the case", value: "Gen5, MOS, Slimline" },
      { label: "Common calibers", value: "9mm, .45 ACP" },
    ],
    image: img("photo-1595590424283-b8f17842773f"),
  },
  {
    id: "sig-sauer",
    name: "SIG SAUER",
    kicker: "Newington, New Hampshire",
    note:
      "Built the P320 around a serialised fire-control unit so the gun adapts to the shooter, then shrank high capacity into the P365. Both lines sit on our counter.",
    specs: [
      { label: "Known for", value: "Modular fire-control units" },
      { label: "In the case", value: "P320, P365, P365 XL" },
      { label: "Common calibers", value: "9mm" },
    ],
    image: img("photo-1771537510532-e786ab266593"),
  },
  {
    id: "smith-wesson",
    name: "SMITH & WESSON",
    kicker: "Maryville, Tennessee · founded 1852",
    note:
      "One of the oldest names in American firearms, and still one of the broadest — the striker-fired M&P line, the AR-platform Sport rifles, and the revolvers that built the reputation.",
    specs: [
      { label: "Known for", value: "M&P pistols and revolvers" },
      { label: "In the case", value: "Shield Plus, M&P15 Sport" },
      { label: "Common calibers", value: "9mm, 5.56, .38 Spl" },
    ],
    image: img("photo-1595590426346-a9d0348d802f"),
  },
  {
    id: "ruger",
    name: "RUGER",
    kicker: "Southport, Connecticut · founded 1949",
    note:
      "American-made across the whole range. The 10/22 has been in production since 1964 and is still the rifle we hand most first-time shooters.",
    specs: [
      { label: "Known for", value: "10/22, AR-556, LCP" },
      { label: "In the case", value: "Rimfire and AR platforms" },
      { label: "Common calibers", value: ".22 LR, 5.56" },
    ],
    image: img("photo-1591123720164-de1348028a82"),
  },
  {
    id: "daniel-defense",
    name: "DANIEL DEFENSE",
    kicker: "Black Creek, Georgia",
    note:
      "Cold hammer-forged barrels and in-house rails and furniture. When somebody wants to feel the difference between a budget AR and a premium one, this is the rack we walk them to.",
    specs: [
      { label: "Known for", value: "Premium AR-15 platforms" },
      { label: "In the case", value: "DDM4 series" },
      { label: "Common calibers", value: "5.56 NATO" },
    ],
    image: img("photo-1788186824125-2c88a641f2d5"),
  },
];

/**
 * The marquee list. Wordmarks only. Carried or special-ordered through
 * distributors — the owner confirms the final list.
 */
export const BRAND_MARQUEE = [
  "GLOCK",
  "SIG SAUER",
  "SMITH & WESSON",
  "RUGER",
  "SPRINGFIELD ARMORY",
  "DANIEL DEFENSE",
  "BERETTA",
  "CZ",
  "MOSSBERG",
  "BENELLI",
  "HENRY",
  "SAVAGE",
  "WALTHER",
  "CANIK",
  "FN",
  "TAURUS",
  "KIMBER",
  "AERO PRECISION",
  "VORTEX",
  "HOLOSUN",
  "TRIJICON",
  "EOTECH",
  "MAGPUL",
  "STREAMLIGHT",
  "FEDERAL",
  "WINCHESTER",
  "HORNADY",
  "CCI",
] as const;
