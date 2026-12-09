"use client";

import Image from "next/image";
import { BUSINESS, CREDIBILITY_IMAGE, SERVICE_AREA } from "@/lib/business";
import { HOURS_SUMMARY } from "@/lib/hours";
import {
  IconArrow,
  IconClock,
  IconInstagram,
  IconPin,
  IconStar,
  IconTransfer,
} from "./Brand";
import { Reveal, RevealGroup, RevealItem, SectionLabel } from "./Reveal";

const ITEMS = [
  {
    key: "rating",
    icon: IconStar,
    label: "Google rating",
    value: `${BUSINESS.rating} ★ · ${BUSINESS.reviewCount} reviews`,
    note: "Verified on the Google Business Profile",
    href: BUSINESS.googleUrl,
    external: true,
  },
  {
    key: "address",
    icon: IconPin,
    label: "Showroom",
    value: "3673 S Bullard Ave #122",
    note: "Goodyear, AZ 85338",
    href: BUSINESS.googleUrl,
    external: true,
  },
  {
    key: "hours",
    icon: IconClock,
    label: "Counter hours",
    value: "Mon – Fri 10–6 · Sat 10–3",
    note: "Closed Sunday",
    href: "#storefront",
    external: false,
  },
  {
    key: "transfers",
    icon: IconTransfer,
    label: "FFL transfers",
    value: "Inbound & outbound",
    note: "Processed in house at the counter",
    href: "#ffl-transfers",
    external: false,
  },
  {
    key: "instagram",
    icon: IconInstagram,
    label: "Instagram",
    value: BUSINESS.instagramHandle,
    note: "New arrivals and counter updates",
    href: BUSINESS.instagramUrl,
    external: true,
  },
] as const;

export default function Credibility() {
  return (
    <section className="relative border-b border-hairline bg-canvas py-20 sm:py-28">
      <div className="precision-grid-light absolute inset-0 opacity-60" />

      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-7">
        <div className="grid gap-12 lg:grid-cols-[1fr_minmax(0,0.85fr)] lg:items-end lg:gap-16">
          <div>
            <Reveal>
              <SectionLabel>Licensed retailer · West Valley</SectionLabel>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="font-display mt-6 max-w-[16ch] text-[clamp(1.9rem,4.6vw,3.3rem)] leading-[1.02] text-ink">
                The counter does the work a cart cannot.
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-6 max-w-[52ch] text-[15px] leading-relaxed text-ink-soft">
                Regulated products are not a checkout button. Everything here ends
                in a conversation, a visit, or a transfer logged in person — which
                is also how you end up with the right platform instead of the one
                that happened to be in stock somewhere else.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="mt-8 flex flex-wrap items-center gap-2">
                <span className="font-mono-spec text-[10px] uppercase tracking-[0.2em] text-ink-soft">
                  Serving
                </span>
                {SERVICE_AREA.map((place) => (
                  <span
                    key={place}
                    className="font-mono-spec rounded-full border border-hairline bg-surface px-3 py-1.5 text-[10.5px] uppercase tracking-[0.12em] text-ink-soft"
                  >
                    {place}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="media-zoom group relative aspect-[5/4] overflow-hidden rounded-2xl border border-hairline bg-surface lg:aspect-[4/3]">
            <Image
              src={CREDIBILITY_IMAGE.src}
              alt={CREDIBILITY_IMAGE.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 44vw"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 p-5">
              <span className="font-mono-spec rounded-full border border-white/20 bg-black/35 px-3 py-1.5 text-[9.5px] uppercase tracking-[0.18em] text-white/85 backdrop-blur-md">
                Stock photography
              </span>
            </div>
          </Reveal>
        </div>

        <RevealGroup className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-5">
          {ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <RevealItem key={item.key}>
                <a
                  href={item.href}
                  {...(item.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="brass-lift arrow-glide group flex h-full flex-col justify-between border border-transparent bg-surface p-6"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="h-[18px] w-[18px] text-brass" />
                    <IconArrow className="glide h-3.5 w-3.5 text-ink-soft/35 transition-colors group-hover:text-brass" />
                  </div>
                  <div className="mt-10">
                    <p className="font-mono-spec text-[9.5px] uppercase tracking-[0.2em] text-ink-soft/70">
                      {item.label}
                    </p>
                    <p className="font-mono-spec mt-2 text-[13px] font-medium leading-snug text-ink">
                      {item.value}
                    </p>
                    <p className="mt-1.5 text-[12px] leading-snug text-ink-soft">
                      {item.note}
                    </p>
                  </div>
                </a>
              </RevealItem>
            );
          })}
        </RevealGroup>

        <Reveal delay={0.08}>
          <div className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline sm:grid-cols-3">
            {HOURS_SUMMARY.map((row) => (
              <div
                key={row.label}
                className="flex items-baseline justify-between gap-4 bg-surface px-6 py-5"
              >
                <span className="font-mono-spec text-[10px] uppercase tracking-[0.2em] text-ink-soft">
                  {row.label}
                </span>
                <span className="font-mono-spec text-[13px] text-ink">{row.value}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
