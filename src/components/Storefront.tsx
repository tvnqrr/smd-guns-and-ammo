"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { BUSINESS, SERVICE_AREA, STOREFRONT_IMAGE } from "@/lib/business";
import { SCHEDULE, formatRange, getStoreStatus } from "@/lib/hours";
import {
  IconArrow,
  IconCheck,
  IconCopy,
  IconInstagram,
  IconPhone,
  IconPin,
} from "./Brand";
import { Reveal, SectionLabel } from "./Reveal";

export default function Storefront() {
  const [copied, setCopied] = useState(false);
  const [todayIndex, setTodayIndex] = useState<number | null>(null);

  useEffect(() => {
    const id = window.requestAnimationFrame(() =>
      setTodayIndex(getStoreStatus().dayIndex),
    );
    return () => window.cancelAnimationFrame(id);
  }, []);

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(
        `${BUSINESS.name}\n${BUSINESS.street}\n${BUSINESS.city}, ${BUSINESS.state} ${BUSINESS.zip}\n${BUSINESS.phoneRaw}`,
      );
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="storefront" className="relative scroll-mt-28 bg-canvas py-20 sm:py-28">
      <div className="precision-grid-light absolute inset-0 opacity-60" />

      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-7">
        <div className="max-w-[46ch]">
          <Reveal>
            <SectionLabel>Goodyear storefront</SectionLabel>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="font-display mt-6 text-[clamp(1.9rem,4.8vw,3.4rem)] leading-[1.02] text-ink">
              South Bullard Avenue, suite 122.
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-5 text-[15px] leading-relaxed text-ink-soft">
              Off South Bullard in Goodyear, a short drive from Avondale,
              Litchfield Park, Buckeye, Tolleson and Surprise. Park, walk in, and
              bring your ID.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          {/* Address + actions */}
          <Reveal className="overflow-hidden rounded-2xl border border-hairline bg-surface">
            <div className="media-zoom relative h-56 overflow-hidden sm:h-72">
              <Image
                src={STOREFRONT_IMAGE.src}
                alt={STOREFRONT_IMAGE.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 52vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/20 to-transparent" />
              <span className="font-mono-spec absolute right-4 top-4 rounded-full border border-white/20 bg-black/35 px-2.5 py-1 text-[9px] uppercase tracking-[0.18em] text-white/85 backdrop-blur-md">
                Stock photography
              </span>
              <div className="absolute inset-x-0 bottom-0 p-6">
                <span className="font-mono-spec flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-brass-bright">
                  <IconPin className="h-3.5 w-3.5" />
                  West Valley · Greater Phoenix
                </span>
                <p className="font-display mt-3 text-[20px] leading-snug text-white sm:text-[24px]">
                  {BUSINESS.street}
                </p>
                <p className="font-mono-spec mt-1 text-[13px] text-white/75">
                  {BUSINESS.city}, {BUSINESS.state} {BUSINESS.zip}
                </p>
              </div>
            </div>

            <div className="grid gap-px bg-hairline sm:grid-cols-2">
              <button
                type="button"
                onClick={copyAddress}
                className="arrow-glide flex items-center justify-between gap-3 bg-surface px-6 py-5 text-left transition-colors hover:bg-canvas"
              >
                <span>
                  <span className="font-mono-spec block text-[9.5px] uppercase tracking-[0.2em] text-ink-soft/70">
                    {copied ? "Copied" : "Copy address"}
                  </span>
                  <span className="mt-1.5 block text-[13px] text-ink">
                    {BUSINESS.addressOneLine}
                  </span>
                </span>
                {copied ? (
                  <IconCheck className="h-4 w-4 shrink-0 text-brass" />
                ) : (
                  <IconCopy className="h-4 w-4 shrink-0 text-ink-soft/50" />
                )}
              </button>

              <a
                href={BUSINESS.phoneHref}
                className="arrow-glide flex items-center justify-between gap-3 bg-surface px-6 py-5 transition-colors hover:bg-canvas"
              >
                <span>
                  <span className="font-mono-spec block text-[9.5px] uppercase tracking-[0.2em] text-ink-soft/70">
                    Call the counter
                  </span>
                  <span className="font-mono-spec mt-1.5 block text-[13px] text-ink">
                    {BUSINESS.phoneDisplay}
                  </span>
                </span>
                <IconPhone className="h-4 w-4 shrink-0 text-ink-soft/50" />
              </a>
            </div>

            <div className="grid gap-px border-t border-hairline bg-hairline sm:grid-cols-2">
              <a
                href={BUSINESS.googleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="arrow-glide flex items-center justify-between gap-3 bg-obsidian px-6 py-5 text-ink-inv transition-colors hover:bg-brass"
              >
                <span className="text-[13.5px] font-medium">View on Google / Get directions</span>
                <IconArrow className="glide h-4 w-4" />
              </a>
              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="arrow-glide flex items-center justify-between gap-3 bg-surface px-6 py-5 text-ink transition-colors hover:bg-canvas"
              >
                <span className="flex items-center gap-2.5 text-[13.5px] font-medium">
                  <IconInstagram className="h-4 w-4 text-brass" />
                  Follow {BUSINESS.instagramHandle}
                </span>
                <IconArrow className="glide h-4 w-4 text-ink-soft/50" />
              </a>
            </div>
          </Reveal>

          {/* Weekly schedule + communities */}
          <Reveal delay={0.08} className="flex flex-col gap-5">
            <div className="overflow-hidden rounded-2xl border border-hairline bg-surface">
              <div className="flex items-center justify-between border-b border-hairline px-6 py-5">
                <span className="font-mono-spec text-[10px] uppercase tracking-[0.22em] text-ink-soft">
                  Weekly hours
                </span>
                <span className="font-mono-spec text-[10px] uppercase tracking-[0.18em] text-brass">
                  America/Phoenix
                </span>
              </div>
              <dl className="divide-y divide-hairline">
                {SCHEDULE.map((d) => {
                  const isToday = todayIndex === d.index;
                  const closed = d.open === null;
                  return (
                    <div
                      key={d.day}
                      className={`flex items-center justify-between gap-4 px-6 py-3.5 ${
                        isToday ? "bg-brass/[0.07]" : ""
                      }`}
                    >
                      <dt className="flex items-center gap-2.5">
                        {isToday && (
                          <span className="h-1.5 w-1.5 rounded-full bg-amber" aria-hidden="true" />
                        )}
                        <span
                          className={`font-mono-spec text-[12.5px] ${
                            isToday ? "font-medium text-ink" : "text-ink-soft"
                          }`}
                        >
                          {d.day}
                        </span>
                        {isToday && (
                          <span className="font-mono-spec rounded-full bg-brass/15 px-2 py-0.5 text-[9px] uppercase tracking-[0.14em] text-brass">
                            Today
                          </span>
                        )}
                      </dt>
                      <dd
                        className={`font-mono-spec text-[12.5px] ${
                          closed ? "text-ink-soft/50" : isToday ? "text-ink" : "text-ink-soft"
                        }`}
                      >
                        {formatRange(d)}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </div>

            <div className="flex-1 rounded-2xl border border-hairline bg-surface p-6">
              <span className="font-mono-spec text-[10px] uppercase tracking-[0.22em] text-ink-soft">
                West Valley communities served
              </span>
              <div className="mt-5 flex flex-wrap gap-2">
                {SERVICE_AREA.map((place) => (
                  <span
                    key={place}
                    className="brass-lift font-mono-spec rounded-full border border-hairline px-3.5 py-2 text-[11px] tracking-[0.06em] text-ink-soft"
                  >
                    {place}
                  </span>
                ))}
              </div>
              <p className="mt-6 text-[13px] leading-relaxed text-ink-soft">
                Greater Phoenix customers are welcome at the counter during open
                hours. For anything regulated, pickup and processing happen in
                person at the Goodyear storefront.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
