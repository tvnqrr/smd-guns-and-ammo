"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { DEPARTMENTS, type Department } from "@/lib/business";
import { CATALOG_PHOTOS, STORE_PHOTOS } from "@/data/media";
import { DepartmentGlyph } from "@/components/ui/Icons";
import { RevealImage } from "@/components/motion/Scroll";
import { SectionHead } from "@/components/ui/Reveal";

const PHOTOS: Record<string, { src: string; alt: string; credit: string; position?: string }> = {
  "firearms-showroom": { src: STORE_PHOTOS["glock-gen6-case"].src, alt: "Glock Gen6 pistols in the SMD display case", credit: "The store's photo", position: "50% 40%" },
  ammunition: { src: STORE_PHOTOS["bulk-ammo"].src, alt: "Bulk ammunition cases stacked at SMD GUNS & AMMO", credit: "The store's photo" },
  "ffl-transfers": { src: STORE_PHOTOS["glock-43x-mos"].src, alt: "Pistols in their cases at the counter", credit: "The store's photo" },
  "optics-accessories": { src: CATALOG_PHOTOS["trijicon-rmr"].src, alt: "Trijicon RMR mounted on a pistol slide", credit: `Photo: ${CATALOG_PHOTOS["trijicon-rmr"].author}` },
  consultation: { src: STORE_PHOTOS["range-1911"].src, alt: "Shooting a 1911 at the range", credit: "The store's photo", position: "50% 55%" },
};

function DeptArticle({ d, index, onActive }: { d: Department; index: number; onActive: (i: number) => void }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });
  const photo = PHOTOS[d.id];

  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);

  return (
    <article
      ref={ref}
      id={d.id}
      className={`scroll-mt-36 rounded-xl border p-7 transition-colors duration-500 sm:p-9 ${
        inView ? "border-blaze/50 bg-[#FBF7F0]" : "border-line-charcoal bg-[#FBF7F0]/60"
      }`}
    >
      <div className="relative mb-6 aspect-[16/10] overflow-hidden rounded-lg lg:hidden">
        <RevealImage src={photo.src} alt={photo.alt} sizes="100vw" position={photo.position} rounded={8} className="absolute inset-0" />
      </div>
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-md bg-charcoal text-brass-bright">
          <DepartmentGlyph icon={d.icon} />
        </span>
        <span className="mono text-[11px] tracking-[0.2em] text-umber">DESK {d.index}</span>
      </div>
      <h3 className="display mt-5 text-[clamp(2rem,3.4vw,2.9rem)] text-charcoal">{d.name}</h3>
      <p className="mt-3 text-[15px] leading-relaxed text-charcoal">{d.detail}</p>
      <div className="mt-5 flex flex-wrap gap-1.5">
        {d.categories.map((c) => (
          <span key={c} className="rounded-md border border-line-charcoal px-2.5 py-1.5 text-[12px] text-charcoal">
            {c}
          </span>
        ))}
      </div>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <dl className="divide-y divide-line-charcoal rounded-lg border border-line-charcoal">
          {d.turnaround.map((t) => (
            <div key={t.label} className="px-4 py-3">
              <dt className="mono text-[9.5px] uppercase tracking-[0.18em] text-blaze">{t.label}</dt>
              <dd className="mt-1 text-[13px] text-charcoal">{t.value}</dd>
            </div>
          ))}
        </dl>
        <ul className="space-y-2">
          {d.checklist.map((c) => (
            <li key={c} className="flex gap-2.5 text-[13px] leading-snug text-umber">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blaze" aria-hidden="true" />
              {c}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default function Departments() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);

  return (
    <section id="departments" className="sandstone clip-x relative scroll-mt-28 py-24 sm:py-28">
      <div className="grid-schematic-ink pointer-events-none absolute inset-0" />
      <div className="wrap relative">
        <SectionHead
          tone="light"
          eyebrow="Five departments"
          title={
            <>
              One counter, <span className="text-blaze">five desks.</span>
            </>
          }
          intro="Everything the store does, in detail — what each desk covers, how long things take, and what to bring."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          {/* Sticky photo that follows the department you're reading */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-32 h-[70vh] overflow-hidden rounded-2xl border border-line-charcoal bg-charcoal">
              {DEPARTMENTS.map((d, i) => {
                const photo = PHOTOS[d.id];
                return (
                  <motion.div
                    key={d.id}
                    className="absolute inset-0"
                    initial={false}
                    animate={{ opacity: i === active ? 1 : 0, scale: i === active || reduced ? 1 : 1.08 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Image src={photo.src} alt={photo.alt} fill sizes="40vw" className="object-cover" style={{ objectPosition: photo.position ?? "50% 50%" }} />
                  </motion.div>
                );
              })}
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-transparent to-transparent" />
              <div className="absolute inset-x-6 bottom-6">
                <p className="mono text-[10px] uppercase tracking-[0.22em] text-brass-bright">
                  Desk {DEPARTMENTS[active].index} · {PHOTOS[DEPARTMENTS[active].id].credit}
                </p>
                <p className="display mt-2 text-[40px] text-bone">{DEPARTMENTS[active].short}</p>
                <div className="mt-4 flex gap-1.5">
                  {DEPARTMENTS.map((d, i) => (
                    <span key={d.id} className={`h-1 flex-1 rounded-full ${i === active ? "bg-blaze-bright" : "bg-white/25"}`} />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-5 lg:col-span-7">
            {DEPARTMENTS.map((d, i) => (
              <DeptArticle key={d.id} d={d} index={i} onActive={setActive} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
