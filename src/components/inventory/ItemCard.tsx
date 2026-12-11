"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CATEGORY_LABEL, type InventoryItem } from "@/data/showroom";
import Silhouette from "@/components/art/Silhouette";
import { CounterButton, PartnerButton } from "@/components/affiliate/ItemActions";

function ArtPanel({ item }: { item: InventoryItem }) {
  return (
    <>
      <div className="grid-schematic absolute inset-0 opacity-80" />
      <div
        className="absolute inset-x-[14%] bottom-[10%] h-[26%] rounded-[50%] opacity-70 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: "radial-gradient(closest-side, rgba(249,115,22,0.35), transparent)" }}
      />
      <Silhouette
        kind={item.art}
        className="absolute inset-[13%] h-[74%] w-[74%] drop-shadow-[0_16px_20px_rgba(0,0,0,0.55)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
      />
      <span className="tag tag-brass absolute left-3.5 top-3.5">{CATEGORY_LABEL[item.category]}</span>
      {item.caliber !== "—" && (
        <span className="tag tag-bone absolute right-3.5 top-3.5 !bg-obsidian/60">{item.caliber}</span>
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
        className="relative block aspect-[16/10] overflow-hidden border-b border-line-bone bg-carbon-2"
        aria-label={`View details for ${item.name}`}
      >
        <ArtPanel item={item} />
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
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line-bone bg-carbon-2">
        <ArtPanel item={item} />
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
