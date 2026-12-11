import Link from "next/link";
import { ArrowUpRight, MapPin, Phone, Star } from "lucide-react";
import { BUSINESS, NAV_LINKS, SERVICE_AREA } from "@/lib/business";
import { HOURS_SUMMARY } from "@/lib/hours";
import { Ridge, TopoLines } from "@/components/art/Backdrops";
import Crest from "@/components/ui/Crest";
import { InstagramIcon } from "@/components/ui/Icons";
import StatusBadge from "@/components/ui/StatusBadge";

const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="relative clip-x border-t border-line-brass bg-obsidian">
      <TopoLines className="pointer-events-none absolute inset-0 h-full w-full opacity-60" />
      <div
        className="pointer-events-none absolute -bottom-40 left-1/2 h-[420px] w-[900px] -translate-x-1/2 rounded-full blur-[120px]"
        style={{ background: "radial-gradient(closest-side, rgba(234,88,12,0.28), transparent)" }}
      />

      <div className="wrap relative pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4">
              <Crest size={58} />
              <div>
                <p className="display text-[34px] text-bone">SMD Guns &amp; Ammo</p>
                <p className="mono mt-1 text-[10px] uppercase tracking-[0.22em] text-sand">
                  {BUSINESS.descriptor}
                </p>
              </div>
            </div>
            <p className="mt-6 max-w-[46ch] text-[14px] leading-relaxed text-sand">
              Firearms, ammunition, optics and in-house FFL transfers on South Bullard Avenue.
              Every purchase and transfer is completed in person at the counter.
            </p>
            <a
              href={BUSINESS.googleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="arrow-glide mt-6 inline-flex items-center gap-2 rounded-md border border-line-brass px-3.5 py-2.5 text-[12.5px] text-bone transition-colors hover:border-line-blaze"
            >
              <Star className="h-3.5 w-3.5 fill-brass-bright text-brass-bright" aria-hidden="true" />
              <span className="mono">
                {BUSINESS.rating} · {BUSINESS.reviewCount} Google reviews
              </span>
              <ArrowUpRight className="glide glide-up h-3.5 w-3.5 text-sand" aria-hidden="true" />
            </a>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="eyebrow">Visit</p>
              <a
                href={BUSINESS.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex items-start gap-2.5 text-[14px] leading-snug text-bone hover:text-blaze-bright"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass-bright" aria-hidden="true" />
                <span>
                  {BUSINESS.street}
                  <br />
                  {BUSINESS.city}, {BUSINESS.state} {BUSINESS.zip}
                </span>
              </a>
              <a
                href={BUSINESS.phoneHref}
                className="mono mt-4 flex items-center gap-2.5 text-[14px] text-bone hover:text-blaze-bright"
              >
                <Phone className="h-4 w-4 text-brass-bright" aria-hidden="true" />
                {BUSINESS.phoneDisplay}
              </a>
              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mono mt-4 flex items-center gap-2.5 text-[13px] text-bone hover:text-blaze-bright"
              >
                <InstagramIcon className="h-4 w-4 text-brass-bright" />
                {BUSINESS.instagramHandle}
              </a>
            </div>

            <div>
              <p className="eyebrow">Counter hours</p>
              <dl className="mt-5 space-y-2.5">
                {HOURS_SUMMARY.map((row) => (
                  <div key={row.label} className="flex justify-between gap-4 border-b border-line-bone pb-2.5">
                    <dt className="text-[13px] text-sand">{row.label}</dt>
                    <dd className="mono text-[12.5px] text-bone">{row.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-4">
                <StatusBadge />
              </div>
            </div>

            <div>
              <p className="eyebrow">Explore</p>
              <ul className="mt-5 space-y-2.5">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-[14px] text-bone hover:text-blaze-bright">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mono mt-6 text-[10px] uppercase leading-relaxed tracking-[0.14em] text-sand">
                Serving {SERVICE_AREA.join(" · ")}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-4 border-t border-line-bone pt-8 text-[12px] leading-relaxed text-sand lg:grid-cols-3">
          <p>
            <span className="text-bone">No online sales of regulated items.</span> Firearm purchases
            and transfers are completed in person at the counter with a federal background check.
          </p>
          <p>
            <span className="text-bone">Sample catalog.</span> Inventory shown is a sample showroom
            &amp; special-order catalog — confirm live availability by phone. No prices are listed.
          </p>
          <p>
            <span className="text-bone">Affiliate disclosure.</span> Some product links may be
            affiliate links; the store may earn a commission on orders placed through them at no
            extra cost to you. <a href="/credits" className="text-bone underline-offset-2 hover:text-blaze-bright hover:underline">Photo credits</a>.
          </p>
        </div>

        <p className="mono py-8 text-[10.5px] uppercase tracking-[0.16em] text-sand/70">
          © {YEAR} {BUSINESS.name} · {BUSINESS.city}, Arizona
        </p>
      </div>

      <Ridge className="relative block h-16 w-full sm:h-24" fill="#14110E" />
    </footer>
  );
}
