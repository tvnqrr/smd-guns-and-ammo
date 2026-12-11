"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, Star } from "lucide-react";
import { BUSINESS, SERVICE_AREA } from "@/lib/business";
import { STORE_VIDEOS } from "@/data/media";
import { EASE } from "@/components/ui/Reveal";

const VIDEO = STORE_VIDEOS["range-desert"];
const LINES = ["Goodyear's", "firearms", "counter."];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const ease = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function HeroCopy({ reduced }: { reduced: boolean }) {
  return (
    <>
      <motion.span
        className="eyebrow"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        Licensed firearms retailer · Goodyear, Arizona
      </motion.span>
      <h1 className="display mt-5 text-[clamp(3.9rem,12vw,10rem)] leading-[0.84] lg:text-[clamp(4.4rem,8vw,8.6rem)]">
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
        className="mt-6 max-w-[46ch] text-[16px] leading-relaxed text-bone/80"
        initial={{ opacity: 0, y: reduced ? 0 : 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.45, ease: EASE }}
      >
        Firearms, ammunition, optics and in-house FFL transfers on South Bullard Avenue — for
        Goodyear and the whole West Valley.
      </motion.p>
      <motion.div
        className="mt-8 flex flex-col gap-3 sm:flex-row"
        initial={{ opacity: 0, y: reduced ? 0 : 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.55, ease: EASE }}
      >
        <Link href="/inventory" className="btn btn-blaze magnetic arrow-glide !px-6 !py-4 !text-[14px]">
          Explore Showroom Inventory <ArrowRight className="glide h-4 w-4" aria-hidden="true" />
        </Link>
        <Link href="/services#brief" className="btn btn-ghost magnetic arrow-glide !bg-obsidian/40 !px-6 !py-4 !text-[14px] backdrop-blur-sm">
          FFL Transfer &amp; Brief <ArrowRight className="glide h-4 w-4" aria-hidden="true" />
        </Link>
      </motion.div>
      <motion.a
        href={BUSINESS.googleUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="arrow-glide mt-8 inline-flex items-center gap-2 text-[13px] text-bone hover:text-blaze-bright"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.7 }}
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
      </motion.a>
    </>
  );
}

function HeroVideo({ className = "" }: { className?: string }) {
  return (
    <video
      src={VIDEO.src}
      poster={VIDEO.poster}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-label="SMD GUNS & AMMO shooting at a desert range in Arizona — the store's own footage"
      className={`h-full w-full object-cover ${className}`}
      style={{ objectPosition: "50% 42%" }}
    />
  );
}

/** Static version for visitors who prefer reduced motion. */
function StaticHero() {
  return (
    <section className="relative bg-obsidian">
      <div className="wrap grid gap-10 py-16 lg:grid-cols-2 lg:items-center">
        <div>
          <HeroCopy reduced />
        </div>
        <div className="ticks clip-x relative aspect-[4/5] rounded-2xl border border-line-brass">
          <HeroVideo />
        </div>
      </div>
    </section>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const vw = useMotionValue(1440);
  const vh = useMotionValue(900);

  useEffect(() => {
    const measure = () => {
      vw.set(window.innerWidth);
      vh.set(window.innerHeight);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [vw, vh]);

  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // Desktop: the video starts as a card in the right column and grows to fill the screen.
  // Phones: it stays full-bleed behind the copy and the veil lifts instead.
  const desktop = () => vw.get() >= 1024;
  const grow = () => ease(p.get() / 0.55);

  const scale = useTransform(() => (desktop() ? lerp(0.44, 1, grow()) : 1));
  const x = useTransform(() => (desktop() ? lerp(vw.get() * 0.245, 0, grow()) : 0));
  const y = useTransform(() => (desktop() ? lerp(vh.get() * 0.07, 0, grow()) : 0));
  const radius = useTransform(() => {
    if (!desktop()) return 0;
    const s = lerp(0.44, 1, grow());
    return (28 * (1 - grow())) / s;
  });
  const veil = useTransform(() =>
    desktop() ? lerp(0.05, 0.55, clamp01((p.get() - 0.4) / 0.3)) : lerp(0.72, 0.5, clamp01(p.get() / 0.4)),
  );
  const copyY = useTransform(() => -clamp01(p.get() / 0.4) * 140);
  const copyOpacity = useTransform(() => 1 - clamp01((p.get() - 0.02) / 0.16));
  const outroOpacity = useTransform(() => clamp01((p.get() - 0.5) / 0.2));
  const outroY = useTransform(() => (1 - clamp01((p.get() - 0.5) / 0.2)) * 48);
  const hintOpacity = useTransform(() => 1 - clamp01(p.get() / 0.08));
  const tagOpacity = useTransform(() => 1 - clamp01((p.get() - 0.3) / 0.2));

  if (reduced) return <StaticHero />;

  return (
    <section ref={ref} className="relative h-[250vh] bg-obsidian" aria-label="SMD GUNS & AMMO">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div
          className="pointer-events-none absolute -left-40 top-10 h-[560px] w-[560px] rounded-full blur-[130px]"
          style={{ background: "radial-gradient(closest-side, rgba(249,115,22,0.32), transparent)" }}
        />

        {/* The store's own footage */}
        <motion.div
          style={{ x, y, scale, borderRadius: radius }}
          className="absolute inset-0 origin-center overflow-hidden shadow-[0_40px_120px_-30px_rgba(249,115,22,0.45)]"
        >
          <HeroVideo />
          <motion.div style={{ opacity: veil }} className="absolute inset-0 bg-obsidian" />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-obsidian/30" />
          <motion.p
            style={{ opacity: tagOpacity }}
            className="mono absolute bottom-6 left-6 hidden text-[11px] uppercase tracking-[0.2em] text-bone/90 lg:block"
          >
            Filmed by the store · {BUSINESS.instagramHandle}
          </motion.p>
        </motion.div>

        {/* Copy */}
        <motion.div
          style={{ y: copyY, opacity: copyOpacity }}
          className="wrap relative flex h-full flex-col justify-center pb-10 pt-32 lg:w-full"
        >
          <div className="max-w-[640px] lg:max-w-[50%]">
            <HeroCopy reduced={false} />
          </div>
        </motion.div>

        {/* Outro over the full-screen footage */}
        <motion.div
          style={{ opacity: outroOpacity, y: outroY }}
          className="pointer-events-none absolute inset-0 flex items-center justify-center px-6 text-center"
        >
          <div className="pointer-events-auto">
            <p className="eyebrow justify-center">Filmed by SMD GUNS &amp; AMMO in the Arizona desert</p>
            <p className="display mt-5 text-[clamp(3rem,9vw,8rem)] text-bone">
              Real counter.
              <br />
              <span className="text-blaze-grad">Real range.</span>
            </p>
            <p className="mx-auto mt-5 max-w-[48ch] text-[15px] leading-relaxed text-bone/80">
              Serving {SERVICE_AREA.join(", ")}.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/inventory" className="btn btn-blaze arrow-glide !px-6 !py-4">
                Explore Showroom Inventory <ArrowRight className="glide h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/visit" className="btn btn-ghost arrow-glide !bg-obsidian/50 !px-6 !py-4 backdrop-blur-sm">
                Plan your visit
              </Link>
            </div>
          </div>
        </motion.div>

        <motion.div
          style={{ opacity: hintOpacity }}
          className="mono absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-sand"
        >
          <ArrowDown className="h-3.5 w-3.5 animate-bounce" aria-hidden="true" /> Scroll
        </motion.div>
      </div>
    </section>
  );
}
