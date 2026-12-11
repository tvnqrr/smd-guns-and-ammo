"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { FLAGSHIP_BRANDS } from "@/data/showroom";
import ProductPhoto from "@/components/ui/ProductPhoto";
import { SectionHead } from "@/components/ui/Reveal";

const TRACK_ID = "flagship-track";

const CARD_IN = {
  hidden: { opacity: 0, y: 44 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

/**
 * Flagship strip. A plain horizontal row the visitor moves with the left and
 * right arrows (or a swipe on touch screens) — it doesn't move with the page
 * scroll. Every card is its own container.
 */
export default function BrandSpotlight() {
  const trackRef = useRef<HTMLUListElement>(null);
  const reduced = useReducedMotion();
  const [edges, setEdges] = useState({ atStart: true, atEnd: false });

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    setEdges({ atStart: track.scrollLeft <= 4, atEnd: track.scrollLeft >= max - 4 });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    // ResizeObserver also fires once on observe, which sets the first state.
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    track.addEventListener("scroll", measure, { passive: true });
    return () => {
      observer.disconnect();
      track.removeEventListener("scroll", measure);
    };
  }, [measure]);

  const step = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector("li");
    const distance = card ? card.getBoundingClientRect().width + 16 : track.clientWidth * 0.8;
    track.scrollBy({ left: dir * distance, behavior: reduced ? "auto" : "smooth" });
  };

  const arrow =
    "absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-line-charcoal bg-charcoal text-bone shadow-[0_14px_30px_-14px_rgba(20,17,14,0.6)] transition-[background-color,opacity,transform] duration-300 hover:bg-blaze active:scale-95 disabled:pointer-events-none disabled:opacity-25 sm:h-[52px] sm:w-[52px]";

  return (
    <section className="sandstone relative clip-x py-24 sm:py-32">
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

        <div className="relative mt-14">
          <button
            type="button"
            onClick={() => step(-1)}
            disabled={edges.atStart}
            aria-controls={TRACK_ID}
            aria-label="Previous brands"
            className={`${arrow} left-0 -translate-x-1/3 min-[1440px]:-left-5 min-[1440px]:-translate-x-full`}
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            disabled={edges.atEnd}
            aria-controls={TRACK_ID}
            aria-label="Next brands"
            className={`${arrow} right-0 translate-x-1/3 min-[1440px]:-right-5 min-[1440px]:translate-x-full`}
          >
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </button>

          <motion.ul
            id={TRACK_ID}
            initial={reduced ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ staggerChildren: 0.07 }}
            ref={trackRef}
            className="no-scrollbar -mx-5 -my-6 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 py-6 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:scroll-px-0 lg:px-0"
          >
            {FLAGSHIP_BRANDS.map((brand, i) => (
              <motion.li
                key={brand.id}
                className="shrink-0 snap-start"
                variants={CARD_IN}
              >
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
              </motion.li>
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
