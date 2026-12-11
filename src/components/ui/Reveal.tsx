"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";

export const EASE = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduced ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** The signature bottom-up pop-in: rises 64px and scales from 0.96. */
export const popInGroup: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11, delayChildren: 0.05 } },
};

export const popInItem: Variants = {
  hidden: { opacity: 0, y: 64, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.9, ease: EASE } },
};

export const popInItemReduced: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.4 } },
};

export function SectionHead({
  eyebrow,
  title,
  intro,
  tone = "dark",
  className = "",
  align = "left",
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  tone?: "dark" | "light";
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={`${align === "center" ? "mx-auto text-center" : ""} max-w-[760px] ${className}`}>
      <Reveal>
        <span className="eyebrow">{eyebrow}</span>
      </Reveal>
      <Reveal delay={0.06}>
        <h2
          className={`display mt-5 text-[clamp(2.6rem,6.4vw,5.2rem)] ${
            tone === "dark" ? "text-bone" : "text-charcoal"
          }`}
        >
          {title}
        </h2>
      </Reveal>
      {intro && (
        <Reveal delay={0.12}>
          <p
            className={`mt-5 max-w-[60ch] text-[15.5px] leading-relaxed ${
              align === "center" ? "mx-auto" : ""
            } ${tone === "dark" ? "text-sand" : "text-umber"}`}
          >
            {intro}
          </p>
        </Reveal>
      )}
    </div>
  );
}
