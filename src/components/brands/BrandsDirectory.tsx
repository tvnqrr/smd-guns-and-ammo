"use client";

import { useState } from "react";
import Link from "next/link";
import { LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Search } from "lucide-react";
import {
  BRAND_CATEGORY_LABEL,
  BRAND_FILTERS,
  BRAND_ROSTER,
  FLAGSHIP_BRANDS,
  type BrandCategory,
} from "@/data/showroom";
import { RevealImage } from "@/components/motion/Scroll";
import { Reveal } from "@/components/ui/Reveal";

type FilterId = "all" | BrandCategory;

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

function inventoryHref(maker: string) {
  return `/inventory?maker=${encodeURIComponent(maker)}`;
}

export default function BrandsDirectory() {
  const reduced = useReducedMotion();
  const [filter, setFilter] = useState<FilterId>("all");
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const matches = (name: string, knownFor: string, categories: BrandCategory[]) =>
    (filter === "all" || categories.includes(filter)) &&
    (!q || `${name} ${knownFor}`.toLowerCase().includes(q));

  const flagship = FLAGSHIP_BRANDS.filter((b) => matches(b.name, b.knownFor, b.categories));
  // Small, static lists — recomputed per render, no memoization needed.
  const roster = BRAND_ROSTER.filter((b) => matches(b.name, b.knownFor, b.categories)).sort((a, b) =>
    a.name.localeCompare(b.name),
  );

  const groupMap = new Map<string, typeof roster>();
  for (const brand of roster) {
    const letter = brand.name[0];
    groupMap.set(letter, [...(groupMap.get(letter) ?? []), brand]);
  }
  const groups = [...groupMap.entries()];
  const present = new Set(groups.map(([letter]) => letter));

  return (
    <>
      {/* Controls + jump index */}
      <section className="relative bg-obsidian pb-6" aria-label="Brand filters">
        <div className="wrap">
          <div className="rounded-xl border border-line-brass bg-carbon/90 p-4 sm:p-5">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
              <LayoutGroup id="brand-filters">
                <div className="no-scrollbar flex flex-1 gap-1 overflow-x-auto rounded-lg border border-line-bone bg-obsidian/60 p-1">
                  {BRAND_FILTERS.map((f) => {
                    const active = filter === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setFilter(f.id)}
                        className={`relative shrink-0 rounded-md px-3.5 py-2 text-[12.5px] font-medium transition-colors ${
                          active ? "text-obsidian" : "text-sand hover:text-bone"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="brand-filter"
                            className="absolute inset-0 rounded-md bg-blaze-bright"
                            transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }}
                          />
                        )}
                        <span className="relative">{f.label}</span>
                      </button>
                    );
                  })}
                </div>
              </LayoutGroup>
              <div className="relative lg:w-[300px]">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-sand" aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value.slice(0, 40))}
                  placeholder="Find a brand…"
                  aria-label="Find a brand"
                  className="field !pl-10"
                />
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-3 border-t border-line-bone pt-4 lg:flex-row lg:items-center lg:gap-6">
              <p className="mono shrink-0 text-[9.5px] uppercase tracking-[0.22em] text-brass-bright">Jump to</p>
              <div className="no-scrollbar flex gap-1.5 overflow-x-auto">
                {FLAGSHIP_BRANDS.map((b) => (
                  <a
                    key={b.id}
                    href={`#${b.id}`}
                    className="mono shrink-0 rounded-md border border-line-brass px-2.5 py-1.5 text-[10.5px] tracking-[0.08em] text-bone transition-colors hover:border-line-blaze hover:text-blaze-bright"
                  >
                    {b.name}
                  </a>
                ))}
              </div>
              <div className="no-scrollbar flex gap-0.5 overflow-x-auto lg:ml-auto">
                {LETTERS.map((letter) =>
                  present.has(letter) ? (
                    <a
                      key={letter}
                      href={`#letter-${letter}`}
                      className="mono flex h-7 w-7 shrink-0 items-center justify-center rounded text-[11px] text-bone transition-colors hover:bg-blaze-bright hover:text-obsidian"
                    >
                      {letter}
                    </a>
                  ) : (
                    <span
                      key={letter}
                      className="mono flex h-7 w-7 shrink-0 items-center justify-center text-[11px] text-sand/30"
                      aria-hidden="true"
                    >
                      {letter}
                    </span>
                  ),
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Flagship editorial cards — each in its own container */}
      <section className="relative bg-obsidian pb-24 pt-10" aria-labelledby="flagship-title">
        <div className="wrap">
          <div className="flex items-end justify-between gap-4">
            <h2 id="flagship-title" className="display text-[clamp(2.4rem,5vw,3.8rem)] text-bone">
              Flagship lines
            </h2>
            <span className="mono text-[10.5px] uppercase tracking-[0.18em] text-sand">
              {flagship.length} of {FLAGSHIP_BRANDS.length}
            </span>
          </div>

          <div className="mt-8 space-y-5">
            {flagship.map((b) => {
              const index = FLAGSHIP_BRANDS.indexOf(b);
              return (
                <Reveal key={b.id}>
                  <article
                    id={b.id}
                    className="tactile ticks grid scroll-mt-36 overflow-hidden rounded-xl border border-line-brass bg-carbon lg:grid-cols-12"
                  >
                    <div className="p-7 sm:p-10 lg:col-span-7">
                      <div className="flex items-center gap-3">
                        <span className="mono text-[10px] tracking-[0.22em] text-brass-bright">
                          FLAGSHIP {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="h-px flex-1 bg-line-bone" />
                      </div>
                      <h3 className="display mt-5 text-[clamp(3rem,7vw,5.6rem)] text-bone">{b.name}</h3>
                      <dl className="mt-5 grid gap-4 sm:grid-cols-2">
                        <div>
                          <dt className="mono text-[9.5px] uppercase tracking-[0.2em] text-sand">Origin</dt>
                          <dd className="mt-1.5 text-[13.5px] text-bone">{b.origin}</dd>
                        </div>
                        <div>
                          <dt className="mono text-[9.5px] uppercase tracking-[0.2em] text-sand">History</dt>
                          <dd className="mt-1.5 text-[13.5px] text-bone">{b.since}</dd>
                        </div>
                      </dl>
                      <p className="mt-6 max-w-[58ch] text-[15px] leading-relaxed text-sand">{b.note}</p>
                      <p className="mono mt-6 text-[9.5px] uppercase tracking-[0.2em] text-brass-bright">
                        Commonly asked for
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {b.requests.map((r) => (
                          <span key={r} className="rounded-md border border-line-bone px-2.5 py-1.5 text-[12px] text-bone">
                            {r}
                          </span>
                        ))}
                      </div>
                      <div className="mt-8 flex flex-col gap-2 sm:flex-row">
                        <Link href={inventoryHref(b.maker)} className="btn btn-blaze arrow-glide">
                          See it in the showroom <ArrowRight className="glide h-4 w-4" aria-hidden="true" />
                        </Link>
                        <Link href="/services?need=special-order#brief" className="btn btn-ghost arrow-glide">
                          Ask about a special order
                        </Link>
                      </div>
                    </div>
                    <div className="relative min-h-[300px] border-t border-line-bone bg-carbon-2 lg:col-span-5 lg:border-l lg:border-t-0">
                      <RevealImage
                        src={b.photo.src}
                        alt={`${b.name} — real photo`}
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        position={b.photo.position}
                        rounded={0}
                        className="absolute inset-0"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent" />
                      <div className="absolute inset-x-5 bottom-5 flex flex-wrap gap-1.5">
                        {b.calibers.map((c) => (
                          <span key={c} className="tag tag-brass !bg-obsidian/70">
                            {c}
                          </span>
                        ))}
                      </div>
                      <p className="mono absolute right-5 top-5 rounded-full bg-obsidian/70 px-2.5 py-1 text-[9px] uppercase tracking-[0.16em] text-bone backdrop-blur-md">
                        {b.photo.source === "store" ? "The store's photo" : "Licensed photo"}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
            {flagship.length === 0 && (
              <p className="rounded-xl border border-dashed border-line-bone px-6 py-10 text-center text-[14px] text-sand">
                No flagship line matches that filter.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Full roster */}
      <section className="sandstone relative py-24" aria-labelledby="roster-title">
        <div className="grid-schematic-ink pointer-events-none absolute inset-0" />
        <div className="wrap relative">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="eyebrow">Carried &amp; special-order roster</span>
              <h2 id="roster-title" className="display mt-5 text-[clamp(2.6rem,6vw,4.6rem)] text-charcoal">
                The full roster.
              </h2>
            </div>
            <p className="max-w-[52ch] text-[14px] leading-relaxed text-umber">
              Brands carried and special-ordered through distributors. Not an exhaustive list, and not a
              statement of dealer status or partnership — ask at the counter about anything not shown.
            </p>
          </div>

          <div className="mt-12 space-y-12">
            {groups.map(([letter, brands]) => (
              <div key={letter} id={`letter-${letter}`} className="grid scroll-mt-36 gap-5 lg:grid-cols-12">
                <div className="lg:col-span-2">
                  <p className="display text-[84px] leading-none text-blaze">{letter}</p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:col-span-10 xl:grid-cols-3">
                  {brands.map((brand) => (
                    <article
                      key={brand.name}
                      className="tactile flex flex-col rounded-xl border border-line-charcoal bg-[#FBF7F0] p-5"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="display text-[32px] text-charcoal">{brand.name}</h3>
                        <span className="mono mt-1.5 shrink-0 text-[9.5px] uppercase tracking-[0.16em] text-umber">
                          {brand.country}
                        </span>
                      </div>
                      <p className="mt-3 text-[13.5px] leading-relaxed text-umber">{brand.knownFor}</p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {brand.categories.map((c) => (
                          <span key={c} className="tag tag-ink">
                            {BRAND_CATEGORY_LABEL[c]}
                          </span>
                        ))}
                      </div>
                      {brand.maker && (
                        <Link
                          href={inventoryHref(brand.maker)}
                          className="arrow-glide mt-auto inline-flex items-center gap-1.5 pt-5 text-[12.5px] font-semibold text-blaze"
                        >
                          In the sample catalog <ArrowRight className="glide h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            ))}
            {groups.length === 0 && (
              <p className="rounded-xl border border-dashed border-line-charcoal px-6 py-10 text-center text-[14px] text-umber">
                No roster brand matches that filter. Call the counter and ask — special orders go through
                distributors.
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
