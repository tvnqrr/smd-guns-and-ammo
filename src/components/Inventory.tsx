"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CALIBER_FILTERS,
  CATEGORY_FILTERS,
  EXAMPLE_AFFILIATE_URL,
  INVENTORY,
  INVENTORY_BRANDS,
  isAffiliateConfigured,
  type InventoryCategory,
  type InventoryItem,
} from "@/data/inventory";
import { BUSINESS } from "@/lib/business";
import { IconArrow, IconCheck, IconClose, IconPhone, IconTarget } from "./Brand";
import { Reveal, SectionLabel } from "./Reveal";
import Counter from "./Counter";

const EASE = [0.22, 1, 0.36, 1] as const;

function AffiliateAction({ item }: { item: InventoryItem }) {
  const configured = isAffiliateConfigured(item.affiliateUrl);
  const href = item.affiliateUrl ?? EXAMPLE_AFFILIATE_URL;

  return (
    <div className="flex flex-col gap-3">
      <a
        href={href}
        target="_blank"
        rel="sponsored noopener noreferrer"
        className="arrow-glide flex items-center justify-between gap-4 rounded-full bg-brass px-5 py-4 text-[13.5px] font-medium text-white transition-colors hover:bg-brass-bright"
      >
        Order through our affiliate link
        <IconArrow className="glide h-4 w-4" />
      </a>

      {!configured && (
        <p className="font-mono-spec rounded-lg border border-amber/30 bg-amber/[0.08] px-3.5 py-2.5 text-[10.5px] leading-relaxed text-amber">
          Example link — the store&rsquo;s affiliate destination for this item has
          not been set yet.
        </p>
      )}

      <a
        href={BUSINESS.phoneHref}
        className="font-mono-spec flex items-center justify-center gap-2.5 rounded-full border border-hairline-inv px-5 py-4 text-[13px] text-ink-inv transition-colors hover:border-brass-bright hover:text-brass-bright"
      >
        <IconPhone className="h-4 w-4" />
        Check availability — {BUSINESS.phoneDisplay}
      </a>
    </div>
  );
}

