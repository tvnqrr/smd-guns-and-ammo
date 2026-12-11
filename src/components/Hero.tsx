"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { BUSINESS } from "@/lib/business";
import { IconArrow, IconInstagram, IconPhone, IconStar, IconTransfer } from "./Brand";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * HERO MEDIA — swap these two lines to drop in the owner's own footage.
 *
 * Currently a royalty-free placeholder clip (Pexels, indoor range) so the
 * layout can be reviewed. It is colour-graded in CSS to the obsidian/brass
 * palette, so almost any dark footage will slot in without re-tuning.
 * For a YouTube embed instead, replace the <video> with an <iframe> at the
 * same position — everything around it is independent of the media element.
 */
export const HERO_VIDEO = {
  src: "/media/hero-placeholder.mp4",
  poster: "/media/hero-poster.jpg",
  /** Set true once this is the store's own footage, to drop the caption. */
  isOwnFootage: false,
};

const HEADLINE = ["Precision, parts and", "paperwork — handled", "at the counter."];

function MaskedLine({ text, delay }: { text: string; delay: number }) {
  return (
    <span className="line-mask">
      <motion.span
        className="block"
        initial={{ y: "110%", clipPath: "inset(0 0 100% 0)" }}
        animate={{ y: "0%", clipPath: "inset(0 0 -10% 0)" }}
        transition={{ duration: 1.1, delay, ease: EASE }}
      >
        {text}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "18%"]);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, reduced ? 1 : 1.18]);
  const mediaBlur = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 7]);
  const mediaFilter = useTransform(
    mediaBlur,
    (b) => `grayscale(0.82) contrast(1.22) brightness(0.52) blur(${b}px)`,
  );
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "-16%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, reduced ? 1 : 0]);
  const bloom = useTransform(scrollYProgress, [0, 0.6], [1, reduced ? 1 : 0.2]);
  const veil = useTransform(scrollYProgress, [0, 1], [0.72, reduced ? 0.72 : 0.94]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative isolate min-h-[100svh] overflow-hidden bg-obsidian pt-32 pb-16 sm:pt-40 lg:min-h-[112svh]"
    >
      {/* Scroll-scrubbed video plate */}
      <motion.div
        style={{ y: mediaY, scale: mediaScale, filter: mediaFilter }}
        className="absolute inset-0 -z-20 will-change-transform"
      >
        <video
          className="h-full w-full object-cover"
          src={HERO_VIDEO.src}
          poster={HERO_VIDEO.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
        />
      </motion.div>

      {/* Obsidian veil, deepening as you scroll */}
      <motion.div
        style={{ opacity: veil }}
        className="absolute inset-0 -z-10 bg-gradient-to-b from-obsidian/80 via-obsidian/75 to-obsidian"
      />
      <div className="precision-grid absolute inset-0 -z-10 opacity-70" />

      {/* Brass light bloom */}
      <motion.div
        style={{ opacity: bloom }}
        className="absolute -right-[18%] top-[4%] -z-10 h-[560px] w-[560px] rounded-full blur-[130px]"
      >
        <div
          className="h-full w-full rounded-full"
          style={{ background: "radial-gradient(circle, rgba(217,119,6,0.34), transparent 68%)" }}
        />
      </motion.div>
      <motion.div
        style={{ opacity: bloom }}
        className="absolute -left-[12%] bottom-[-10%] -z-10 h-[440px] w-[440px] rounded-full blur-[140px]"
      >
        <div
          className="h-full w-full rounded-full"
          style={{ background: "radial-gradient(circle, rgba(180,83,9,0.26), transparent 70%)" }}
        />
      </motion.div>

      <motion.div
        style={{ y: contentY, opacity: fade }}
        className="mx-auto flex max-w-[1320px] flex-col px-5 sm:px-7"
      >
        <motion.div
          className="flex flex-wrap items-center gap-2.5"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
        >
          <a
            href={BUSINESS.googleUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="brass-lift brass-lift-inv font-mono-spec flex items-center gap-2 rounded-full border border-hairline-inv bg-black/35 px-3.5 py-2 text-[10px] uppercase tracking-[0.16em] text-ink-inv backdrop-blur-md"
          >
            <IconStar className="h-3.5 w-3.5 text-amber" />
            {BUSINESS.rating} ★ Rated ({BUSINESS.reviewCount} Reviews)
            <span className="hidden text-hairline-inv-strong sm:inline" aria-hidden="true">
              •
            </span>
            <span className="hidden text-ink-inv-soft sm:inline">Goodyear, AZ</span>
          </a>
          <a
            href={BUSINESS.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="brass-lift brass-lift-inv font-mono-spec flex items-center gap-2 rounded-full border border-hairline-inv bg-black/35 px-3.5 py-2 text-[10px] uppercase tracking-[0.16em] text-ink-inv-soft backdrop-blur-md"
          >
            <IconInstagram className="h-3.5 w-3.5" />
            {BUSINESS.instagramHandle}
          </a>
        </motion.div>

        <h1 className="font-display mt-9 max-w-[17ch] text-[clamp(2.5rem,8.2vw,6.1rem)] leading-[0.96] text-ink-inv">
          {HEADLINE.map((line, i) => (
            <MaskedLine key={line} text={line} delay={0.28 + i * 0.12} />
          ))}
        </h1>

        <motion.p
          className="mt-7 max-w-[54ch] text-[15.5px] leading-relaxed text-ink-inv-soft sm:text-base"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.72, ease: EASE }}
        >
          A licensed firearms retailer on South Bullard Avenue serving Goodyear and
          the West Valley. Firearms and ammunition across the counter, optics fitted
          to your platform, FFL transfers processed in house — and the time to talk
          it through before you buy anything.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.84, ease: EASE }}
        >
          <a
            href="#inventory"
            className="arrow-glide magnetic group flex items-center justify-between gap-5 rounded-full bg-ink-inv px-6 py-4 text-sm font-medium text-obsidian transition-colors hover:bg-brass-bright hover:text-white sm:justify-start"
          >
            <span className="flex items-center gap-2.5">
              <IconTransfer className="h-4 w-4" />
              Browse the showroom
            </span>
            <IconArrow className="glide h-4 w-4" />
          </a>
          <a
            href={BUSINESS.phoneHref}
            className="font-mono-spec magnetic flex items-center justify-between gap-4 rounded-full border border-hairline-inv bg-black/25 px-6 py-4 text-sm text-ink-inv backdrop-blur-md transition-colors hover:border-brass-bright hover:text-brass-bright sm:justify-start"
          >
            <span className="flex items-center gap-2.5">
              <IconPhone className="h-4 w-4" />
              {BUSINESS.phoneDisplay}
            </span>
          </a>
        </motion.div>

        <motion.dl
          className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-hairline-inv bg-white/[0.06] sm:mt-20 lg:grid-cols-4"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.96, ease: EASE }}
        >
          {[
            { k: "Storefront", v: "3673 S Bullard Ave #122" },
            { k: "Weekday hours", v: "10:00 AM – 6:00 PM" },
            { k: "Saturday", v: "10:00 AM – 3:00 PM" },
            { k: "Transfers", v: "Inbound & outbound FFL" },
          ].map((item) => (
            <div key={item.k} className="bg-obsidian/85 px-5 py-5 backdrop-blur-sm">
              <dt className="font-mono-spec text-[9.5px] uppercase tracking-[0.2em] text-brass-bright">
                {item.k}
              </dt>
              <dd className="font-mono-spec mt-2 text-[12.5px] leading-snug text-ink-inv">
                {item.v}
              </dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>

      {/* Honest caption on the placeholder footage */}
      {!HERO_VIDEO.isOwnFootage && (
        <motion.p
          style={{ opacity: fade }}
          className="font-mono-spec pointer-events-none absolute bottom-5 right-5 z-10 hidden text-[9px] uppercase tracking-[0.2em] text-ink-inv-soft/45 sm:block"
        >
          Placeholder footage
        </motion.p>
      )}
    </section>
  );
}
