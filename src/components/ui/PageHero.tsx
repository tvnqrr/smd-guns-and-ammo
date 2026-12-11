"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Reveal } from "./Reveal";

/** Shared top band for the inner routes, over a real photo that drifts and dims as you scroll. */
export default function PageHero({
  eyebrow,
  title,
  intro,
  children,
  aside,
  image,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  children?: React.ReactNode;
  aside?: React.ReactNode;
  image?: { src: string; alt: string; position?: string; credit?: string };
}) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(() => (reduced ? 0 : scrollYProgress.get() * 160));
  const scale = useTransform(() => (reduced ? 1 : 1.08 + scrollYProgress.get() * 0.12));
  const dim = useTransform(() => 0.55 + Math.min(1, scrollYProgress.get()) * 0.35);
  const copyY = useTransform(() => (reduced ? 0 : scrollYProgress.get() * -60));

  return (
    <section ref={ref} className="clip-x relative bg-obsidian">
      {image && (
        <>
          <motion.div style={{ y, scale }} className="absolute inset-0">
            <Image src={image.src} alt={image.alt} fill priority sizes="100vw" className="object-cover" style={{ objectPosition: image.position ?? "50% 50%" }} />
          </motion.div>
          <motion.div style={{ opacity: dim }} className="absolute inset-0 bg-obsidian" />
          <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/60 to-transparent" />
        </>
      )}
      <div
        className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full blur-[130px]"
        style={{ background: "radial-gradient(closest-side, rgba(249,115,22,0.28), transparent)" }}
      />
      <motion.div style={{ y: copyY }} className="wrap relative grid gap-10 pb-20 pt-16 sm:pt-24 lg:grid-cols-12 lg:items-end lg:pb-28">
        <div className="lg:col-span-8">
          <Reveal>
            <span className="eyebrow">{eyebrow}</span>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="display mt-5 text-[clamp(3.2rem,9vw,7.6rem)] text-bone">{title}</h1>
          </Reveal>
          {intro && (
            <Reveal delay={0.12}>
              <p className="mt-6 max-w-[62ch] text-[16px] leading-relaxed text-bone/80">{intro}</p>
            </Reveal>
          )}
          {children && <Reveal delay={0.18}>{children}</Reveal>}
        </div>
        {aside && (
          <Reveal delay={0.2} className="lg:col-span-4">
            {aside}
          </Reveal>
        )}
      </motion.div>
      {image?.credit && (
        <p className="mono absolute bottom-3 right-5 text-[9px] uppercase tracking-[0.16em] text-bone/60">{image.credit}</p>
      )}
    </section>
  );
}
