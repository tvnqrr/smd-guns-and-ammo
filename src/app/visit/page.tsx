import PageHero from "@/components/ui/PageHero";
import VisitPanel from "@/components/visit/VisitPanel";
import StatusBadge from "@/components/ui/StatusBadge";
import { Reveal } from "@/components/ui/Reveal";
import { SERVICE_AREA } from "@/lib/business";
import { pageMetadata } from "@/lib/site";
import { STORE_PHOTOS } from "@/data/media";
import { ParallaxImage } from "@/components/motion/Scroll";

export const metadata = pageMetadata(
  "/visit",
  "Visit the Goodyear Storefront",
  "SMD GUNS & AMMO, 3673 S Bullard Ave #122, Goodyear, AZ 85338. Directions, live counter hours in Arizona time and the West Valley communities we serve. Call (623) 398-9058.",
);

export default function VisitPage() {
  return (
    <>
      <PageHero
        eyebrow="Visit the counter"
        image={{ src: STORE_PHOTOS["desert-range"].src, alt: "A range day in the Arizona desert, posted by the store", position: "50% 60%", credit: "The store's photo" }}
        title={
          <>
            South Bullard, <span className="text-blaze-grad">Goodyear.</span>
          </>
        }
        intro="Everything ends here — at the counter. Copy the address, check today's hours in Arizona time, and call ahead for live availability."
        aside={
          <div className="rounded-xl border border-line-brass bg-carbon/80 p-5">
            <p className="mono text-[9.5px] uppercase tracking-[0.22em] text-brass-bright">Right now</p>
            <div className="mt-3">
              <StatusBadge />
            </div>
          </div>
        }
      />
      <VisitPanel />

      <section className="relative h-[70svh] min-h-[420px]">
        <ParallaxImage
          src={STORE_PHOTOS["colt-el-gallo"].src}
          alt="An engraved Colt resting on the SMD GUNS & AMMO shirt printed with the store address"
          strength={90}
          className="!absolute inset-0"
          position="40% 45%"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-obsidian/60" />
        <div className="wrap relative flex h-full flex-col justify-end pb-14">
          <p className="eyebrow">3673 S Bullard Ave #122</p>
          <p className="display mt-4 max-w-[14ch] text-[clamp(2.8rem,7vw,6rem)] text-bone">It&apos;s even on the shirt.</p>
          <p className="mono mt-3 text-[10px] uppercase tracking-[0.18em] text-bone/70">The store&apos;s photo · @smd_gunsnammo</p>
        </div>
      </section>

      <section className="sandstone relative clip-x py-20">
        <div className="grid-schematic-ink pointer-events-none absolute inset-0" />
        <div className="wrap relative grid gap-8 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-5">
            <span className="eyebrow">West Valley service area</span>
            <h2 className="display mt-5 text-[clamp(2.6rem,5.6vw,4.4rem)] text-charcoal">
              Six cities, <span className="text-blaze">one counter.</span>
            </h2>
            <p className="mt-4 max-w-[48ch] text-[14.5px] leading-relaxed text-umber">
              Customers come in from across the West Valley. Wherever you&apos;re driving from, call
              ahead so what you&apos;re after is ready to look at.
            </p>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-7">
            <ul className="flex flex-wrap gap-2.5">
              {SERVICE_AREA.map((place, i) => (
                <li
                  key={place}
                  className={`tactile rounded-md border px-4 py-3 text-[15px] ${
                    i === 0
                      ? "border-charcoal bg-charcoal text-bone"
                      : "border-line-charcoal bg-[#FBF7F0] text-charcoal"
                  }`}
                >
                  <span className="mono mr-2 text-[10px] tracking-[0.16em] text-blaze">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {place}
                  {i === 0 && <span className="mono ml-2 text-[10px] uppercase tracking-[0.16em] text-brass-bright">Home base</span>}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}
