import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Departments from "@/components/services/Departments";
import BriefBuilder from "@/components/services/BriefBuilder";
import { DEPARTMENTS } from "@/lib/business";
import { pageMetadata } from "@/lib/site";
import { STORE_PHOTOS } from "@/data/media";

export const metadata = pageMetadata(
  "/services",
  "FFL Transfers & Services",
  "Inbound and outbound FFL transfers, special orders, ammunition, optics fitting and first-time buyer guidance at SMD GUNS & AMMO in Goodyear, AZ. Build a counter brief before you visit.",
);

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="FFL transfers & services"
        image={{ src: STORE_PHOTOS["pcc-wall"].src, alt: "Pistol-caliber carbines on the wall at SMD GUNS & AMMO", position: "50% 40%", credit: "The store's photo" }}
        title={
          <>
            Transfers, orders <span className="text-blaze-grad">&amp; advice.</span>
          </>
        }
        intro="Five departments behind one counter: the showroom and special orders, ammunition, FFL transfers and compliance processing, optics and accessories, and unhurried first-time buyer guidance."
      >
        <div className="mt-8 flex flex-wrap gap-2">
          <Link href="#brief" className="btn btn-blaze arrow-glide">
            Build a counter brief <ArrowRight className="glide h-4 w-4" aria-hidden="true" />
          </Link>
          {DEPARTMENTS.map((d) => (
            <Link key={d.id} href={`#${d.id}`} className="btn btn-ghost !px-3.5 !py-3 !text-[12px]">
              {d.short}
            </Link>
          ))}
        </div>
      </PageHero>
      <Departments />
      <BriefBuilder />
    </>
  );
}
