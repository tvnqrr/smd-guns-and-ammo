import PageHero from "@/components/ui/PageHero";
import BrandsDirectory from "@/components/brands/BrandsDirectory";
import { BRAND_ROSTER, FLAGSHIP_BRANDS } from "@/data/showroom";
import { pageMetadata } from "@/lib/site";
import { STORE_PHOTOS } from "@/data/media";

export const metadata = pageMetadata(
  "/brands",
  "Brands & Distributors",
  "GLOCK, SIG SAUER, Smith & Wesson, Ruger, Daniel Defense and more — the brands SMD GUNS & AMMO carries and special-orders through distributors in Goodyear, AZ.",
);

export default function BrandsPage() {
  return (
    <>
      <PageHero
        eyebrow="Brands & distributors"
        image={{ src: STORE_PHOTOS["ak-wall"].src, alt: "The AK wall at SMD GUNS & AMMO", credit: "The store's photo" }}
        title={
          <>
            Asked for <span className="text-blaze-grad">by name.</span>
          </>
        }
        intro="The five flagship lines people ask for most, then the full roster carried and special-ordered through distributors. Names only — no manufacturer logos, and nothing here is a claim of dealer status or partnership."
        aside={
          <div className="rounded-xl border border-line-brass bg-carbon/80 p-5">
            <p className="display text-[52px] text-bone">
              {FLAGSHIP_BRANDS.length + BRAND_ROSTER.length}
            </p>
            <p className="mono mt-1 text-[10px] uppercase tracking-[0.18em] text-sand">Brands in the directory</p>
            <p className="mt-4 text-[13px] leading-relaxed text-sand">
              Not an exhaustive list — if a maker isn&apos;t here, ask the counter about a special order.
            </p>
          </div>
        }
      />
      <BrandsDirectory />
    </>
  );
}
