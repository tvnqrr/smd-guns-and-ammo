"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { STORE_PHOTOS } from "@/data/media";
import { Reveal, SectionHead } from "@/components/ui/Reveal";

const STEPS = [
  {
    n: "01",
    title: "Browse or ask",
    body: "Look through the sample catalog and the brands directory — or just call. Live availability is always confirmed by phone.",
    photo: STORE_PHOTOS["hk-wall"],
    alt: "The HK wall at SMD GUNS & AMMO",
  },
  {
    n: "02",
    title: "Build a counter brief",
    body: "For a special order or an inbound FFL transfer, the brief builder lays out what you need before you arrive.",
    photo: STORE_PHOTOS["glock-43x-mos"],
    alt: "Glock 43X MOS pistols in their cases at the counter",
  },
  {
    n: "03",
    title: "Pick up in person",
    body: "Bring a valid government photo ID and current Arizona address verification. The background check is completed at the counter.",
    photo: STORE_PHOTOS["glock-gen6-case"],
    alt: "Glock Gen6 pistols in the SMD display case",
  },
];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

function StackCard({
  step,
  index,
  total,
  progress,
}: {
  step: (typeof STEPS)[number];
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = index / total;
  const target = 1 - (total - index - 1) * 0.05;
  const scale = useTransform(() => 1 - (1 - target) * clamp01((progress.get() - start) / (1 - start)));
  const imgScale = useTransform(() => 1.18 - clamp01((progress.get() - start + 0.25) / 0.5) * 0.18);

  return (
    <div className="sticky flex h-[78svh] items-start" style={{ top: `calc(116px + ${index * 26}px)` }}>
      <motion.article
        style={{ scale }}
        className="grid h-[68svh] min-h-[440px] w-full origin-top grid-rows-[minmax(0,1fr)_auto] overflow-hidden rounded-2xl border border-line-charcoal bg-[#FBF7F0] shadow-[0_-20px_60px_-30px_rgba(20,17,14,0.45)] md:h-[62svh] md:min-h-[420px] md:grid-cols-2 md:grid-rows-1"
      >
        {/* Photo: on top of the card on phones, right half from tablet up */}
        <div className="relative min-h-0 overflow-hidden md:order-last">
          <motion.div style={{ scale: imgScale }} className="absolute inset-0">
            <Image
              src={step.photo.src}
              alt={step.alt}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </motion.div>
          <span className="display absolute left-0 top-0 rounded-br-2xl bg-[#FBF7F0] px-5 pb-1.5 pt-3 text-[52px] leading-none text-blaze md:hidden">
            {step.n}
          </span>
        </div>
        <div className="flex flex-col justify-between p-6 sm:p-10">
          <span className="display hidden text-[clamp(4rem,9vw,7.5rem)] leading-none text-blaze md:block">
            {step.n}
          </span>
          <div>
            <h3 className="display text-[clamp(2.2rem,4.4vw,3.6rem)] text-charcoal">{step.title}</h3>
            <p className="mt-3 max-w-[42ch] text-[14.5px] leading-relaxed text-umber md:mt-4 md:text-[15px]">
              {step.body}
            </p>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export default function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section className="sandstone relative py-24 sm:py-28">
      <div className="grid-schematic-ink pointer-events-none absolute inset-0" />
      <div className="wrap relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead
            tone="light"
            eyebrow="How buying works here"
            title={
              <>
                Online to look. <span className="text-blaze">In person</span> to buy.
              </>
            }
            intro="There's no cart and no checkout on this site for regulated items. Every firearm purchase and transfer ends at the counter in Goodyear."
          />
          <Reveal delay={0.12} className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Link href="/visit" className="btn btn-ink arrow-glide magnetic">
              Plan your visit <ArrowRight className="glide h-4 w-4" aria-hidden="true" />
            </Link>
            <a href={BUSINESS.phoneHref} className="btn btn-outline-ink magnetic">
              <Phone className="h-4 w-4" aria-hidden="true" /> {BUSINESS.phoneDisplay}
            </a>
          </Reveal>
        </div>

        {reduced ? (
          <div className="mt-12 grid gap-4">
            {STEPS.map((step) => (
              <article key={step.n} className="overflow-hidden rounded-2xl border border-line-charcoal bg-[#FBF7F0] md:grid md:grid-cols-2">
                <div className="relative aspect-[16/10] md:order-last md:aspect-auto">
                  <Image src={step.photo.src} alt={step.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                </div>
                <div className="p-7">
                  <span className="display text-[54px] leading-none text-blaze">{step.n}</span>
                  <h3 className="display mt-3 text-[36px] text-charcoal">{step.title}</h3>
                  <p className="mt-2 text-[15px] text-umber">{step.body}</p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div ref={ref} className="relative mt-12" style={{ height: `${STEPS.length * 78}svh` }}>
            {STEPS.map((step, i) => (
              <StackCard key={step.n} step={step} index={i} total={STEPS.length} progress={scrollYProgress} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
