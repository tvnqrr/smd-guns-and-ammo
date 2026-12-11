"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Navigation, Phone, Star } from "lucide-react";
import { BUSINESS, PICKUP_CHECKLIST } from "@/lib/business";
import { SCHEDULE, formatRange } from "@/lib/hours";
import { useStoreStatus } from "@/lib/useStoreStatus";
import StatusBadge from "@/components/ui/StatusBadge";
import { InstagramIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

/* Monday-first week for display; SCHEDULE is indexed Sunday = 0. */
const WEEK = [1, 2, 3, 4, 5, 6, 0].map((i) => SCHEDULE[i]);

export default function VisitPanel() {
  const status = useStoreStatus();
  const [copied, setCopied] = useState(false);

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS.addressOneLine);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="relative bg-obsidian pb-24" aria-label="Storefront details">
      <div className="wrap grid gap-5 lg:grid-cols-12">
        {/* Address card */}
        <Reveal className="lg:col-span-5">
          <div className="ticks flex h-full flex-col rounded-xl border border-line-brass bg-carbon p-7 sm:p-9">
            <p className="mono text-[10px] uppercase tracking-[0.22em] text-brass-bright">Goodyear storefront</p>
            <address className="display mt-5 text-[clamp(2.4rem,4.6vw,3.6rem)] not-italic text-bone">
              3673 S Bullard Ave
              <span className="block text-blaze-grad">Suite #122</span>
              <span className="mt-1 block text-[0.62em] text-sand">Goodyear, AZ 85338</span>
            </address>

            <div className="mt-7 grid gap-2 sm:grid-cols-2">
              <button type="button" onClick={copyAddress} className="btn btn-ghost">
                {copied ? <Check className="h-4 w-4 text-brass-bright" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                {copied ? "Address copied" : "Copy address"}
              </button>
              <a href={BUSINESS.phoneHref} className="btn btn-blaze">
                <Phone className="h-4 w-4" aria-hidden="true" /> {BUSINESS.phoneDisplay}
              </a>
              <a
                href={BUSINESS.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost arrow-glide sm:col-span-2"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" /> Get directions
                <ArrowUpRight className="glide glide-up h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <p className="sr-only" aria-live="polite">
              {copied ? "Address copied to clipboard" : ""}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-line-bone pt-6">
              <a
                href={BUSINESS.googleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mono inline-flex items-center gap-2 text-[12px] text-bone hover:text-blaze-bright"
              >
                <Star className="h-3.5 w-3.5 fill-brass-bright text-brass-bright" aria-hidden="true" />
                {BUSINESS.rating} · {BUSINESS.reviewCount} Google reviews
              </a>
              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mono inline-flex items-center gap-2 text-[12px] text-bone hover:text-blaze-bright"
              >
                <InstagramIcon className="h-3.5 w-3.5 text-brass-bright" />
                {BUSINESS.instagramHandle}
              </a>
            </div>

            <div className="mt-7 rounded-lg border border-line-bone bg-obsidian/50 p-5">
              <p className="mono text-[9.5px] uppercase tracking-[0.22em] text-brass-bright">Bring to pickup</p>
              <ul className="mt-3 space-y-2">
                {PICKUP_CHECKLIST.map((line) => (
                  <li key={line} className="flex gap-2.5 text-[13px] text-bone">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blaze-bright" aria-hidden="true" />
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        {/* Map + schedule */}
        <div className="grid gap-5 lg:col-span-7">
          <Reveal>
            <div className="ticks relative overflow-hidden rounded-xl border border-line-brass bg-carbon-2">
              <div className="relative aspect-[4/3] sm:aspect-[16/10]">
                <iframe
                  title="Map showing SMD GUNS & AMMO at 3673 S Bullard Ave #122, Goodyear, AZ"
                  src={BUSINESS.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full border-0"
                  style={{ filter: "grayscale(1) invert(0.9) sepia(0.3) hue-rotate(-12deg) contrast(0.95)" }}
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line-bone px-5 py-3">
                <p className="mono text-[10px] tracking-[0.16em] text-sand">33.4121° N · 112.3745° W</p>
                <a
                  href={BUSINESS.googleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mono inline-flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.16em] text-bone hover:text-blaze-bright"
                >
                  Open in Google Maps <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="rounded-xl border border-line-brass bg-carbon p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="mono text-[10px] uppercase tracking-[0.22em] text-brass-bright">Weekly schedule</p>
                <StatusBadge />
              </div>
              <ul className="mt-5 divide-y divide-line-bone border-y border-line-bone">
                {WEEK.map((day) => {
                  const isToday = status?.dayIndex === day.index;
                  return (
                    <li
                      key={day.day}
                      className={`relative flex items-center justify-between gap-4 py-3.5 pl-4 pr-2 ${
                        isToday ? "bg-blaze/[0.08]" : ""
                      }`}
                    >
                      {isToday && <span className="absolute inset-y-0 left-0 w-[3px] bg-blaze-bright" aria-hidden="true" />}
                      <span className={`text-[14px] ${isToday ? "font-semibold text-bone" : "text-sand"}`}>
                        {day.day}
                        {isToday && <span className="tag tag-blaze ml-3 align-middle">Today</span>}
                      </span>
                      <span className={`mono text-[13px] ${day.open === null ? "text-sand/70" : "text-bone"}`}>
                        {formatRange(day)}
                      </span>
                    </li>
                  );
                })}
              </ul>
              <p className="mono mt-4 text-[10.5px] leading-relaxed text-sand">
                Arizona time (MST) — Arizona doesn&apos;t observe daylight saving, so these hours never shift.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
