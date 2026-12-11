import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { Reveal, SectionHead } from "@/components/ui/Reveal";

const STEPS = [
  {
    n: "01",
    title: "Browse or ask",
    body: "Look through the sample catalog or the brands directory — or just call. Live availability is always confirmed by phone.",
  },
  {
    n: "02",
    title: "Build a counter brief",
    body: "For a special order or an inbound FFL transfer, the brief builder lets you lay out what you need before you arrive.",
  },
  {
    n: "03",
    title: "Pick up in person",
    body: "Bring a valid government photo ID and current Arizona address verification. The background check is completed at the counter.",
  },
];

export default function HowItWorks() {
  return (
    <section className="sandstone relative overflow-hidden py-24 sm:py-28">
      <div className="grid-schematic-ink pointer-events-none absolute inset-0" />
      <div className="wrap relative">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHead
              tone="light"
              eyebrow="How buying works here"
              title={
                <>
                  Online to look. <span className="text-blaze">In person</span> to buy.
                </>
              }
              intro="There's no cart and no checkout on this site for regulated items. Every firearm purchase and transfer ends at the counter in Goodyear."
            />
            <Reveal delay={0.18} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/visit" className="btn btn-ink arrow-glide magnetic">
                Plan your visit <ArrowRight className="glide h-4 w-4" aria-hidden="true" />
              </Link>
              <a href={BUSINESS.phoneHref} className="btn btn-outline-ink magnetic">
                <Phone className="h-4 w-4" aria-hidden="true" /> {BUSINESS.phoneDisplay}
              </a>
            </Reveal>
          </div>
          <div className="grid gap-4 lg:col-span-7">
            {STEPS.map((step, i) => (
              <Reveal key={step.n} delay={0.08 * i}>
                <div className="tactile flex gap-6 rounded-xl border border-line-charcoal bg-[#FBF7F0] p-6 sm:p-7">
                  <span className="display text-[54px] leading-none text-blaze">{step.n}</span>
                  <div>
                    <h3 className="sub text-[19px] text-charcoal">{step.title}</h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-umber">{step.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