function DetailPanel({
  item,
  onClose,
}: {
  item: InventoryItem;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-6">
      <motion.button
        type="button"
        aria-label="Close product details"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-obsidian/80 backdrop-blur-sm"
      />

      <motion.div
        layoutId={`inv-card-${item.id}`}
        role="dialog"
        aria-modal="true"
        aria-label={item.name}
        transition={{ duration: 0.52, ease: EASE }}
        className="thin-scroll relative max-h-[92svh] w-full max-w-[940px] overflow-y-auto overflow-x-hidden rounded-t-2xl border border-hairline-inv bg-obsidian sm:rounded-2xl"
      >
        <div className="grid sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <motion.div
            layoutId={`inv-media-${item.id}`}
            transition={{ duration: 0.52, ease: EASE }}
            className="relative aspect-[16/11] overflow-hidden sm:aspect-auto sm:min-h-[460px]"
          >
            <Image
              src={item.image}
              alt={`Representative stock photograph of a ${item.category.slice(0, -1)}`}
              fill
              sizes="(max-width: 640px) 100vw, 470px"
              className="object-cover opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-obsidian/60" />
            <span className="font-mono-spec absolute bottom-4 left-4 rounded-full border border-white/20 bg-black/45 px-2.5 py-1 text-[9px] uppercase tracking-[0.18em] text-white/80 backdrop-blur-md">
              Stock photography
            </span>
          </motion.div>

          <div className="relative p-6 sm:p-8">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-hairline-inv text-ink-inv transition-colors hover:border-brass-bright hover:text-brass-bright"
            >
              <IconClose className="h-4 w-4" />
            </button>

            <span className="font-mono-spec text-[10px] uppercase tracking-[0.22em] text-brass-bright">
              {item.brand}
            </span>

            <motion.h3
              layoutId={`inv-title-${item.id}`}
              transition={{ duration: 0.52, ease: EASE }}
              className="font-display mt-3 max-w-[16ch] text-[clamp(1.4rem,3.6vw,2rem)] leading-[1.06] text-ink-inv"
            >
              {item.name}
            </motion.h3>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="font-mono-spec rounded-full border border-brass-bright/40 bg-brass/[0.12] px-3 py-1.5 text-[10.5px] uppercase tracking-[0.12em] text-brass-bright">
                {item.caliber === "—" ? "Optics & gear" : item.caliber}
              </span>
              <span className="font-mono-spec rounded-full border border-hairline-inv px-3 py-1.5 text-[10.5px] uppercase tracking-[0.12em] text-ink-inv-soft">
                Call for price
              </span>
            </div>

            <p className="mt-5 text-[14px] leading-relaxed text-ink-inv-soft">
              {item.summary}
            </p>

            <dl className="mt-6 divide-y divide-white/[0.08] overflow-hidden rounded-xl border border-hairline-inv">
              {item.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex flex-col gap-1 bg-white/[0.03] px-4 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                >
                  <dt className="font-mono-spec text-[10px] uppercase tracking-[0.18em] text-ink-inv-soft">
                    {spec.label}
                  </dt>
                  <dd className="text-right text-[12.5px] text-ink-inv sm:max-w-[62%]">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="font-mono-spec mt-5 flex items-start gap-2.5 text-[11px] leading-relaxed text-ink-inv-soft/75">
              <IconCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brass-bright" />
              Listings are what we carry and source, not a live stock count.
              Availability changes daily — confirm by phone or at the counter.
            </p>

            <div className="mt-6">
              <AffiliateAction item={item} />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function Inventory() {
  const [category, setCategory] = useState<InventoryCategory | "all">("all");
  const [caliber, setCaliber] = useState<string | null>(null);
  const [brand, setBrand] = useState<string | null>(null);
  const [open, setOpen] = useState<InventoryItem | null>(null);

  const visible = useMemo(
    () =>
      INVENTORY.filter(
        (i) =>
          (category === "all" || i.category === category) &&
          (!caliber || i.caliber === caliber) &&
          (!brand || i.brand === brand),
      ),
    [category, caliber, brand],
  );

  const clearAll = () => {
    setCategory("all");
    setCaliber(null);
    setBrand(null);
  };
  const anyFilter = category !== "all" || caliber !== null || brand !== null;

  return (
    <section id="inventory" className="relative scroll-mt-28 bg-slate-deep py-20 sm:py-28">
      <div className="precision-grid absolute inset-0 opacity-50" />

      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-7">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[48ch]">
            <Reveal>
              <SectionLabel tone="dark">The showroom</SectionLabel>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="font-display mt-6 text-[clamp(1.9rem,4.8vw,3.4rem)] leading-[1.02] text-ink-inv">
                What&rsquo;s on the counter.
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-5 text-[15px] leading-relaxed text-ink-inv-soft">
                Filter by category, caliber or maker, then open an item for the specs
                and the fastest way to get hold of it. No prices and no cart —
                regulated items are sold and transferred in person, and stock moves
                too fast to publish a number that would still be true tomorrow.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-hairline-inv bg-white/[0.07]">
              {[
                { k: "Listed", v: INVENTORY.length, suffix: "" },
                { k: "Makers", v: INVENTORY_BRANDS.length, suffix: "" },
                { k: "Calibers", v: CALIBER_FILTERS.length, suffix: "+" },
              ].map((stat) => (
                <div key={stat.k} className="bg-obsidian px-5 py-5 text-center sm:px-7">
                  <dd className="font-display text-[26px] leading-none text-brass-bright sm:text-[32px]">
                    <Counter to={stat.v} />
                    {stat.suffix}
                  </dd>
                  <dt className="font-mono-spec mt-2.5 text-[9px] uppercase tracking-[0.2em] text-ink-inv-soft">
                    {stat.k}
                  </dt>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* Filters */}
        <Reveal delay={0.08}>
          <div className="mt-12 flex flex-col gap-4 rounded-2xl border border-hairline-inv bg-obsidian/60 p-4 backdrop-blur-sm sm:p-5">
            <div className="flex flex-wrap gap-1.5">
              {CATEGORY_FILTERS.map((f) => {
                const active = category === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setCategory(f.id)}
                    aria-pressed={active}
                    className={`relative rounded-xl px-3.5 py-2.5 text-[12px] transition-colors sm:text-[12.5px] ${
                      active ? "text-obsidian" : "text-ink-inv-soft hover:text-ink-inv"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="inv-category-pill"
                        className="absolute inset-0 rounded-xl bg-brass-bright"
                        transition={{ type: "spring", stiffness: 380, damping: 34 }}
                      />
                    )}
                    <span className="relative hidden sm:inline">{f.label}</span>
                    <span className="relative sm:hidden">{f.short}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-3 border-t border-hairline-inv pt-4 sm:flex-row sm:items-center sm:gap-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono-spec text-[9px] uppercase tracking-[0.2em] text-brass-bright">
                  Caliber
                </span>
                {CALIBER_FILTERS.map((c) => {
                  const active = caliber === c;
                  return (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCaliber(active ? null : c)}
                      aria-pressed={active}
                      className={`font-mono-spec rounded-full border px-3 py-1.5 text-[10.5px] tracking-[0.06em] transition-colors ${
                        active
                          ? "border-brass-bright bg-brass/20 text-brass-bright"
                          : "border-hairline-inv text-ink-inv-soft hover:border-brass/50 hover:text-ink-inv"
                      }`}
                    >
                      {c}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-2 sm:ml-auto">
                <span className="font-mono-spec text-[9px] uppercase tracking-[0.2em] text-brass-bright">
                  Maker
                </span>
                <label className="sr-only" htmlFor="inv-brand">
                  Filter by maker
                </label>
                <select
                  id="inv-brand"
                  value={brand ?? ""}
                  onChange={(e) => setBrand(e.target.value || null)}
                  className="font-mono-spec rounded-full border border-hairline-inv bg-obsidian px-3.5 py-1.5 text-[10.5px] tracking-[0.06em] text-ink-inv-soft transition-colors hover:border-brass/50 focus:border-brass-bright focus:outline-none"
                >
                  <option value="">All makers</option>
                  {INVENTORY_BRANDS.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>

                {anyFilter && (
                  <button
                    type="button"
                    onClick={clearAll}
                    className="font-mono-spec rounded-full px-3 py-1.5 text-[10.5px] uppercase tracking-[0.14em] text-ink-inv-soft underline-offset-4 transition-colors hover:text-brass-bright hover:underline"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>
          </div>
        </Reveal>

        <p className="font-mono-spec mt-5 text-[10.5px] uppercase tracking-[0.18em] text-ink-inv-soft/70">
          Showing {visible.length} of {INVENTORY.length}
        </p>

        {/* Grid */}
        <motion.div
          layout
          className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((item, i) => (
              <motion.button
                key={item.id}
                type="button"
                layout
                layoutId={`inv-card-${item.id}`}
                onClick={() => setOpen(item)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                exit={{ opacity: 0, y: -12, transition: { duration: 0.2 } }}
                transition={{ duration: 0.55, delay: Math.min(i, 7) * 0.04, ease: EASE }}
                className="brass-lift brass-lift-inv media-zoom arrow-glide group flex flex-col overflow-hidden rounded-2xl border border-hairline-inv bg-obsidian text-left"
              >
                <motion.div
                  layoutId={`inv-media-${item.id}`}
                  transition={{ duration: 0.52, ease: EASE }}
                  className="relative aspect-[16/11] overflow-hidden"
                >
                  <Image
                    src={item.image}
                    alt={`Representative stock photograph of a ${item.category.slice(0, -1)}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                    className="object-cover opacity-85 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/10 to-transparent" />
                  <span className="font-mono-spec absolute left-4 top-4 rounded-full border border-white/20 bg-black/40 px-2.5 py-1 text-[9px] uppercase tracking-[0.16em] text-white/85 backdrop-blur-md">
                    {item.brand}
                  </span>
                  <span className="font-mono-spec absolute bottom-4 right-4 rounded-full border border-brass-bright/40 bg-black/50 px-2.5 py-1 text-[9.5px] tracking-[0.06em] text-brass-bright backdrop-blur-md">
                    {item.caliber === "—" ? "Gear" : item.caliber}
                  </span>
                </motion.div>

                <div className="flex flex-1 flex-col p-5">
                  <motion.h3
                    layoutId={`inv-title-${item.id}`}
                    transition={{ duration: 0.52, ease: EASE }}
                    className="font-display text-[15.5px] leading-snug text-ink-inv"
                  >
                    {item.name}
                  </motion.h3>
                  <p className="mt-2.5 line-clamp-3 flex-1 text-[12.5px] leading-relaxed text-ink-inv-soft">
                    {item.summary}
                  </p>
                  <span className="font-mono-spec mt-5 flex items-center justify-between gap-2 text-[9.5px] uppercase tracking-[0.18em] text-brass-bright">
                    View details
                    <IconArrow className="glide h-3.5 w-3.5" />
                  </span>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        {visible.length === 0 && (
          <div className="mt-6 flex flex-col items-center gap-4 rounded-2xl border border-dashed border-hairline-inv px-6 py-16 text-center">
            <IconTarget className="h-6 w-6 text-brass-bright" />
            <p className="max-w-[40ch] text-[14px] leading-relaxed text-ink-inv-soft">
              Nothing listed in that combination — which does not mean we cannot get
              it. Ask and we will check distributor availability.
            </p>
            <button
              type="button"
              onClick={clearAll}
              className="font-mono-spec rounded-full border border-hairline-inv px-5 py-3 text-[11px] uppercase tracking-[0.16em] text-ink-inv transition-colors hover:border-brass-bright hover:text-brass-bright"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* FTC-style affiliate disclosure */}
        <Reveal delay={0.06}>
          <p className="font-mono-spec mt-10 max-w-[76ch] rounded-xl border border-hairline-inv bg-obsidian/70 px-5 py-4 text-[10.5px] leading-relaxed text-ink-inv-soft/80">
            <span className="text-brass-bright">Affiliate disclosure — </span>
            some product links on this page are affiliate links. If you buy through
            one, SMD GUNS &amp; AMMO may earn a commission from that retailer at no
            extra cost to you. It does not change what we recommend at the counter.
            Nothing is sold or checked out on this site; all firearm and ammunition
            sales and transfers are completed in person in Goodyear.
          </p>
        </Reveal>
      </div>

      <AnimatePresence>
        {open && <DetailPanel item={open} onClose={() => setOpen(null)} />}
      </AnimatePresence>
    </section>
  );
}
