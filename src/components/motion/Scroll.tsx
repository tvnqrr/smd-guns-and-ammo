"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

/*
 * Scroll-driven building blocks. All transforms use the function form of
 * useTransform so Framer computes them in JS — scroll-linked array ranges
 * outside [0, 1] break its accelerated path.
 */

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/** Photo that drifts against the scroll inside its frame. */
export function ParallaxImage({
  src,
  alt,
  className = "",
  strength = 70,
  sizes = "100vw",
  priority = false,
  position = "50% 50%",
  zoom = 1.18,
}: {
  src: string;
  alt: string;
  className?: string;
  strength?: number;
  sizes?: string;
  priority?: boolean;
  position?: string;
  zoom?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(() => (reduced ? 0 : (scrollYProgress.get() - 0.5) * strength * 2));

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div style={{ y, scale: reduced ? 1 : zoom }} className="absolute inset-0">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
          style={{ objectPosition: position }}
        />
      </motion.div>
    </div>
  );
}

/** Photo that opens from an inset window to full frame as it scrolls into view. */
export function RevealImage({
  src,
  alt,
  className = "",
  sizes = "100vw",
  position = "50% 50%",
  rounded = 14,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  position?: string;
  rounded?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const clipPath = useTransform(() => {
    if (reduced) return `inset(0% 0% 0% 0% round ${rounded}px)`;
    const p = 1 - clamp01(scrollYProgress.get());
    return `inset(${p * 16}% ${p * 12}% ${p * 16}% ${p * 12}% round ${rounded + p * 24}px)`;
  });
  const scale = useTransform(() => (reduced ? 1 : 1.25 - clamp01(scrollYProgress.get()) * 0.25));

  return (
    <motion.div ref={ref} style={{ clipPath }} className={`relative overflow-hidden ${className}`}>
      <motion.div style={{ scale }} className="absolute inset-0">
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" style={{ objectPosition: position }} />
      </motion.div>
    </motion.div>
  );
}

function Word({
  children,
  progress,
  start,
  end,
  accent,
}: {
  children: string;
  progress: MotionValue<number>;
  start: number;
  end: number;
  accent: boolean;
}) {
  const opacity = useTransform(() => {
    const p = progress.get();
    return 0.14 + 0.86 * clamp01((p - start) / (end - start));
  });
  return (
    <motion.span style={{ opacity }} className={accent ? "text-blaze-grad" : undefined}>
      {children}{" "}
    </motion.span>
  );
}

/** A statement whose words light up one by one as you scroll through it. */
export function ScrollWords({
  text,
  accentWords = [],
  className = "",
}: {
  text: string;
  accentWords?: string[];
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.4"] });
  const words = text.split(" ");

  if (reduced) {
    return (
      <p ref={ref} className={className}>
        {text}
      </p>
    );
  }

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <Word
          key={`${word}-${i}`}
          progress={scrollYProgress}
          start={i / words.length}
          end={(i + 1.6) / words.length}
          accent={accentWords.includes(word.replace(/[.,]/g, ""))}
        >
          {word}
        </Word>
      ))}
    </p>
  );
}

/** Section that scales up out of a rounded inset frame as it enters. */
export function GrowFrame({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.25"] });
  const scale = useTransform(() => (reduced ? 1 : 0.86 + clamp01(scrollYProgress.get()) * 0.14));
  const borderRadius = useTransform(() => (reduced ? 16 : 40 - clamp01(scrollYProgress.get()) * 24));
  return (
    <div ref={ref}>
      <motion.div style={{ scale, borderRadius }} className={`overflow-hidden ${className}`}>
        {children}
      </motion.div>
    </div>
  );
}
