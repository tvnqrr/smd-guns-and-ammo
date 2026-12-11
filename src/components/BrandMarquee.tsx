"use client";

import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { BRAND_MARQUEE } from "@/data/brands";

/** Keep a value inside [min, max) by wrapping it around. */
function wrap(min: number, max: number, value: number) {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
}

function Row({ baseVelocity, reversed }: { baseVelocity: number; reversed?: boolean }) {
  const baseX = useMotionValue(0);
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 4], {
    clamp: false,
  });

  // The strip is rendered four times, so wrapping over a quarter is seamless.
  const x = useTransform(baseX, (v) => `${wrap(-25, 0, v)}%`);
  const direction = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduced) return;
    let moveBy = direction.current * baseVelocity * (delta / 1000);

    const factor = velocityFactor.get();
    if (factor < 0) direction.current = -1;
    else if (factor > 0) direction.current = 1;

    moveBy += direction.current * moveBy * Math.abs(factor);
    baseX.set(baseX.get() + moveBy);
  });

  const items = reversed ? [...BRAND_MARQUEE].reverse() : BRAND_MARQUEE;

  return (
    <div className="flex overflow-hidden">
      <motion.div className="flex flex-nowrap whitespace-nowrap" style={{ x }}>
        {[0, 1, 2, 3].map((copy) => (
          <div key={copy} className="flex flex-nowrap items-center" aria-hidden={copy > 0}>
            {items.map((name) => (
              <span key={`${copy}-${name}`} className="flex items-center">
                <span className="font-display px-6 text-[clamp(1.1rem,2.4vw,1.9rem)] text-ink-inv-soft/55 transition-colors duration-500 hover:text-brass-bright">
                  {name}
                </span>
                <span className="h-1 w-1 shrink-0 rounded-full bg-brass/45" aria-hidden="true" />
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default function BrandMarquee() {
  return (
    <section
      aria-label="Brands carried and special-ordered"
      className="relative overflow-hidden border-y border-hairline-inv bg-obsidian py-12 sm:py-16"
    >
      <div className="precision-grid absolute inset-0 opacity-50" />

      <div className="relative">
        <p className="font-mono-spec mb-8 px-5 text-center text-[9.5px] uppercase tracking-[0.26em] text-brass-bright sm:px-7">
          Carried &amp; special-ordered through distributors
        </p>

        <div className="flex flex-col gap-3">
          <Row baseVelocity={-1.6} />
          <Row baseVelocity={1.1} reversed />
        </div>

        <p className="font-mono-spec mt-8 px-5 text-center text-[10.5px] leading-relaxed text-ink-inv-soft/60 sm:px-7">
          Availability varies — call the counter to confirm what is on the shelf today.
        </p>
      </div>

      {/* Edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-obsidian to-transparent sm:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-obsidian to-transparent sm:w-32" />
    </section>
  );
}
