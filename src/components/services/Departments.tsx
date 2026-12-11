import { Check } from "lucide-react";
import { DEPARTMENTS } from "@/lib/business";
import { DepartmentGlyph } from "@/components/ui/Icons";
import { Reveal, SectionHead } from "@/components/ui/Reveal";

export default function Departments() {
  return (
    <section id="departments" className="sandstone relative scroll-mt-28 overflow-hidden py-24 sm:py-28">
      <div className="grid-schematic-ink pointer-events-none absolute inset-0" />
      <div className="wrap relative">
        <SectionHead
          tone="light"
          eyebrow="Five departments"
          title={
            <>
              One counter, <span className="text-blaze">five desks.</span>
            </>
          }
          intro="Everything the store does, in detail — what each desk covers, how long things take, and what to bring."
        />

        <div className="mt-14 space-y-5">
          {DEPARTMENTS.map((d) => (
            <Reveal key={d.id}>
              <article
                id={d.id}
                className="tactile grid scroll-mt-36 gap-8 rounded-xl border border-line-charcoal bg-[#FBF7F0] p-7 sm:p-9 lg:grid-cols-12"
              >
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-md bg-charcoal text-brass-bright">
                      <DepartmentGlyph icon={d.icon} />
                    </span>
                    <span className="mono text-[11px] tracking-[0.2em] text-umber">DESK {d.index}</span>
                  </div>
                  <h3 className="display mt-5 text-[clamp(2rem,3.4vw,2.8rem)] text-charcoal">{d.name}</h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-umber">{d.blurb}</p>
                </div>

                <div className="lg:col-span-4">
                  <p className="text-[14px] leading-relaxed text-charcoal">{d.detail}</p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {d.categories.map((c) => (
                      <span key={c} className="rounded-md border border-line-charcoal px-2.5 py-1.5 text-[12px] text-charcoal">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-4">
                  <dl className="divide-y divide-line-charcoal rounded-lg border border-line-charcoal">
                    {d.turnaround.map((t) => (
                      <div key={t.label} className="px-4 py-3">
                        <dt className="mono text-[9.5px] uppercase tracking-[0.18em] text-blaze">{t.label}</dt>
                        <dd className="mt-1 text-[13px] text-charcoal">{t.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <ul className="mt-5 space-y-2">
                    {d.checklist.map((c) => (
                      <li key={c} className="flex gap-2.5 text-[13px] leading-snug text-umber">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blaze" aria-hidden="true" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
