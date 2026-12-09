import { BUSINESS, NAV_LINKS, SERVICE_AREA } from "@/lib/business";
import { HOURS_SUMMARY } from "@/lib/hours";
import { IconArrow, IconInstagram, IconPhone, IconStar } from "./Brand";
import LogoMark from "./LogoMark";

export default function Footer() {
  const year = 2026;

  return (
    <footer className="relative overflow-hidden bg-obsidian pt-20 pb-10 sm:pt-24">
      <div className="precision-grid absolute inset-0 opacity-60" />
      <div
        className="absolute -right-[12%] top-[-20%] h-[420px] w-[420px] rounded-full blur-[150px]"
        style={{ background: "radial-gradient(circle, rgba(180,83,9,0.22), transparent 70%)" }}
      />

      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-7">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <span className="flex items-center gap-3 text-ink-inv">
              <LogoMark size={44} tone="dark" />
              <span className="flex flex-col leading-none">
                <span className="font-display text-[18px]">{BUSINESS.name}</span>
                <span className="font-mono-spec mt-1.5 text-[9.5px] uppercase tracking-[0.26em] text-ink-inv-soft">
                  Licensed firearms retailer
                </span>
              </span>
            </span>

            <p className="mt-6 max-w-[40ch] text-[13.5px] leading-relaxed text-ink-inv-soft">
              {BUSINESS.tagline} for Goodyear and the West Valley. In-store
              consultation, FFL transfer intake and inventory inquiry — no online
              cart, no checkout for regulated items.
            </p>

            <a
              href={BUSINESS.googleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-spec mt-7 inline-flex items-center gap-2 rounded-full border border-hairline-inv bg-white/[0.04] px-3.5 py-2 text-[10px] uppercase tracking-[0.16em] text-ink-inv transition-colors hover:border-brass-bright hover:text-brass-bright"
            >
              <IconStar className="h-3.5 w-3.5 text-amber" />
              {BUSINESS.rating} ★ ({BUSINESS.reviewCount} reviews)
            </a>
          </div>

          <div>
            <span className="font-mono-spec text-[9.5px] uppercase tracking-[0.24em] text-brass-bright">
              Visit
            </span>
            <address className="mt-5 not-italic">
              <a
                href={BUSINESS.googleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="arrow-glide block text-[13.5px] leading-relaxed text-ink-inv transition-colors hover:text-brass-bright"
              >
                {BUSINESS.street}
                <br />
                {BUSINESS.city}, {BUSINESS.state} {BUSINESS.zip}
              </a>
              <a
                href={BUSINESS.phoneHref}
                className="font-mono-spec mt-4 flex items-center gap-2 text-[13px] text-ink-inv transition-colors hover:text-brass-bright"
              >
                <IconPhone className="h-3.5 w-3.5" />
                {BUSINESS.phoneDisplay}
              </a>
              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-spec mt-3 flex items-center gap-2 text-[13px] text-ink-inv-soft transition-colors hover:text-brass-bright"
              >
                <IconInstagram className="h-3.5 w-3.5" />
                {BUSINESS.instagramHandle}
              </a>
            </address>

            <dl className="mt-7 space-y-2">
              {HOURS_SUMMARY.map((row) => (
                <div key={row.label} className="flex items-baseline justify-between gap-4">
                  <dt className="font-mono-spec text-[11px] uppercase tracking-[0.14em] text-ink-inv-soft">
                    {row.label}
                  </dt>
                  <dd className="font-mono-spec text-[12px] text-ink-inv">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <span className="font-mono-spec text-[9.5px] uppercase tracking-[0.24em] text-brass-bright">
              Sections
            </span>
            <nav className="mt-5 flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="arrow-glide flex items-center justify-between gap-4 text-[13.5px] text-ink-inv-soft transition-colors hover:text-ink-inv"
                >
                  {link.label}
                  <IconArrow className="glide h-3.5 w-3.5 opacity-40" />
                </a>
              ))}
            </nav>

            <span className="font-mono-spec mt-8 block text-[9.5px] uppercase tracking-[0.24em] text-brass-bright">
              Service area
            </span>
            <p className="font-mono-spec mt-4 text-[11.5px] leading-relaxed text-ink-inv-soft">
              {SERVICE_AREA.join(" · ")}
            </p>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-hairline-inv pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono-spec text-[10.5px] uppercase tracking-[0.16em] text-ink-inv-soft/70">
            © {year} {BUSINESS.name} · Goodyear, Arizona
          </p>
          <p className="font-mono-spec max-w-[62ch] text-[10.5px] leading-relaxed text-ink-inv-soft/60">
            All firearm and ammunition sales and transfers are completed in person
            at the Goodyear storefront, subject to a federal background check and
            applicable federal, state and local law. Photography on this site is
            licensed stock imagery.
          </p>
        </div>
      </div>
    </footer>
  );
}
