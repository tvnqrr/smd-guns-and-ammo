"use client";

import Link from "next/link";
import { ArrowRight, Clock, MapPin, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { formatRange } from "@/lib/hours";
import { useStoreStatus } from "@/lib/useStoreStatus";
import StatusBadge from "@/components/ui/StatusBadge";

export default function CounterStatusBar() {
  const status = useStoreStatus();
  const today = status ? formatRange(status.today) : "Mon–Fri 10–6 · Sat 10–3";

  return (
    <section aria-label="Counter status" className="relative z-10 border-b border-line-brass bg-carbon">
      <div className="wrap grid grid-cols-2 lg:grid-cols-4">
        <div className="border-b border-r border-line-bone px-1 py-5 pr-4 sm:px-4 lg:border-b-0">
          <p className="mono text-[9.5px] uppercase tracking-[0.22em] text-sand">Counter status</p>
          <div className="mt-2.5">
            <StatusBadge showDetail={false} />
          </div>
          <p className="mono mt-1.5 text-[11px] text-sand">{status ? status.detail : "Arizona time"}</p>
        </div>
        <div className="border-b border-line-bone px-4 py-5 lg:border-b-0 lg:border-r">
          <p className="mono flex items-center gap-1.5 text-[9.5px] uppercase tracking-[0.22em] text-sand">
            <Clock className="h-3 w-3" aria-hidden="true" /> Today
          </p>
          <p className="mono mt-2.5 text-[13px] text-bone">{today}</p>
          <p className="mono mt-1.5 text-[11px] text-sand">Sun closed</p>
        </div>
        <Link
          href="/visit"
          className="group border-r border-line-bone px-1 py-5 pr-4 transition-colors hover:bg-carbon-2 sm:px-4"
        >
          <p className="mono flex items-center gap-1.5 text-[9.5px] uppercase tracking-[0.22em] text-sand">
            <MapPin className="h-3 w-3" aria-hidden="true" /> Storefront
          </p>
          <p className="mt-2.5 text-[13px] leading-snug text-bone">{BUSINESS.street}</p>
          <p className="mono mt-1.5 flex items-center gap-1.5 text-[11px] text-sand group-hover:text-blaze-bright">
            Goodyear, AZ <ArrowRight className="h-3 w-3" aria-hidden="true" />
          </p>
        </Link>
        <a href={BUSINESS.phoneHref} className="group px-4 py-5 transition-colors hover:bg-carbon-2">
          <p className="mono flex items-center gap-1.5 text-[9.5px] uppercase tracking-[0.22em] text-sand">
            <Phone className="h-3 w-3" aria-hidden="true" /> Call the counter
          </p>
          <p className="mono mt-2.5 text-[14px] text-bone group-hover:text-blaze-bright">
            {BUSINESS.phoneDisplay}
          </p>
          <p className="mono mt-1.5 text-[11px] text-sand">Live availability</p>
        </a>
      </div>
    </section>
  );
}
