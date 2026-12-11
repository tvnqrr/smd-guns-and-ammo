"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { FLAGSHIP_BRANDS } from "@/data/showroom";
import ProductPhoto from "@/components/ui/ProductPhoto";
import { SectionHead } from "@/components/ui/Reveal";

/**
 * Scroll-driven flagship strip. On desktop the row glides left as the section
 * passes; on touch screens it is a native snap-scroll row. Every card is its
 * own container — nothing is stacked or pinned on top of anything else.
 */
export default function BrandSpotlight() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const overflow = useMotionValue(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const measure = () => {
      overflow.set(desktop.matches ? Math.max(0, track.scrollWidth - track.clientWidth) : 0);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    desktop.addEventListener("change", measure);
    return () => {
      observer.disconnect();
      desktop.removeEventListener("change", measure);
    };
  }, [overflow]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const x = useTransform(() => {
    if (reduced) return 0;
    // Full travel completes while the strip is still mid-screen.
    const p = Math.min(1, Math.max(0, (scrollYProgress.get() - 0.12) / 0.46));
    return -p * overflow.get();
  });

  return (
    <section ref={sectionRef} className="sandstone relative clip-x py-24 sm:py-32">
      <div className="grid-schematic-ink pointer-events-none absolute inset-0" />
      <div className="wrap relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead
            tone="light"
            eyebrow="Asked for by name"
            title={
              <>
                Flagship <span className="text-blaze">lines.</span>
              </>
            }
            intro="The five makers people ask for most at the counter. Carried and special-ordered through distributors — the full roster lives on the brands page."
          />
          <Link href="/brands" className="btn btn-ink arrow-glide magnetic shrink-0 self-start lg:self-auto">
            Full brands directory
            <ArrowRight className="glide h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div ref={trackRef} className="no-scrollbar -mx-5 mt-14 snap-x snap-mandatory overflow-x-auto px-5 sm:-mx-8 sm:px-8 lg:mx-0 lg:overflow-visible lg:px-0">
          <motion.ul style={{ x }} className="flex w-max gap-4 pb-2">
            {FLAGSHIP_BRANDS.map((brand, i) => (
              <li key={brand.id} className="snap-start">
                <Link
                  href={`/brands#${brand.id}`}
                  className="tactile group flex h-full w-[290px] flex-col rounded-xl border border-line-charcoal bg-[#FBF7F0] p-6 sm:w-[340px]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="mono text-[10px] tracking-[0.22em] text-umber">
                      {String(i + 1).padStart(2, "0")} / {String(FLAGSHIP_BRANDS.length).padStart(2, "0")}
                    </span>
                    <span className="h-px flex-1 bg-line-charcoal" />
                  </div>
                  <div className="relative mt-5 aspect-[4/3] overflow-hidden rounded-lg">
                    <ProductPhoto
                      photo={brand.photo}
                      alt={`${brand.name} — real photo`}
                      sizes="340px"
                      className="absolute inset-0 h-full w-full"
                    />
                  </div>
                  <h3 className="display mt-6 text-[42px] text-charcoal transition-colors group-hover:text-blaze">
                    {brand.name}
                  </h3>
                  <p className="mono mt-2 text-[10px] uppercase leading-relaxed tracking-[0.14em] text-umber">
                    {brand.origin}
                  </p>
                  <p className="mt-4 text-[13.5px] leading-relaxed text-umber">{brand.knownFor}</p>
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
                    {brand.calibers.map((c) => (
                      <span key={c} className="tag tag-ink">
                        {c}
                      </span>
                    ))}
                  </div>
                  <span className="arrow-glide mt-6 inline-flex items-center gap-2 text-[13px] font-semibold text-blaze">
                    Brand profile <ArrowRight className="glide h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </motion.ul>
        </div>

        <p className="mono mt-8 max-w-[70ch] text-[10.5px] uppercase leading-relaxed tracking-[0.12em] text-umber">
          Brands carried and special-ordered through distributors — not an exhaustive list, and not a
          statement of dealer status or partnership. Ask at the counter.
        </p>
      </div>
    </section>
  );
}
