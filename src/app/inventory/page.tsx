import PageHero from "@/components/ui/PageHero";
import InventoryExplorer from "@/components/inventory/InventoryExplorer";
import { INVENTORY, MAKERS, CALIBER_FILTERS } from "@/data/showroom";
import { pageMetadata } from "@/lib/site";
import { STORE_PHOTOS } from "@/data/media";

export const metadata = pageMetadata(
  "/inventory",
  "Showroom Inventory",
  "Search and filter a sample showroom & special-order catalog of handguns, rifles, shotguns, optics and ammunition at SMD GUNS & AMMO in Goodyear, AZ. Call for price and live availability.",
);

const STATS = [
  { value: INVENTORY.length, label: "Sample listings" },
  { value: MAKERS.length, label: "Makers" },
  { value: CALIBER_FILTERS.length, label: "Calibers" },
];

export default function InventoryPage() {
  return (
    <>
      <PageHero
        eyebrow="Showroom inventory"
        image={{ src: STORE_PHOTOS["hk-wall"].src, alt: "The HK wall at SMD GUNS & AMMO", credit: "The store's photo" }}
        title={
          <>
            The counter, <span className="text-blaze-grad">catalogued.</span>
          </>
        }
        intro="Handguns, rifles, shotguns, optics and ammunition — every item shown with a real photo of that model, several taken by the store itself. This is a sample showroom & special-order catalog — every price is “call for price”, availability is confirmed by phone, and firearms are transferred in person at the counter."
        aside={
          <div className="grid grid-cols-3 overflow-hidden rounded-xl border border-line-brass bg-carbon/80">
            {STATS.map((s) => (
              <div key={s.label} className="border-r border-line-bone px-4 py-5 last:border-r-0">
                <p className="display text-[44px] text-bone">{s.value}</p>
                <p className="mono mt-1 text-[9.5px] uppercase tracking-[0.18em] text-sand">{s.label}</p>
              </div>
            ))}
          </div>
        }
      />
      <InventoryExplorer />
    </>
  );
}
