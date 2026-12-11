"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Check, Link as LinkIcon, Phone, X } from "lucide-react";
import { BUSINESS, CATALOG_NOTICE } from "@/lib/business";
import { CATEGORY_LABEL, type InventoryItem } from "@/data/showroom";
import ProductPhoto from "@/components/ui/ProductPhoto";
import { lockScroll, unlockScroll } from "@/components/SmoothScroll";
import { EASE } from "@/components/ui/Reveal";
import { useAffiliateUI } from "@/components/affiliate/AffiliateProvider";
import { PartnerButton, PartnerNote, counterHref } from "@/components/affiliate/ItemActions";

export default function ItemModal({ item, onClose }: { item: InventoryItem; onClose: () => void }) {
  const reduced = useReducedMotion();
  const { openManager, open: managerOpen } = useAffiliateUI();
  const isFirearm = item.category === "handguns" || item.category === "rifles" || item.category === "shotguns";

  useEffect(() => {
    lockScroll();
    return () => unlockScroll();
  }, []);

  // Escape closes only the top layer — the affiliate manager sits above this modal.
  useEffect(() => {
    if (managerOpen) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, managerOpen]);

  return createPortal(
    <div
      className="fixed inset-0 z-[75] flex items-end justify-center sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="item-title"
    >
      <motion.button
        type="button"
        aria-label="Close details"
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-black/75 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />
      <motion.div
        className="relative grid max-h-[92svh] w-full max-w-[1080px] overflow-hidden rounded-t-2xl border border-line-brass bg-carbon shadow-[0_40px_120px_-30px_rgba(249,115,22,0.35)] sm:rounded-2xl lg:grid-cols-[1.05fr_1fr]"
        initial={{ opacity: 0, y: reduced ? 0 : 48, scale: reduced ? 1 : 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: reduced ? 0 : 32, scale: reduced ? 1 : 0.98 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <div className="relative min-h-[260px] overflow-hidden border-b border-line-bone sm:min-h-[340px] lg:border-b-0 lg:border-r">
          <ProductPhoto
            photo={item.photo}
            alt={`${item.name} — real photo`}
            sizes="(max-width: 1024px) 100vw, 540px"
            hoverZoom={false}
            priority
            className="absolute inset-0 h-full w-full"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-obsidian/20" />
          <div className="absolute left-5 top-5 flex flex-wrap gap-2">
            <span className="tag tag-brass !bg-obsidian/70">{CATEGORY_LABEL[item.category]}</span>
            {item.caliber !== "—" && <span className="tag tag-bone !bg-obsidian/70 !text-bone">{item.caliber}</span>}
          </div>
          <p className="mono absolute bottom-4 left-5 right-5 text-[9.5px] uppercase leading-relaxed tracking-[0.16em] text-bone/85">
            {item.photo.source === "store" ? (
              <a href={item.photo.post} target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:underline">
                Photo: the store&apos;s own post · @smd_gunsnammo
              </a>
            ) : (
              <a href="/credits" className="underline-offset-2 hover:underline">
                Photo: {item.photo.author ?? "licensed"} · see credits
              </a>
            )}
          </p>
        </div>

        <div data-lenis-prevent className="thin-scroll overflow-y-auto p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="mono text-[10.5px] uppercase tracking-[0.2em] text-brass-bright">{item.brand}</p>
              <h2 id="item-title" className="display mt-2 text-[clamp(2.2rem,4.4vw,3.4rem)] text-bone">
                {item.name}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-line-bone p-2 text-sand transition-colors hover:border-line-blaze hover:text-blaze-bright"
              aria-label="Close"
              autoFocus
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="tag tag-blaze">Call for price</span>
            <span className="tag tag-bone">Confirm availability in store</span>
          </div>

          <p className="mt-5 text-[14.5px] leading-relaxed text-sand">{item.summary}</p>

          <h3 className="mono mt-7 text-[10px] uppercase tracking-[0.22em] text-brass-bright">
            Caliber, mount &amp; platform
          </h3>
          <dl className="mt-3 divide-y divide-line-bone rounded-lg border border-line-bone">
            {[...item.details, ...item.specs].map((row) => (
              <div key={`${row.label}-${row.value}`} className="flex justify-between gap-6 px-4 py-2.5">
                <dt className="text-[12.5px] text-sand">{row.label}</dt>
                <dd className="mono text-right text-[12px] text-bone">{row.value}</dd>
              </div>
            ))}
          </dl>

          <h3 className="mono mt-7 text-[10px] uppercase tracking-[0.22em] text-brass-bright">Platform notes</h3>
          <ul className="mt-3 space-y-2.5">
            {item.platformNotes.map((note) => (
              <li key={note} className="flex gap-2.5 text-[13.5px] leading-relaxed text-bone">
                <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-blaze-bright" aria-hidden="true" />
                {note}
              </li>
            ))}
          </ul>

          <div className="mt-8 grid gap-2 sm:grid-cols-2">
            <PartnerButton item={item} className="w-full" />
            <Link href={counterHref(item)} onClick={onClose} className="btn btn-ghost arrow-glide w-full">
              Request at Counter
            </Link>
          </div>
          <a
            href={BUSINESS.phoneHref}
            className="btn mt-2 w-full border border-line-bone text-bone hover:border-line-blaze hover:text-blaze-bright"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" /> Call for availability · {BUSINESS.phoneDisplay}
          </a>

          <div className="mt-4 space-y-2">
            <PartnerNote item={item} />
            {isFirearm && (
              <p className="mono text-[10.5px] leading-relaxed text-sand">
                Firearms ordered from a partner retailer ship to a licensed dealer — name SMD GUNS &amp; AMMO as
                your FFL and complete the transfer in person.
              </p>
            )}
            <p className="mono text-[10.5px] leading-relaxed text-sand">{CATALOG_NOTICE}</p>
          </div>

          <button
            type="button"
            onClick={() => openManager(item.id)}
            className="mono mt-6 inline-flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.16em] text-sand transition-colors hover:text-blaze-bright"
          >
            <LinkIcon className="h-3 w-3" aria-hidden="true" /> Owner: set this item&apos;s partner link
          </button>
        </div>
      </motion.div>
    </div>,
    document.body,
  );
}
