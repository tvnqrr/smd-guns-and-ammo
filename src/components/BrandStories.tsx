"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { BRAND_STORIES, type BrandStory } from "@/data/brands";
import { IconArrow } from "./Brand";
import { SectionLabel } from "./Reveal";

const TOTAL = BRAND_STORIES.length;

/** Scroll-linked input ranges must stay inside [0, 1]. */
const clamp = (v: number) => Math.min(1, Math.max(0, v));

function Panel({
  brand,
  index,
  progress,
  reduced,
}: {
  brand: BrandStory;
  index: number;
  progress: MotionValue<number>;
  reduced: boolean | null;
}) {
  const start = index / TOTAL;
  const end = (index + 1) / TOTAL;
  const pad = 0.5 / TOTAL;

  // Framer's accelerated scroll path turns these into Web Animations offsets,
  // which must stay inside [0, 1] and never decrease — so every point below is
  // clamped. The first panel is already on screen when the section pins, and
  // the last one holds until the section scrolls away.
  const inPoints =
    index === 0 ? [0, 0.001] : [clamp(start - pad), clamp(start + pad * 0.35)];
  const outPoints =
    index === TOTAL - 1
      ? [0.999, 1]
      : [clamp(end - pad * 0.35), clamp(end + pad)];

  const isFirst = index === 0;
  const isLast = index === TOTAL - 1;
  const range = [inPoints[0], inPoints[1], outPoints[0], outPoints[1]];

  // The first panel is already showing when the section pins, and the last one
  // stays up until the whole section scrolls away — so their outer edges hold.
  const opacity = useTransform(progress, range, [
    isFirst ? 1 : 0,
    1,
    1,
    isLast ? 1 : 0,
  ]);
  const y = useTransform(
    progress,
    range,
    reduced
      ? ["0%", "0%", "0%", "0%"]
      : [isFirst ? "0%" : "14%", "0%", "0%", isLast ? "0%" : "-14%"],
  );
  const imageScale = useTransform(
    progress,
    [clamp(start - pad), clamp(end + pad)],
    reduced ? [1, 1] : [1.16, 1],
  );

  return (
    <motion.div
      style={{ opacity }}
      className="absolute inset-0 flex items-center"
      aria-hidden={undefined}
    >
      <div className="mx-auto grid w-full max-w-[1320px] gap-5 px-5 sm:gap-8 sm:px-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center lg:gap-16">
        <motion.div style={{ y }} className="order-2 lg:order-1">
          <span className="font-mono-spec text-[10px] uppercase tracking-[0.26em] text-brass-bright">
            {String(index + 1).padStart(2, "0")} / {String(TOTAL).padStart(2, "0")}
          </span>

          <h3 className="font-display mt-3 text-[clamp(2rem,6.4vw,4.6rem)] sm:mt-5 leading-[0.95] text-ink-inv">
            {brand.name}
          </h3>
          <p className="font-mono-spec mt-3 text-[11px] uppercase tracking-[0.18em] text-ink-inv-soft">
            {brand.kicker}
          </p>

          <p className="mt-4 max-w-[48ch] text-[14.5px] leading-relaxed text-ink-inv-soft sm:mt-6 sm:text-[15.5px]">
            {brand.note}
          </p>

          <dl className="mt-8 hidden gap-px overflow-hidden rounded-xl border border-hairline-inv bg-white/[0.07] sm:grid sm:grid-cols-3">
            {brand.specs.map((spec) => (
              <div key={spec.label} className="bg-obsidian/90 px-4 py-4">
                <dt className="font-mono-spec text-[9px] uppercase tracking-[0.2em] text-brass-bright">
                  {spec.label}
                </dt>
                <dd className="mt-2 text-[12.5px] leading-snug text-ink-inv">{spec.value}</dd>
              </div>
            ))}
          </dl>

          <a
            href="#inventory"
            className="arrow-glide font-mono-spec mt-6 inline-flex sm:mt-8 items-center gap-2.5 rounded-full border border-hairline-inv px-5 py-3 text-[11px] uppercase tracking-[0.16em] text-ink-inv transition-colors hover:border-brass-bright hover:text-brass-bright"
          >
            See it in the showroom
            <IconArrow className="glide h-3.5 w-3.5" />
          </a>
        </motion.div>

        <div className="media-zoom order-1 relative aspect-[16/9] overflow-hidden rounded-2xl border border-hairline-inv sm:aspect-[4/3] lg:order-2 lg:aspect-[5/4]">
          <motion.div style={{ scale: imageScale }} className="absolute inset-0">
            <Image
              src={brand.image}
              alt={`Representative stock photograph for the ${brand.name} section`}
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover opacity-80"
            />
          </motion.div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent" />
          <span className="font-mono-spec absolute bottom-4 left-4 rounded-full border border-white/20 bg-black/40 px-2.5 py-1 text-[9px] uppercase tracking-[0.18em] text-white/80 backdrop-blur-md">
            Stock photography
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function BrandStories() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const railScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      ref={ref}
      id="brands"
      className="relative scroll-mt-28 bg-obsidian"
      style={{ height: `${TOTAL * 100}vh` }}
      aria-label="Brands we are asked for by name"
    >
      <div className="sticky top-0 flex h-screen flex-col overflow-hidden">
        <div className="precision-grid absolute inset-0 opacity-60" />
        <div
          className="pointer-events-none absolute -right-[14%] top-[10%] h-[520px] w-[520px] rounded-full blur-[150px]"
          style={{ background: "radial-gradient(circle, rgba(180,83,9,0.22), transparent 70%)" }}
        />

        {/* Section header */}
        <div className="relative mx-auto w-full max-w-[1320px] px-5 pt-24 sm:px-7 sm:pt-28">
          <SectionLabel tone="dark">Asked for by name</SectionLabel>
        </div>

        {/* Pinned panels */}
        <div className="relative flex-1">
          {BRAND_STORIES.map((brand, i) => (
            <Panel
              key={brand.id}
              brand={brand}
              index={i}
              progress={scrollYProgress}
              reduced={reduced}
            />
          ))}
        </div>

        {/* Progress rail */}
        <div className="relative mx-auto w-full max-w-[1320px] px-5 pb-10 sm:px-7">
          <div className="h-px w-full overflow-hidden bg-white/10">
            <motion.div
              style={{ scaleX: railScale, transformOrigin: "left" }}
              className="h-full w-full bg-brass-bright"
            />
          </div>
          <p className="font-mono-spec mt-4 text-[9.5px] uppercase tracking-[0.2em] text-ink-inv-soft/60">
            Brands carried and special-ordered — not an exhaustive list, and not a
            statement of dealer status. Ask at the counter.
          </p>
        </div>
      </div>
    </section>
  );
}
