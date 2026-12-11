"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight, ArrowUpRight, Star } from "lucide-react";
import { BUSINESS, SERVICE_AREA } from "@/lib/business";
import { findItem, type InventoryItem } from "@/data/showroom";
import Silhouette from "@/components/art/Silhouette";
import { BallisticsGrid, Ridge, TopoLines } from "@/components/art/Backdrops";
import { EASE } from "@/components/ui/Reveal";

const SPOTLIGHT = ["glock-19-gen5-mos", "dd-ddm4-v7", "holosun-507c-x2"]
  .map((id) => findItem(id))
  .filter((item): item is InventoryItem => Boolean(item));

const CYCLE_MS = 4600;
const LINES = ["Goodyear's", "firearms", "counter."];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const sunY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, 190]);
  const ridgeY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, 70]);
  const caseY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, -50]);
  const copyY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, 80]);

  useEffect(() => {
    if (reduced) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % SPOTLIGHT.length), CYCLE_MS);
    return () => window.clearTimeout(id);
  }, [index, reduced]);

  const item = SPOTLIGHT[index];
  const telemetry = [
    item.caliber === "—" ? item.specs[2] : { label: "Caliber", value: item.caliber },
    item.specs[0],
    item.specs[1],
  ];

  return (
    <section ref={ref} className="relative clip-x bg-obsidian">
      <TopoLines className="pointer-events-none absolute inset-0 h-full w-full" />
      <motion.div
        style={{ y: sunY }}
        className="pointer-events-none absolute -right-[18%] top-[2%] h-[720px] w-[720px] sm:-right-[10%]"
        aria-hidden="true"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(249,115,22,0.5) 0%, rgba(234,88,12,0.24) 30%, rgba(245,158,11,0.08) 52%, transparent 70%)",
          }}
        />
      </motion.div>

      <div className="wrap relative grid gap-12 pb-32 pt-14 sm:pt-20 lg:grid-cols-12 lg:gap-10 lg:pb-40 lg:pt-24">
        <motion.div style={{ y: copyY }} className="lg:col-span-7">
          <motion.span
            className="eyebrow"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            Licensed firearms retailer · Goodyear, Arizona
          </motion.span>

          <h1 className="display mt-6 text-[clamp(4.1rem,12.4vw,10.6rem)] leading-[0.84] lg:text-[clamp(4.5rem,8.2vw,9rem)]">
            {LINES.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.05em]">
                <motion.span
                  className={`block ${i === LINES.length - 1 ? "text-blaze-grad" : "text-bone"}`}
                  initial={{ y: reduced ? 0 : "105%", opacity: reduced ? 0 : 1 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 1, delay: 0.1 + i * 0.09, ease: EASE }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="mt-7 max-w-[54ch] text-[16.5px] leading-relaxed text-sand"
            initial={{ opacity: 0, y: reduced ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease: EASE }}
          >
            Firearms, ammunition, optics and in-house FFL transfers on South Bullard Avenue — for
            Goodyear and the whole West Valley. Handle it, compare it, and talk it through at the
            counter before you buy anything.
          </motion.p>

          <motion.div
            className="mt-9 flex flex-col gap-3 sm:flex-row"
            initial={{ opacity: 0, y: reduced ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55, ease: EASE }}
          >
            <Link href="/inventory" className="btn btn-blaze magnetic arrow-glide !px-6 !py-4 !text-[14px]">
              Explore Showroom Inventory
              <ArrowRight className="glide h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/services#brief" className="btn btn-ghost magnetic arrow-glide !px-6 !py-4 !text-[14px]">
              FFL Transfer &amp; Brief
              <ArrowRight className="glide h-4 w-4" aria-hidden="true" />
            </Link>
          </motion.div>

          <motion.div
            className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            <a
              href={BUSINESS.googleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="arrow-glide inline-flex items-center gap-2 text-[13px] text-bone hover:text-blaze-bright"
            >
              <span className="flex gap-0.5" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-brass-bright text-brass-bright" />
                ))}
              </span>
              <span className="mono">
                {BUSINESS.rating} · {BUSINESS.reviewCount} Google reviews
              </span>
              <ArrowUpRight className="glide glide-up h-3.5 w-3.5 text-sand" aria-hidden="true" />
            </a>
            <p className="mono text-[10px] uppercase tracking-[0.16em] text-sand">
              Serving {SERVICE_AREA.join(" · ")}
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: caseY }}
          className="lg:col-span-5"
          initial={{ opacity: 0, scale: reduced ? 1 : 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: EASE }}
        >
          <div className="ticks clip-x relative rounded-xl border border-line-brass bg-carbon/85 backdrop-blur-sm">
            <BallisticsGrid className="pointer-events-none absolute inset-0 h-full w-full opacity-70" />
            <div className="relative flex items-center justify-between border-b border-line-bone px-5 py-3.5">
              <span className="mono text-[10px] uppercase tracking-[0.22em] text-brass-bright">
                Counter spotlight
              </span>
              <span className="mono text-[10px] tracking-[0.18em] text-sand">
                {String(index + 1).padStart(2, "0")} / {String(SPOTLIGHT.length).padStart(2, "0")}
              </span>
            </div>

            <div className="relative h-[230px] sm:h-[290px]">
              <div
                className="absolute inset-x-[10%] bottom-5 h-16 rounded-[50%]"
                style={{ background: "radial-gradient(closest-side, rgba(249,115,22,0.42), transparent)" }}
              />
              {/* Crossfade (not "wait") so the art always matches the label below it. */}
              <AnimatePresence initial={false}>
                <motion.div
                  key={item.id}
                  className="absolute inset-0 flex items-center justify-center px-7"
                  initial={{ opacity: 0, x: reduced ? 0 : 44 }}
                  animate={{ opacity: 1, x: 0, transition: { duration: 0.6, delay: 0.12, ease: EASE } }}
                  exit={{ opacity: 0, x: reduced ? 0 : -44, transition: { duration: 0.22, ease: "easeIn" } }}
                >
                  <Silhouette
                    kind={item.art}
                    label={`${item.name} technical silhouette`}
                    className="h-full max-h-[210px] w-full drop-shadow-[0_24px_28px_rgba(0,0,0,0.6)]"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="relative grid grid-cols-3 border-y border-line-bone">
              {telemetry.map((t) => (
                <div key={t.label} className="border-r border-line-bone px-4 py-3 last:border-r-0">
                  <p className="mono text-[9px] uppercase tracking-[0.2em] text-sand">{t.label}</p>
                  <p className="mono mt-1.5 truncate text-[12px] text-bone">{t.value}</p>
                </div>
              ))}
            </div>

            <div className="relative flex items-end justify-between gap-4 px-5 py-4">
              <div className="min-w-0">
                <p className="mono text-[10px] uppercase tracking-[0.18em] text-brass-bright">{item.brand}</p>
                <p className="sub mt-1 truncate text-[17px] text-bone">{item.name}</p>
              </div>
              <Link
                href={`/inventory?item=${item.id}`}
                className="btn btn-ghost arrow-glide shrink-0 !px-3.5 !py-2.5 !text-[12px]"
              >
                View
                <ArrowRight className="glide h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="relative flex gap-1.5 px-5 pb-4">
              {SPOTLIGHT.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Show ${s.name}`}
                  aria-pressed={i === index}
                  className="h-1.5 flex-1 overflow-hidden rounded-full bg-line-bone-strong"
                >
                  {i === index && (
                    <motion.span
                      key={`${s.id}-${index}`}
                      className="block h-full origin-left bg-blaze-bright"
                      initial={{ scaleX: reduced ? 1 : 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: reduced ? 0 : CYCLE_MS / 1000, ease: "linear" }}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div style={{ y: ridgeY }} className="pointer-events-none absolute inset-x-0 -bottom-px">
        <Ridge className="block h-16 w-full sm:h-24" fill="#14110E" />
      </motion.div>
    </section>
  );
}
