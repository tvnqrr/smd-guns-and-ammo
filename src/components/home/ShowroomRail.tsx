"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { STORE_PHOTOS } from "@/data/media";
import { BUSINESS } from "@/lib/business";
import { InstagramIcon } from "@/components/ui/Icons";

const SHOTS = [
  { key: "glock-gen6-case", title: "Glock Gen6, in the case", caption: "“Glocks Gen6”", position: "50% 40%" },
  { key: "hk-wall", title: "The HK wall", caption: "MP5-pattern rifles and pistols, labelled on the wall", position: "50% 50%" },
  { key: "ak-wall", title: "The AK wall", caption: "“Ak wall looking nice”", position: "50% 50%" },
  { key: "pcc-wall", title: "Pistol-caliber carbines", caption: "PCCs and braced pistols on the slatwall", position: "50% 45%" },
  { key: "beretta-92-limited", title: "Beretta 92 — 50 years", caption: "Limited edition, 1174 of 1526", position: "50% 55%" },
  { key: "colt-scarface", title: "The gold Colt", caption: "Collector pieces live in the case", position: "50% 55%" },
  { key: "ruger-22-pair", title: "Ruger .22s, suppressed", caption: "“Pick one! or pick both!”", position: "50% 50%" },
  { key: "bulk-ammo", title: "Bulk ammo, stacked", caption: "9mm and 7.62×39 restock", position: "50% 45%" },
  { key: "brass-buckets", title: "Bucket loads", caption: "“Bucket loads of ammo lol”", position: "50% 50%" },
] as const;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

function Shot({
  shot,
  index,
  total,
  progress,
}: {
  shot: (typeof SHOTS)[number];
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const photo = STORE_PHOTOS[shot.key];
  const center = (index + 1) / (total + 1);
  const imgX = useTransform(() => (progress.get() - center) * -140);

  return (
    <li className="flex w-[78vw] shrink-0 flex-col sm:w-[46vw] lg:w-[32vw]">
      <a
        href={photo.post}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative block h-[52svh] overflow-hidden rounded-xl border border-line-brass lg:h-[60svh]"
        aria-label={`${shot.title} — view the store's post on Instagram`}
      >
        <motion.div style={{ x: imgX }} className="absolute inset-y-0 -inset-x-[12%]">
          <Image
            src={photo.src}
            alt={`${shot.title} at SMD GUNS & AMMO`}
            fill
            sizes="(max-width: 640px) 80vw, (max-width: 1024px) 46vw, 34vw"
            className="object-cover transition-transform duration-[900ms] group-hover:scale-[1.04]"
            style={{ objectPosition: shot.position }}
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/5 to-transparent" />
        <span className="mono absolute right-4 top-4 rounded-full border border-white/20 bg-obsidian/60 px-2.5 py-1 text-[9.5px] uppercase tracking-[0.18em] text-bone backdrop-blur-md">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div className="absolute inset-x-5 bottom-5">
          <p className="display text-[clamp(1.8rem,3vw,2.6rem)] text-bone">{shot.title}</p>
          <p className="mt-1.5 flex items-center justify-between gap-3 text-[13px] text-bone/80">
            <span>{shot.caption}</span>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-blaze-bright opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
          </p>
        </div>
      </a>
    </li>
  );
}

export default function ShowroomRail() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const reduced = useReducedMotion();
  const overflow = useMotionValue(0);
  const [height, setHeight] = useState<string>("520vh");

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new ResizeObserver(() => {
      const extra = Math.max(0, track.scrollWidth - window.innerWidth);
      overflow.set(extra);
      setHeight(`calc(100svh + ${Math.round(extra)}px)`);
    });
    observer.observe(track);
    return () => observer.disconnect();
  }, [overflow]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const x = useTransform(() => (reduced ? 0 : -clamp01(scrollYProgress.get()) * overflow.get()));
  const bar = useTransform(() => clamp01(scrollYProgress.get()));

  if (reduced) {
    return (
      <section className="bg-obsidian py-24">
        <div className="wrap">
          <p className="eyebrow">Inside the showroom</p>
          <ul className="no-scrollbar mt-8 flex gap-4 overflow-x-auto pb-4">
            {SHOTS.map((shot, i) => (
              <Shot key={shot.key} shot={shot} index={i} total={SHOTS.length} progress={bar} />
            ))}
          </ul>
        </div>
      </section>
    );
  }

  return (
    <section ref={sectionRef} className="relative bg-obsidian" style={{ height }} aria-label="Inside the showroom">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
        <div className="grid-schematic pointer-events-none absolute inset-0 opacity-50" />
        <motion.ul ref={trackRef} style={{ x }} className="relative flex w-max items-end gap-5 px-5 pt-24 sm:px-8">
          <li className="flex w-[78vw] shrink-0 flex-col justify-end pb-6 pr-6 sm:w-[46vw] lg:w-[30vw]">
            <span className="eyebrow">Inside the showroom</span>
            <h2 className="display mt-5 text-[clamp(3rem,6.5vw,6rem)] text-bone">
              Straight off
              <br />
              <span className="text-blaze-grad">the counter.</span>
            </h2>
            <p className="mt-5 max-w-[40ch] text-[15px] leading-relaxed text-sand">
              Every photo in this rail was taken and posted by the store. Keep scrolling to walk the walls.
            </p>
            <a
              href={BUSINESS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mono mt-6 inline-flex items-center gap-2 text-[12px] text-bone hover:text-blaze-bright"
            >
              <InstagramIcon className="h-4 w-4 text-brass-bright" /> {BUSINESS.instagramHandle}
            </a>
          </li>
          {SHOTS.map((shot, i) => (
            <Shot key={shot.key} shot={shot} index={i} total={SHOTS.length} progress={scrollYProgress} />
          ))}
          <li className="w-[10vw] shrink-0" aria-hidden="true" />
        </motion.ul>
        <div className="wrap relative mt-8">
          <div className="h-px w-full overflow-hidden bg-line-bone-strong">
            <motion.div style={{ scaleX: bar }} className="h-full w-full origin-left bg-blaze-bright" />
          </div>
        </div>
      </div>
    </section>
  );
}
