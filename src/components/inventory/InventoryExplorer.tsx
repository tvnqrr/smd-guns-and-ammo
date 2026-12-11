"use client";

import { Suspense, useCallback, useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { Info, Link as LinkIcon, Search, SlidersHorizontal, X } from "lucide-react";
import { CATALOG_NOTICE } from "@/lib/business";
import {
  CALIBER_FILTERS,
  CATEGORY_FILTERS,
  INVENTORY,
  MAKERS,
  findItem,
  type InventoryCategory,
} from "@/data/showroom";
import { useAffiliateUI } from "@/components/affiliate/AffiliateProvider";
import ParamsSync from "@/components/ui/ParamsSync";
import { EASE } from "@/components/ui/Reveal";
import { ItemCard } from "./ItemCard";
import ItemModal from "./ItemModal";

type CategoryId = "all" | InventoryCategory;

const CATEGORY_IDS = new Set<string>(CATEGORY_FILTERS.map((c) => c.id));
const MAKER_SET = new Set<string>(MAKERS);

const CATEGORY_COUNTS = INVENTORY.reduce<Record<string, number>>(
  (acc, item) => {
    acc[item.category] = (acc[item.category] ?? 0) + 1;
    acc.all += 1;
    return acc;
  },
  { all: 0 },
);

const MAKER_COUNTS = INVENTORY.reduce<Record<string, number>>((acc, item) => {
  acc[item.brand] = (acc[item.brand] ?? 0) + 1;
  return acc;
}, {});

export default function InventoryExplorer() {
  const reduced = useReducedMotion();
  const { openManager } = useAffiliateUI();
  const [category, setCategory] = useState<CategoryId>("all");
  const [calibers, setCalibers] = useState<string[]>([]);
  const [maker, setMaker] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const applyParams = useCallback((params: URLSearchParams) => {
    const m = params.get("maker");
    if (m && MAKER_SET.has(m)) setMaker(m);
    const c = params.get("category");
    if (c && CATEGORY_IDS.has(c)) setCategory(c as CategoryId);
    const q = params.get("q");
    if (q) setQuery(q.slice(0, 60));
    const id = params.get("item");
    if (findItem(id)) setSelectedId(id);
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return INVENTORY.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      if (calibers.length && !calibers.includes(item.caliber)) return false;
      if (maker !== "all" && item.brand !== maker) return false;
      if (!q) return true;
      return `${item.name} ${item.brand} ${item.caliber} ${item.summary}`.toLowerCase().includes(q);
    });
  }, [category, calibers, maker, query]);

  const filtersActive = category !== "all" || calibers.length > 0 || maker !== "all" || query.trim() !== "";
  const clearAll = () => {
    setCategory("all");
    setCalibers([]);
    setMaker("all");
    setQuery("");
  };
  const toggleCaliber = (c: string) =>
    setCalibers((prev) => (prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]));

  const selected = findItem(selectedId);
  const closeModal = useCallback(() => setSelectedId(null), []);

  return (
    <section className="relative bg-obsidian pb-24 pt-4" aria-label="Showroom inventory">
      <Suspense fallback={null}>
        <ParamsSync onParams={applyParams} />
      </Suspense>

      <div className="wrap">
        {/* Toolbar */}
        <div className="rounded-xl border border-line-brass bg-carbon/90 p-4 sm:p-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-sand" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value.slice(0, 60))}
                placeholder="Search by model, maker or caliber…"
                aria-label="Search the catalog"
                className="field !pl-10"
              />
            </div>
            <div className="flex items-center gap-2">
              {filtersActive && (
                <button type="button" onClick={clearAll} className="btn btn-ghost !px-3.5 !py-3 !text-[12px]">
                  <X className="h-3.5 w-3.5" aria-hidden="true" /> Clear filters
                </button>
              )}
              <button
                type="button"
                onClick={() => openManager()}
                className="btn btn-ghost !px-3.5 !py-3 !text-[12px]"
              >
                <LinkIcon className="h-3.5 w-3.5 text-brass-bright" aria-hidden="true" /> Owner Affiliate Manager
              </button>
            </div>
          </div>

          <LayoutGroup id="inventory-filters">
            <div className="no-scrollbar mt-4 flex gap-1 overflow-x-auto rounded-lg border border-line-bone bg-obsidian/60 p-1" role="tablist" aria-label="Category">
              {CATEGORY_FILTERS.map((c) => {
                const active = category === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(c.id)}
                    className={`relative shrink-0 rounded-md px-3.5 py-2 text-[12.5px] font-medium transition-colors ${
                      active ? "text-obsidian" : "text-sand hover:text-bone"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="inv-category"
                        className="absolute inset-0 rounded-md bg-blaze-bright"
                        transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="relative">
                      {c.label}
                      <span className={`mono ml-1.5 text-[10px] ${active ? "text-obsidian/70" : "text-sand/70"}`}>
                        {CATEGORY_COUNTS[c.id] ?? 0}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>

          <div className="mt-4 grid gap-4 lg:grid-cols-[auto_1fr] lg:items-start">
            <div>
              <p className="mono mb-2 flex items-center gap-1.5 text-[9.5px] uppercase tracking-[0.22em] text-brass-bright">
                <SlidersHorizontal className="h-3 w-3" aria-hidden="true" /> Caliber
              </p>
              <div className="flex flex-wrap gap-1.5">
                {CALIBER_FILTERS.map((c) => {
                  const active = calibers.includes(c);
                  return (
                    <button
                      key={c}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleCaliber(c)}
                      className={`mono rounded-md border px-2.5 py-1.5 text-[11px] transition-colors ${
                        active
                          ? "border-brass-bright bg-brass/15 text-brass-bright"
                          : "border-line-bone text-sand hover:border-line-brass hover:text-bone"
                      }`}
                    >
                      {c}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="min-w-0 lg:border-l lg:border-line-bone lg:pl-4">
              <p className="mono mb-2 text-[9.5px] uppercase tracking-[0.22em] text-brass-bright">
                Maker · {MAKERS.length}
              </p>
              <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1 lg:flex-wrap lg:overflow-visible">
                <button
                  type="button"
                  aria-pressed={maker === "all"}
                  onClick={() => setMaker("all")}
                  className={`shrink-0 rounded-md border px-2.5 py-1.5 text-[11.5px] transition-colors ${
                    maker === "all"
                      ? "border-blaze-bright bg-blaze/15 text-blaze-bright"
                      : "border-line-bone text-sand hover:border-line-brass hover:text-bone"
                  }`}
                >
                  All makers
                </button>
                {MAKERS.map((m) => {
                  const active = maker === m;
                  return (
                    <button
                      key={m}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setMaker(active ? "all" : m)}
                      className={`shrink-0 rounded-md border px-2.5 py-1.5 text-[11.5px] transition-colors ${
                        active
                          ? "border-blaze-bright bg-blaze/15 text-blaze-bright"
                          : "border-line-bone text-sand hover:border-line-brass hover:text-bone"
                      }`}
                    >
                      {m}
                      <span className="mono ml-1 text-[9.5px] opacity-60">{MAKER_COUNTS[m] ?? 0}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="mono text-[11px] uppercase tracking-[0.16em] text-sand" aria-live="polite">
            Showing <span className="text-bone">{results.length}</span> of {INVENTORY.length}
          </p>
          <p className="flex items-start gap-2 text-[12px] leading-relaxed text-sand sm:max-w-[70ch] sm:text-right">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brass-bright" aria-hidden="true" />
            {CATALOG_NOTICE}
          </p>
        </div>

        {results.length > 0 ? (
          <motion.div layout={!reduced} className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {results.map((item) => (
                <motion.div
                  key={item.id}
                  layout={!reduced}
                  initial={{ opacity: 0, y: reduced ? 0 : 56, scale: reduced ? 1 : 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: "some" }}
                  exit={{ opacity: 0, scale: reduced ? 1 : 0.96 }}
                  transition={{ duration: 0.45, ease: EASE }}
                >
                  <ItemCard item={item} onOpen={() => setSelectedId(item.id)} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="mt-6 rounded-xl border border-dashed border-line-brass bg-carbon/60 px-6 py-16 text-center">
            <p className="display text-[40px] text-bone">Nothing matches that.</p>
            <p className="mx-auto mt-3 max-w-[48ch] text-[14px] text-sand">
              This is a sample catalog, not the whole store. Call the counter — if it isn&apos;t on the
              shelf, it can often be special-ordered through distributors.
            </p>
            <button type="button" onClick={clearAll} className="btn btn-blaze mt-6">
              Clear filters
            </button>
          </div>
        )}

        <aside className="mt-12 grid gap-6 rounded-xl border border-line-bone bg-carbon/70 p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">Affiliate disclosure</p>
            <p className="sub mt-4 text-[20px] text-bone">Partner links, plainly.</p>
          </div>
          <div className="space-y-3 text-[13.5px] leading-relaxed text-sand lg:col-span-8">
            <p>
              Some items carry an &ldquo;Order via Partner Link&rdquo; button. Those are affiliate links:
              if you buy through one, SMD GUNS &amp; AMMO may earn a commission from the retailer at no
              extra cost to you. They open the retailer&apos;s site in a new tab and are marked
              rel=&ldquo;sponsored&rdquo;.
            </p>
            <p>
              This site has no cart and no checkout. Firearms bought from any online retailer ship to a
              licensed dealer and are transferred in person — you can name SMD GUNS &amp; AMMO as your FFL.
              Items without a published link say &ldquo;Partner link pending&rdquo;.
            </p>
          </div>
        </aside>
      </div>

      <AnimatePresence>
        {selected && <ItemModal key={selected.id} item={selected} onClose={closeModal} />}
      </AnimatePresence>
    </section>
  );
}
