"use client";

import Link from "next/link";
import { ArrowUpRight, Lock, MessageSquareText } from "lucide-react";
import type { InventoryItem } from "@/data/showroom";
import {
  affiliateStore,
  effectiveLabel,
  effectiveUrl,
  linkSource,
  useAffiliateState,
} from "@/lib/affiliateStore";

export function counterHref(item: InventoryItem) {
  return `/services?item=${encodeURIComponent(item.id)}#brief`;
}

/** "Order via Partner Link" — only live when a link is published or set in this browser. */
export function PartnerButton({
  item,
  className = "",
  compact = false,
}: {
  item: InventoryItem;
  className?: string;
  compact?: boolean;
}) {
  const state = useAffiliateState();
  const url = effectiveUrl(state, item);
  const source = linkSource(state, item);
  const label = effectiveLabel(state, item);

  if (!url) {
    return (
      <span
        aria-disabled="true"
        title="The store hasn't published a partner link for this item yet."
        className={`btn btn-ghost cursor-not-allowed !border-line-bone opacity-55 hover:!translate-y-0 hover:!text-bone ${
          compact ? "!px-3 !py-2.5 !text-[12px]" : ""
        } ${className}`}
      >
        <Lock className="h-3.5 w-3.5" aria-hidden="true" />
        Partner link pending
      </span>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="sponsored noopener noreferrer"
      onClick={() => affiliateStore.recordClick(item.id)}
      className={`btn btn-blaze arrow-glide ${compact ? "!px-3 !py-2.5 !text-[12px]" : ""} ${className}`}
      aria-label={`Order ${item.name} via partner link (${label}), opens in a new tab`}
    >
      Order via Partner Link
      {source === "demo" && <span className="tag !border-obsidian/30 !text-obsidian">Demo</span>}
      <ArrowUpRight className="glide glide-up h-4 w-4" aria-hidden="true" />
    </a>
  );
}

export function CounterButton({
  item,
  className = "",
  compact = false,
  label = "Inquire at Counter",
}: {
  item: InventoryItem;
  className?: string;
  compact?: boolean;
  label?: string;
}) {
  return (
    <Link
      href={counterHref(item)}
      className={`btn btn-ghost arrow-glide ${compact ? "!px-3 !py-2.5 !text-[12px]" : ""} ${className}`}
    >
      <MessageSquareText className="h-3.5 w-3.5" aria-hidden="true" />
      {label}
    </Link>
  );
}

export function PartnerNote({ item }: { item: InventoryItem }) {
  const state = useAffiliateState();
  const source = linkSource(state, item);
  const label = effectiveLabel(state, item);
  const text: Record<typeof source, string> = {
    none: "No partner link published for this item yet — call or inquire at the counter.",
    catalog: `Partner link: ${label}. Opens the retailer's site in a new tab.`,
    browser: `Partner link: ${label} — set in this browser only, visitors won't see it until it's published.`,
    demo: "Demo link — points at a reserved example address, not a real retailer.",
  };
  return <p className="mono text-[10.5px] leading-relaxed tracking-[0.04em] text-sand">{text[source]}</p>;
}
