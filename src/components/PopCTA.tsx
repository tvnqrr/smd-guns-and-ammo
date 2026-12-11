"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { BUSINESS } from "@/lib/business";
import { IconArrow, IconPhone, IconPin, IconTransfer } from "./Brand";
import LogoMark from "./LogoMark";

/** The section that comes up at you — scale-from-below with a shadow bloom. */
export default function PopCTA() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], reduced ? [1, 1] : [0.82, 1]);
  const y = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [110, 0]);
  const radius = useTransform(scrollYProgress, [0, 1], [48, 24]);
  const glow = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const shadow = useTransform(
    scrollYProgress,
    [0, 1],
    [
      "0 0px 0px -20px rgba(180,83,9,0)",
      "0 60px 140px -50px rgba(180,83,9,0.65)",
    ],
  );

  return (
    <section className="relative bg-canvas px-4 pb-20 pt-10 sm:px-7 sm:pb-28">
      <div ref={ref} className="mx-auto max-w-[1320px]">
        <motion.div
          style={{ scale, y, borderRadius: radius, boxShadow: shadow }}
          className="relative overflow-hidden border border-hairline-inv bg-obsidian px-6 py-16 sm:px-12 sm:py-24"
        >
          <div className="precision-grid absolute inset-0 opacity-60" />
          <motion.div
            style={{ opacity: glow }}
            className="pointer-events-none absolute left-1/2 top-[-30%] h-[560px] w-[560px] -translate-x-1/2 rounded-full blur-[140px]"
          >
            <div
              className="h-full w-full rounded-full"
              style={{
                background: "radial-gradient(circle, rgba(217,119,6,0.38), transparent 68%)",
              }}
            />
          </motion.div>

          <div className="relative flex flex-col items-center text-center">
            <LogoMark size={64} tone="dark" />

            <h2 className="font-display mt-8 max-w-[18ch] text-[clamp(2rem,5.6vw,3.9rem)] leading-[1.0] text-ink-inv">
              Come handle it before you buy it.
            </h2>

            <p className="mt-6 max-w-[56ch] text-[15px] leading-relaxed text-ink-inv-soft">
              Everything on this site ends the same way — in person, on South Bullard
              Avenue. Bring your ID, bring your questions, and take as long as you
              need at the counter.
            </p>

            <div className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a
                href="#inquiry"
                className="arrow-glide magnetic flex items-center justify-between gap-5 rounded-full bg-ink-inv px-6 py-4 text-sm font-medium text-obsidian transition-colors hover:bg-brass-bright hover:text-white"
              >
                <span className="flex items-center gap-2.5">
                  <IconTransfer className="h-4 w-4" />
                  Start an inquiry or FFL transfer
                </span>
                <IconArrow className="glide h-4 w-4" />
              </a>
              <a
                href={BUSINESS.phoneHref}
                className="font-mono-spec magnetic flex items-center justify-center gap-2.5 rounded-full border border-hairline-inv px-6 py-4 text-sm text-ink-inv transition-colors hover:border-brass-bright hover:text-brass-bright"
              >
                <IconPhone className="h-4 w-4" />
                {BUSINESS.phoneDisplay}
              </a>
            </div>

            <a
              href={BUSINESS.googleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-spec mt-8 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-ink-inv-soft transition-colors hover:text-brass-bright"
            >
              <IconPin className="h-3.5 w-3.5" />
              {BUSINESS.addressOneLine}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
