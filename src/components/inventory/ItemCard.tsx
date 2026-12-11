"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CATEGORY_LABEL, type InventoryItem } from "@/data/showroom";
import ProductPhoto from "@/components/ui/ProductPhoto";
import { CounterButton, PartnerButton } from "@/components/affiliate/ItemActions";

function PhotoPanel({ item }: { item: InventoryItem }) {
  return (
    <>
      <ProductPhoto photo={item.photo} alt={`${item.name} — real photo`} className="absolute inset-0 h-full w-full" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/60 via-transparent to-obsidian/20" />
      <span className="tag tag-brass absolute left-3.5 top-3.5 !bg-obsidian/70 backdrop-blur-md">
        {CATEGORY_LABEL[item.category]}
      </span>
      {item.caliber !== "—" && (
        <span className="tag tag-bone absolute right-3.5 top-3.5 !bg-obsidian/70 !text-bone backdrop-blur-md">
          {item.caliber}
        </span>
      )}
      {item.photo.source === "store" && (
        <span className="mono absolute bottom-3 left-3.5 rounded-full bg-blaze-bright px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.16em] text-obsidian">
          The store&apos;s photo
        </span>
      )}
    </>
  );
}

export function SpecStrip({ item }: { item: InventoryItem }) {
  return (
    <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-md border border-line-bone bg-line-bone">
      {item.specs.map((spec) => (
        <div key={spec.label} className="bg-carbon px-2.5 py-2">
          <dt className="mono text-[8.5px] uppercase tracking-[0.16em] text-sand">{spec.label}</dt>
          <dd className="mt-1 truncate text-[11.5px] text-bone" title={spec.value}>
            {spec.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Grid card for /inventory — opens the detail modal. */
export function ItemCard({ item, onOpen }: { item: InventoryItem; onOpen: () => void }) {
  return (
    <article className="tactile group flex h-full flex-col overflow-hidden rounded-xl border border-line-bone bg-carbon">
      <button
        type="button"
        onClick={onOpen}
        className="relative block aspect-[4/3] overflow-hidden border-b border-line-bone"
        aria-label={`View details for ${item.name}`}
      >
        <PhotoPanel item={item} />
      </button>
      <div className="flex flex-1 flex-col p-5">
        <p className="mono text-[10px] uppercase tracking-[0.18em] text-brass-bright">{item.brand}</p>
        <h3 className="sub mt-1.5 text-[17px] leading-snug text-bone">
          <button type="button" onClick={onOpen} className="text-left transition-colors hover:text-blaze-bright">
            {item.name}
          </button>
        </h3>
        <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-sand">{item.summary}</p>
        <div className="mt-4">
          <SpecStrip item={item} />
        </div>
        <div className="mt-4 flex items-center justify-between">
          <span className="mono text-[11px] uppercase tracking-[0.14em] text-blaze-bright">Call for price</span>
          <span className="mono text-[10px] uppercase tracking-[0.14em] text-sand">In store</span>
        </div>
        <div className="mt-auto pt-4">
          <div className="grid gap-2 border-t border-line-bone pt-4">
            <PartnerButton item={item} compact className="w-full" />
            <CounterButton item={item} compact className="w-full" />
          </div>
        </div>
      </div>
    </article>
  );
}

/** Compact feature card for the home page — links into the catalog. */
export function FeatureCard({ item }: { item: InventoryItem }) {
  return (
    <Link
      href={`/inventory?item=${item.id}`}
      className="tactile group flex h-full flex-col overflow-hidden rounded-xl border border-line-brass bg-carbon"
    >
      <div className="relative aspect-[4/3] overflow-hidden border-b border-line-bone">
        <PhotoPanel item={item} />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="mono text-[10px] uppercase tracking-[0.18em] text-brass-bright">{item.brand}</p>
        <h3 className="sub mt-1.5 text-[16px] leading-snug text-bone">{item.name}</h3>
        <div className="mt-auto flex items-center justify-between pt-5">
          <span className="mono text-[10.5px] uppercase tracking-[0.14em] text-blaze-bright">Call for price</span>
          <span className="arrow-glide inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-bone group-hover:text-blaze-bright">
            Details <ArrowRight className="glide h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}
