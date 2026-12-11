import { Ridge, TopoLines } from "@/components/art/Backdrops";
import { Reveal } from "./Reveal";

/** Shared top band for the inner routes. */
export default function PageHero({
  eyebrow,
  title,
  intro,
  children,
  aside,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  children?: React.ReactNode;
  aside?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-obsidian">
      <TopoLines className="pointer-events-none absolute inset-0 h-full w-full" />
      <div
        className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full blur-[130px]"
        style={{ background: "radial-gradient(closest-side, rgba(249,115,22,0.32), rgba(245,158,11,0.08), transparent)" }}
      />
      <div className="wrap relative grid gap-10 pb-20 pt-16 sm:pt-20 lg:grid-cols-12 lg:items-end lg:pb-24">
        <div className="lg:col-span-8">
          <Reveal>
            <span className="eyebrow">{eyebrow}</span>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="display mt-5 text-[clamp(3.2rem,9vw,7.6rem)] text-bone">{title}</h1>
          </Reveal>
          {intro && (
            <Reveal delay={0.12}>
              <p className="mt-6 max-w-[62ch] text-[16px] leading-relaxed text-sand">{intro}</p>
            </Reveal>
          )}
          {children && <Reveal delay={0.18}>{children}</Reveal>}
        </div>
        {aside && (
          <Reveal delay={0.2} className="lg:col-span-4">
            {aside}
          </Reveal>
        )}
      </div>
      <Ridge className="pointer-events-none absolute inset-x-0 bottom-0 h-10 w-full sm:h-14" fill="#090807" />
    </section>
  );
}
