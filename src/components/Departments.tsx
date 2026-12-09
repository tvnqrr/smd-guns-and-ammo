"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BUSINESS,
  DEPARTMENTS,
  FILTERS,
  type Department,
  type FilterId,
} from "@/lib/business";
import {
  IconArrow,
  IconCheck,
  IconClose,
  IconPhone,
  IconRounds,
  IconScope,
  IconShield,
  IconTarget,
  IconTransfer,
} from "./Brand";
import { Reveal, SectionLabel } from "./Reveal";

const EASE = [0.22, 1, 0.36, 1] as const;

const DEPT_ICON: Record<string, (p: { className?: string }) => React.ReactElement> = {
  "firearms-showroom": IconTarget,
  ammunition: IconRounds,
  "ffl-transfers": IconTransfer,
  "optics-accessories": IconScope,
  consultation: IconShield,
};

function Drawer({
  dept,
  onClose,
}: {
  dept: Department;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const Icon = DEPT_ICON[dept.id] ?? IconTarget;

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex justify-end"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <button
        type="button"
        aria-label="Close department details"
        onClick={onClose}
        className="absolute inset-0 bg-obsidian/70 backdrop-blur-sm"
      />

      <motion.aside
        role="dialog"
        aria-modal="true"
        aria-label={dept.name}
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ duration: 0.55, ease: EASE }}
        className="thin-scroll relative flex h-full w-full max-w-[560px] flex-col overflow-y-auto border-l border-hairline-inv bg-obsidian"
      >
        <div className="precision-grid absolute inset-0 opacity-50" />

        <div className="relative">
          <div className="media-zoom relative h-48 overflow-hidden sm:h-60">
            <Image
              src={dept.image.src}
              alt={dept.image.alt}
              fill
              sizes="560px"
              className="object-cover opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/55 to-transparent" />
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close department details"
            className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-hairline-inv bg-obsidian/70 text-ink-inv backdrop-blur-md transition-colors hover:border-brass-bright hover:text-brass-bright"
          >
            <IconClose className="h-4 w-4" />
          </button>

          <div className="relative -mt-14 px-6 pb-10 sm:px-8">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-hairline-inv bg-obsidian/80 text-brass-bright backdrop-blur-md">
                <Icon className="h-[18px] w-[18px]" />
              </span>
              <span className="font-mono-spec text-[10px] uppercase tracking-[0.22em] text-brass-bright">
                Dept {dept.index}
              </span>
            </div>

            <h3 className="font-display mt-5 text-[clamp(1.5rem,4.4vw,2.1rem)] leading-[1.06] text-ink-inv">
              {dept.name}
            </h3>
            <p className="mt-4 text-[14.5px] leading-relaxed text-ink-inv-soft">
              {dept.detail}
            </p>

            <div className="mt-9">
              <p className="font-mono-spec text-[9.5px] uppercase tracking-[0.22em] text-brass-bright">
                Popular categories
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {dept.categories.map((c) => (
                  <span
                    key={c}
                    className="font-mono-spec rounded-full border border-hairline-inv bg-white/[0.04] px-3 py-1.5 text-[10.5px] tracking-[0.04em] text-ink-inv-soft"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-9">
              <p className="font-mono-spec text-[9.5px] uppercase tracking-[0.22em] text-brass-bright">
                Sourcing &amp; turnaround
              </p>
              <dl className="mt-4 divide-y divide-white/[0.08] overflow-hidden rounded-xl border border-hairline-inv">
                {dept.turnaround.map((row) => (
                  <div
                    key={row.label}
                    className="flex flex-col gap-1 bg-white/[0.03] px-4 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                  >
                    <dt className="font-mono-spec text-[10px] uppercase tracking-[0.18em] text-ink-inv-soft">
                      {row.label}
                    </dt>
                    <dd className="text-right text-[12.5px] text-ink-inv sm:max-w-[60%]">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-9">
              <p className="font-mono-spec text-[9.5px] uppercase tracking-[0.22em] text-brass-bright">
                Bring this to pickup
              </p>
              <ul className="mt-4 space-y-2.5">
                {dept.checklist.map((c) => (
                  <li key={c} className="flex items-start gap-3 text-[13px] text-ink-inv-soft">
                    <IconCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brass-bright" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href="#inquiry"
                onClick={onClose}
                className="arrow-glide flex flex-1 items-center justify-between gap-4 rounded-full bg-brass px-5 py-4 text-[13.5px] font-medium text-white transition-colors hover:bg-brass-bright"
              >
                Start Inquiry
                <IconArrow className="glide h-4 w-4" />
              </a>
              <a
                href={BUSINESS.phoneHref}
                className="font-mono-spec flex items-center justify-center gap-2.5 rounded-full border border-hairline-inv px-5 py-4 text-[13px] text-ink-inv transition-colors hover:border-brass-bright hover:text-brass-bright"
              >
                <IconPhone className="h-4 w-4" />
                {BUSINESS.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </motion.aside>
    </motion.div>
  );
}

export default function Departments() {
  const [filter, setFilter] = useState<FilterId>("all");
  const [open, setOpen] = useState<Department | null>(null);

  const visible = useMemo(
    () =>
      filter === "all"
        ? DEPARTMENTS
        : DEPARTMENTS.filter((d) => d.tags.includes(filter)),
    [filter],
  );

  return (
    <section id="departments" className="relative scroll-mt-28 bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-7">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[46ch]">
            <Reveal>
              <SectionLabel>Departments</SectionLabel>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="font-display mt-6 text-[clamp(1.9rem,4.8vw,3.4rem)] leading-[1.02] text-ink">
                Five counters, one storefront.
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-5 text-[15px] leading-relaxed text-ink-soft">
                Filter by what you came in for, then open a department to see the
                categories we keep, how special orders are sourced, and exactly what
                to bring when you pick up.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="flex flex-wrap gap-1.5 rounded-2xl border border-hairline bg-canvas p-1.5">
              {FILTERS.map((f) => {
                const active = filter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFilter(f.id)}
                    aria-pressed={active}
                    className={`relative rounded-xl px-3.5 py-2.5 text-[12px] transition-colors sm:text-[12.5px] ${
                      active ? "text-white" : "text-ink-soft hover:text-ink"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="dept-pill"
                        className="absolute inset-0 rounded-xl bg-obsidian"
                        transition={{ type: "spring", stiffness: 380, damping: 34 }}
                      />
                    )}
                    <span className="relative hidden sm:inline">{f.label}</span>
                    <span className="relative sm:hidden">{f.short}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        <motion.div layout className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((dept) => {
              const Icon = DEPT_ICON[dept.id] ?? IconTarget;
              return (
                <motion.button
                  key={dept.id}
                  type="button"
                  layout
                  onClick={() => setOpen(dept)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12, transition: { duration: 0.22 } }}
                  transition={{ duration: 0.55, ease: EASE }}
                  className="brass-lift media-zoom arrow-glide group flex flex-col overflow-hidden rounded-2xl border border-hairline bg-canvas text-left"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={dept.image.src}
                      alt={dept.image.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/15 to-transparent" />
                    <span className="font-mono-spec absolute left-4 top-4 rounded-full border border-white/20 bg-black/35 px-2.5 py-1 text-[9.5px] uppercase tracking-[0.18em] text-white/90 backdrop-blur-md">
                      {dept.index}
                    </span>
                    <span className="absolute bottom-4 left-4 flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-black/40 text-white backdrop-blur-md">
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-[17.5px] leading-snug text-ink">
                      {dept.name}
                    </h3>
                    <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-ink-soft">
                      {dept.blurb}
                    </p>
                    <span className="font-mono-spec mt-6 flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-brass">
                      Open department
                      <IconArrow className="glide h-3.5 w-3.5" />
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {open && <Drawer dept={open} onClose={() => setOpen(null)} />}
      </AnimatePresence>
    </section>
  );
}
