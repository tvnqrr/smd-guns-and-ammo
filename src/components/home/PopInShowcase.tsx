"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Navigation } from "lucide-react";
import { BUSINESS, DEPARTMENTS } from "@/lib/business";
import { HOURS_SUMMARY } from "@/lib/hours";
import { FEATURED_ITEMS } from "@/data/showroom";
import { ParallaxImage } from "@/components/motion/Scroll";
import { STORE_PHOTOS } from "@/data/media";
import { DepartmentGlyph } from "@/components/ui/Icons";
import StatusBadge from "@/components/ui/StatusBadge";
import { SectionHead, popInGroup, popInItem, popInItemReduced } from "@/components/ui/Reveal";
import { FeatureCard } from "@/components/inventory/ItemCard";

/**
 * The bottom-up pop-in: showroom showcase, storefront card and featured
 * counter cards rise together (y 64 → 0, scale 0.96 → 1) as the lower half of
 * the home page comes into view.
 */
export default function PopInShowcase() {
  const reduced = useReducedMotion();
  const item = reduced ? popInItemReduced : popInItem;

  return (
    <section className="relative clip-x bg-obsidian py-24 sm:py-32">
      <div className="grid-schematic pointer-events-none absolute inset-0 opacity-70" />
      <div className="wrap relative">
        <SectionHead
          eyebrow="The Goodyear showroom"
          title={
            <>
              Handle it before <span className="text-blaze-grad">you buy it.</span>
            </>
          }
          intro="Five departments behind one counter on South Bullard Avenue. Look through the sample catalog here, then come in and get it in your hands."
        />

        <motion.div
          variants={popInGroup}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: "some" }}
          className="mt-14 grid gap-5 lg:grid-cols-12"
        >
          {/* Showroom showcase */}
          <motion.article
            variants={item}
            className="tactile ticks relative overflow-hidden rounded-xl border border-line-brass bg-carbon p-7 sm:p-9 lg:col-span-7"
          >
            <ParallaxImage
              src={STORE_PHOTOS["ak-wall"].src}
              alt=""
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="pointer-events-none !absolute inset-0 opacity-25"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-carbon via-carbon/85 to-carbon/40" />
            <div className="relative">
              <p className="mono text-[10px] uppercase tracking-[0.22em] text-brass-bright">Showroom showcase</p>
              <h3 className="display mt-4 text-[clamp(2.4rem,5vw,3.8rem)] text-bone">
                Five desks, one counter.
              </h3>
              <ul className="mt-7 divide-y divide-line-bone border-y border-line-bone">
                {DEPARTMENTS.map((d) => (
                  <li key={d.id}>
                    <Link
                      href={`/services#${d.id}`}
                      className="arrow-glide group flex items-center gap-4 py-3.5"
                    >
                      <span className="mono w-6 text-[10px] text-sand">{d.index}</span>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-line-brass text-brass-bright transition-colors group-hover:border-line-blaze group-hover:text-blaze-bright">
                        <DepartmentGlyph icon={d.icon} className="h-4 w-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="sub block truncate text-[14.5px] text-bone">{d.name}</span>
                        <span className="mt-0.5 hidden truncate text-[12.5px] text-sand sm:block">{d.blurb}</span>
                      </span>
                      <ArrowRight className="glide h-4 w-4 shrink-0 text-sand group-hover:text-blaze-bright" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>

          {/* Storefront visit card */}
          <motion.article
            variants={item}
            className="tactile relative flex flex-col overflow-hidden rounded-xl border border-line-brass bg-carbon lg:col-span-5"
          >
            <div className="relative h-56 overflow-hidden border-b border-line-bone">
              <ParallaxImage
                src={STORE_PHOTOS["colt-el-gallo"].src}
                alt="The SMD GUNS & AMMO shirt with the Bullard Avenue address, under an engraved Colt"
                sizes="(max-width: 1024px) 100vw, 40vw"
                position="35% 40%"
                strength={40}
                className="!absolute inset-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-carbon via-transparent to-transparent" />
              <p className="mono absolute bottom-3 left-4 text-[9.5px] uppercase tracking-[0.16em] text-bone/85">
                The store&apos;s photo · 3673 S Bullard Ave
              </p>
            </div>
            <div className="flex flex-1 flex-col p-7">
              <p className="mono text-[10px] uppercase tracking-[0.22em] text-brass-bright">Storefront visit</p>
              <p className="sub mt-3 text-[19px] leading-snug text-bone">{BUSINESS.addressOneLine}</p>
              <div className="mt-4">
                <StatusBadge />
              </div>
              <dl className="mt-5 space-y-2">
                {HOURS_SUMMARY.map((row) => (
                  <div key={row.label} className="flex justify-between gap-4 text-[13px]">
                    <dt className="text-sand">{row.label}</dt>
                    <dd className="mono text-bone">{row.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-auto flex flex-col gap-2 pt-7 sm:flex-row">
                <Link href="/visit" className="btn btn-blaze arrow-glide flex-1">
                  Plan your visit <ArrowRight className="glide h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={BUSINESS.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost arrow-glide flex-1"
                >
                  <Navigation className="h-3.5 w-3.5" aria-hidden="true" /> Directions
                  <ArrowUpRight className="glide glide-up h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.article>

          {/* Featured counter inventory */}
          <motion.div
            variants={item}
            className="flex flex-col gap-3 pt-6 sm:flex-row sm:items-end sm:justify-between lg:col-span-12"
          >
            <div>
              <p className="mono text-[10px] uppercase tracking-[0.22em] text-brass-bright">Featured at the counter</p>
              <p className="sub mt-2 text-[22px] text-bone">From the sample showroom catalog</p>
            </div>
            <Link href="/inventory" className="arrow-glide inline-flex items-center gap-2 text-[13px] font-semibold text-blaze-bright">
              Browse all inventory <ArrowRight className="glide h-4 w-4" aria-hidden="true" />
            </Link>
          </motion.div>

          {FEATURED_ITEMS.map((featured) => (
            <motion.div key={featured.id} variants={item} className="sm:col-span-1 lg:col-span-3">
              <FeatureCard item={featured} />
            </motion.div>
          ))}
        </motion.div>

        <p className="mono mt-6 text-[10.5px] leading-relaxed text-sand">
          Sample catalog — availability changes daily and is confirmed by phone. No prices are listed and
          nothing is sold online.
        </p>
      </div>
    </section>
  );
}
