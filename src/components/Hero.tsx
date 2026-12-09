"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { BUSINESS, HERO_IMAGE } from "@/lib/business";
import { IconArrow, IconInstagram, IconPhone, IconStar, IconTransfer } from "./Brand";

const EASE = [0.22, 1, 0.36, 1] as const;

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

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "16%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, reduced ? 1 : 1.12]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "-12%"]);
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, reduced ? 1 : 0.15]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative isolate min-h-[100svh] overflow-hidden bg-obsidian pt-32 pb-16 sm:pt-40 lg:min-h-[108svh]"
    >
      {/* Parallax photographic backdrop */}
      <motion.div
        style={{ y: imageY, scale: imageScale }}
        className="absolute inset-0 -z-20 will-change-transform"
      >
        <Image
          src={HERO_IMAGE.src}
          alt={HERO_IMAGE.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-[0.3]"
        />
      </motion.div>

      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-obsidian/85 via-obsidian/75 to-obsidian" />
      <div className="precision-grid absolute inset-0 -z-10 opacity-70" />
      <div
        className="absolute -right-[18%] top-[6%] -z-10 h-[520px] w-[520px] rounded-full blur-[130px]"
        style={{ background: "radial-gradient(circle, rgba(217,119,6,0.3), transparent 68%)" }}
      />
      <div
        className="absolute -left-[12%] bottom-[-10%] -z-10 h-[420px] w-[420px] rounded-full blur-[140px]"
        style={{ background: "radial-gradient(circle, rgba(180,83,9,0.22), transparent 70%)" }}
      />

      <motion.div
        style={{ y: contentY, opacity: fade }}
        className="mx-auto flex max-w-[1320px] flex-col px-5 sm:px-7"
      >
        {/* Badges */}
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
            className="brass-lift brass-lift-inv font-mono-spec group flex items-center gap-2 rounded-full border border-hairline-inv bg-white/[0.04] px-3.5 py-2 text-[10px] uppercase tracking-[0.16em] text-ink-inv"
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
            className="brass-lift brass-lift-inv font-mono-spec flex items-center gap-2 rounded-full border border-hairline-inv bg-white/[0.04] px-3.5 py-2 text-[10px] uppercase tracking-[0.16em] text-ink-inv-soft"
          >
            <IconInstagram className="h-3.5 w-3.5" />
            {BUSINESS.instagramHandle}
          </a>
        </motion.div>

        {/* Masked headline */}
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
            href="#inquiry"
            className="arrow-glide group flex items-center justify-between gap-5 rounded-full bg-ink-inv px-6 py-4 text-sm font-medium text-obsidian transition-colors hover:bg-brass-bright hover:text-white sm:justify-start"
          >
            <span className="flex items-center gap-2.5">
              <IconTransfer className="h-4 w-4" />
              Start an inquiry or FFL transfer
            </span>
            <IconArrow className="glide h-4 w-4" />
          </a>
          <a
            href={BUSINESS.phoneHref}
            className="font-mono-spec flex items-center justify-between gap-4 rounded-full border border-hairline-inv px-6 py-4 text-sm text-ink-inv transition-colors hover:border-brass-bright hover:text-brass-bright sm:justify-start"
          >
            <span className="flex items-center gap-2.5">
              <IconPhone className="h-4 w-4" />
              {BUSINESS.phoneDisplay}
            </span>
          </a>
        </motion.div>

        {/* Hairline spec rail */}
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
            <div key={item.k} className="bg-obsidian/85 px-5 py-5">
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
    </section>
  );
}
