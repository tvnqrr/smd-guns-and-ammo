"use client";

import { Suspense, useCallback, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Copy,
  Crosshair,
  Package,
  Phone,
  ShieldCheck,
  Target,
  Users,
} from "lucide-react";
import { BUSINESS, PICKUP_CHECKLIST } from "@/lib/business";
import { VISIT_WINDOWS } from "@/lib/hours";
import { findItem, type InventoryItem } from "@/data/showroom";
import ParamsSync from "@/components/ui/ParamsSync";
import { EASE, Reveal, SectionHead } from "@/components/ui/Reveal";

type Option = { id: string; label: string; note: string; icon?: typeof Target };

const NEEDS: Option[] = [
  { id: "inbound-transfer", label: "Inbound FFL transfer", note: "A firearm is shipping to us from a dealer or online retailer.", icon: ShieldCheck },
  { id: "special-order", label: "Special order / allocation", note: "Something specific that isn't in the case right now.", icon: Target },
  { id: "ammo-check", label: "Ammunition availability", note: "Checking caliber and quantity against current stock.", icon: Package },
  { id: "first-time", label: "First-time buyer consultation", note: "Fitment, platform comparison and safe handling.", icon: Users },
];

const PLATFORMS: Option[] = [
  { id: "handgun", label: "Handgun", note: "Compact, full-size or optic-ready" },
  { id: "rifle", label: "Rifle", note: "Modern sporting, precision or rimfire" },
  { id: "shotgun", label: "Shotgun", note: "Pump or semi-automatic" },
  { id: "ammunition", label: "Ammunition", note: "Target, defense, rimfire, rifle" },
  { id: "optics", label: "Optics & gear", note: "Red dots, LPVOs, lights, mounts", icon: Crosshair },
];

const CALIBERS: Option[] = [
  { id: "9mm", label: "9mm", note: "Target & defense" },
  { id: "5.56", label: "5.56 / .223", note: "AR platforms" },
  { id: "308", label: ".308 Win", note: "Precision & hunting" },
  { id: "rimfire", label: ".22 LR", note: "Training & plinking" },
  { id: "12ga", label: "12 Gauge", note: "Shotgun" },
  { id: "other", label: "Other / not sure", note: "Add it in the notes" },
];

const STEPS = ["Need", "Platform & caliber", "Visit window", "Your brief"];

const CATEGORY_TO_PLATFORM: Record<InventoryItem["category"], string> = {
  handguns: "handgun",
  rifles: "rifle",
  shotguns: "shotgun",
  ammunition: "ammunition",
  optics: "optics",
};

const CALIBER_TO_ID: Record<string, string> = {
  "9mm": "9mm",
  "5.56 NATO": "5.56",
  ".308 Win": "308",
  ".22 LR": "rimfire",
  "12 Gauge": "12ga",
};

function refCode(seed: string) {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  return `SMD-${(seed.slice(0, 2) || "XX").toUpperCase()}-${String(hash % 9973).padStart(4, "0")}`;
}

function OptionGrid({
  options,
  value,
  onPick,
  cols = 2,
}: {
  options: Option[];
  value: string | null;
  onPick: (id: string) => void;
  cols?: 2 | 3;
}) {
  return (
    <div className={`grid gap-3 ${cols === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
      {options.map((o) => {
        const active = value === o.id;
        const Icon = o.icon;
        return (
          <button
            key={o.id}
            type="button"
            aria-pressed={active}
            onClick={() => onPick(o.id)}
            className={`tactile flex flex-col items-start gap-2 rounded-lg border p-4 text-left sm:p-5 ${
              active ? "border-blaze-bright bg-blaze/[0.1]" : "border-line-bone bg-obsidian/40 hover:bg-obsidian/70"
            }`}
          >
            <span className="flex w-full items-start justify-between gap-3">
              <span className="flex items-center gap-2.5">
                {Icon && <Icon className="h-4 w-4 text-brass-bright" aria-hidden="true" />}
                <span className="text-[13.5px] font-medium text-bone">{o.label}</span>
              </span>
              <span
                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border ${
                  active ? "border-blaze-bright bg-blaze-bright text-obsidian" : "border-line-bone-strong"
                }`}
              >
                {active && <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />}
              </span>
            </span>
            <span className="text-[12px] leading-relaxed text-sand">{o.note}</span>
          </button>
        );
      })}
    </div>
  );
}

export default function BriefBuilder() {
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);
  const [need, setNeed] = useState<string | null>(null);
  const [platform, setPlatform] = useState<string | null>(null);
  const [caliber, setCaliber] = useState<string | null>(null);
  const [visit, setVisit] = useState<string | null>(null);
  const [notes, setNotes] = useState("");
  const [itemId, setItemId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const applyParams = useCallback((params: URLSearchParams) => {
    const item = findItem(params.get("item"));
    if (item) {
      setItemId(item.id);
      setNeed(item.category === "ammunition" ? "ammo-check" : "special-order");
      setPlatform(CATEGORY_TO_PLATFORM[item.category]);
      setCaliber(CALIBER_TO_ID[item.caliber] ?? null);
      setStep(1);
    }
    const n = params.get("need");
    if (n && NEEDS.some((o) => o.id === n)) setNeed(n);
  }, []);

  const item = findItem(itemId);
  const caliberRequired = platform === "ammunition" || need === "ammo-check";

  const canAdvance = useMemo(() => {
    if (step === 0) return Boolean(need);
    if (step === 1) return Boolean(platform) && (!caliberRequired || Boolean(caliber));
    if (step === 2) return Boolean(visit);
    return true;
  }, [step, need, platform, caliber, visit, caliberRequired]);

  const brief = useMemo(() => {
    const n = NEEDS.find((o) => o.id === need);
    const p = PLATFORMS.find((o) => o.id === platform);
    const c = CALIBERS.find((o) => o.id === caliber);
    const w = VISIT_WINDOWS.find((o) => o.id === visit);
    const reference = refCode(`${need ?? ""}${platform ?? ""}${caliber ?? ""}${visit ?? ""}${itemId ?? ""}`);
    const lines = [
      "SMD GUNS & AMMO — COUNTER BRIEF",
      `Reference: ${reference}`,
      "",
      `Need:          ${n?.label ?? "—"}`,
      `Platform:      ${p?.label ?? "—"}`,
    ];
    if (c) lines.push(`Caliber:       ${c.label}`);
    if (item) lines.push(`Catalog item:  ${item.name}`);
    lines.push(
      `Visit window:  ${w?.value ?? "—"}`,
      "",
      "Notes:",
      notes.trim() || "(none added)",
      "",
      "BRING TO PICKUP — ARIZONA CHECKLIST",
      ...PICKUP_CHECKLIST.map((line) => `  - ${line}`),
      "",
      "STORE",
      `  ${BUSINESS.name}`,
      `  ${BUSINESS.addressOneLine}`,
      `  ${BUSINESS.phoneRaw}`,
      "  Mon-Fri 10:00 AM - 6:00 PM | Sat 10:00 AM - 3:00 PM | Sun closed",
      "",
      "Prepared on your own device. It has not been sent anywhere.",
      "Bring it in, or call and read out the reference.",
    );
    return { text: lines.join("\n"), reference };
  }, [need, platform, caliber, visit, notes, item, itemId]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(brief.text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  const reset = () => {
    setStep(0);
    setNeed(null);
    setPlatform(null);
    setCaliber(null);
    setVisit(null);
    setNotes("");
    setItemId(null);
    setCopied(false);
  };

  return (
    <section id="brief" className="relative scroll-mt-28 overflow-hidden bg-obsidian py-24 sm:py-28">
      <Suspense fallback={null}>
        <ParamsSync onParams={applyParams} />
      </Suspense>
      <div className="grid-schematic pointer-events-none absolute inset-0 opacity-60" />
      <div
        className="pointer-events-none absolute -left-40 top-10 h-[480px] w-[480px] rounded-full blur-[140px]"
        style={{ background: "radial-gradient(closest-side, rgba(234,88,12,0.26), transparent)" }}
      />

      <div className="wrap relative grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHead
            eyebrow="Counter & FFL brief builder"
            title={
              <>
                Brief us <span className="text-blaze-grad">before</span> you drive in.
              </>
            }
            intro="Four steps, and you leave with a clean reference brief plus the Arizona pickup checklist. Nothing is submitted — it's generated on your device to copy, bring in, or read out on the phone."
          />
          <Reveal delay={0.16} className="mt-8 space-y-3">
            <p className="mono text-[9.5px] uppercase tracking-[0.22em] text-brass-bright">Inbound transfer, start to finish</p>
            {[
              "Call the counter and ask how to get our FFL details to the seller.",
              "We log the firearm when it arrives and contact you once it's processed.",
              "Pick up in person with ID — the background check happens at the counter.",
            ].map((line, i) => (
              <p key={line} className="flex gap-3 text-[13.5px] leading-relaxed text-sand">
                <span className="mono mt-0.5 text-[11px] text-blaze-bright">0{i + 1}</span>
                {line}
              </p>
            ))}
          </Reveal>
        </div>

        <div className="lg:col-span-8">
          <Reveal>
            <div className="ticks overflow-hidden rounded-xl border border-line-brass bg-carbon">
              <div className="grid grid-cols-4 border-b border-line-bone">
                {STEPS.map((title, i) => {
                  const state = i === step ? "current" : i < step ? "done" : "todo";
                  return (
                    <button
                      key={title}
                      type="button"
                      disabled={i > step}
                      onClick={() => i < step && setStep(i)}
                      className={`relative flex items-center gap-2 border-r border-line-bone px-3 py-4 text-left last:border-r-0 sm:px-5 ${
                        i < step ? "cursor-pointer hover:bg-carbon-2" : ""
                      }`}
                    >
                      <span
                        className={`mono flex h-5 w-5 shrink-0 items-center justify-center rounded-sm text-[10px] ${
                          state === "current"
                            ? "bg-blaze-bright text-obsidian"
                            : state === "done"
                              ? "bg-brass/25 text-brass-bright"
                              : "border border-line-bone text-sand/60"
                        }`}
                      >
                        {state === "done" ? <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" /> : i + 1}
                      </span>
                      <span
                        className={`mono hidden text-[9.5px] uppercase tracking-[0.16em] md:inline ${
                          state === "todo" ? "text-sand/50" : "text-bone"
                        }`}
                      >
                        {title}
                      </span>
                      {state === "current" && (
                        <motion.span
                          layoutId="brief-step"
                          className="absolute inset-x-0 bottom-0 h-0.5 bg-blaze-bright"
                          transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="p-5 sm:p-8">
                {item && (
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-line-brass bg-brass/[0.06] px-4 py-3">
                    <p className="text-[13px] text-bone">
                      <span className="mono mr-2 text-[10px] uppercase tracking-[0.18em] text-brass-bright">From the catalog</span>
                      {item.name}
                    </p>
                    <button
                      type="button"
                      onClick={() => setItemId(null)}
                      className="mono text-[10.5px] uppercase tracking-[0.14em] text-sand hover:text-blaze-bright"
                    >
                      Remove
                    </button>
                  </div>
                )}

                <AnimatePresence mode="wait">
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, y: reduced ? 0 : 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: reduced ? 0 : -10 }}
                    transition={{ duration: 0.38, ease: EASE }}
                  >
                    {step === 0 && (
                      <div>
                        <h3 className="sub text-[20px] text-bone">What do you need?</h3>
                        <p className="mt-1.5 text-[13px] text-sand">Pick the closest fit — detail goes in step three.</p>
                        <div className="mt-6">
                          <OptionGrid
                            options={NEEDS}
                            value={need}
                            onPick={(id) => {
                              setNeed(id);
                              if (id === "ammo-check") setPlatform("ammunition");
                            }}
                          />
                        </div>
                      </div>
                    )}

                    {step === 1 && (
                      <div>
                        <h3 className="sub text-[20px] text-bone">Platform &amp; caliber</h3>
                        <p className="mt-1.5 text-[13px] text-sand">
                          So the right information is pulled before you arrive.
                          {caliberRequired ? " Caliber is required for ammunition." : " Caliber is optional."}
                        </p>
                        <div className="mt-6">
                          <OptionGrid options={PLATFORMS} value={platform} onPick={setPlatform} />
                        </div>
                        <p className="mono mt-7 text-[9.5px] uppercase tracking-[0.22em] text-brass-bright">Caliber</p>
                        <div className="mt-3">
                          <OptionGrid
                            options={CALIBERS}
                            value={caliber}
                            onPick={(id) => setCaliber((prev) => (prev === id ? null : id))}
                            cols={3}
                          />
                        </div>
                      </div>
                    )}

                    {step === 2 && (
                      <div>
                        <h3 className="sub text-[20px] text-bone">When can you come in?</h3>
                        <p className="mt-1.5 text-[13px] text-sand">A preferred window so the counter knows when to expect you.</p>
                        <div className="mt-6 grid gap-3 sm:grid-cols-2">
                          {VISIT_WINDOWS.map((w) => {
                            const active = visit === w.id;
                            return (
                              <button
                                key={w.id}
                                type="button"
                                aria-pressed={active}
                                onClick={() => setVisit(w.id)}
                                className={`tactile flex flex-col items-start gap-2 rounded-lg border p-5 text-left ${
                                  active ? "border-blaze-bright bg-blaze/[0.1]" : "border-line-bone bg-obsidian/40"
                                }`}
                              >
                                <span className="text-[13.5px] font-medium text-bone">{w.label}</span>
                                <span className="mono text-[11.5px] text-brass-bright">{w.value}</span>
                                <span className="text-[12px] text-sand">{w.note}</span>
                              </button>
                            );
                          })}
                        </div>
                        <label htmlFor="brief-notes" className="mono mt-7 block text-[9.5px] uppercase tracking-[0.22em] text-brass-bright">
                          Notes (optional)
                        </label>
                        <textarea
                          id="brief-notes"
                          value={notes}
                          onChange={(e) => setNotes(e.target.value.slice(0, 600))}
                          rows={4}
                          placeholder="Model or part number, sending dealer, quantity — anything worth knowing before you arrive."
                          className="field mt-3 resize-none"
                        />
                        <p className="mono mt-2 text-right text-[10px] text-sand/70">{notes.length} / 600</p>
                      </div>
                    )}

                    {step === 3 && (
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <h3 className="sub text-[20px] text-bone">Your counter brief</h3>
                          <span className="tag tag-brass">Ref {brief.reference}</span>
                        </div>
                        <p className="mt-2 text-[13px] text-sand">
                          Generated in your browser. Nothing has been sent to the store.
                        </p>
                        <pre className="thin-scroll mono mt-5 max-h-[340px] overflow-auto whitespace-pre-wrap rounded-lg border border-line-bone bg-obsidian/70 p-5 text-[12px] leading-relaxed text-bone" data-lenis-prevent>
                          {brief.text}
                        </pre>
                        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                          <button type="button" onClick={copy} className="btn btn-blaze flex-1">
                            {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                            {copied ? "Copied to clipboard" : "Copy brief"}
                          </button>
                          <a href={BUSINESS.phoneHref} className="btn btn-ghost flex-1">
                            <Phone className="h-4 w-4" aria-hidden="true" /> Call &amp; read the reference
                          </a>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                <div className="mt-8 flex items-center justify-between gap-4 border-t border-line-bone pt-6">
                  <button
                    type="button"
                    onClick={() => (step === 0 ? reset() : setStep((s) => s - 1))}
                    className="mono text-[11px] uppercase tracking-[0.18em] text-sand hover:text-bone"
                  >
                    {step === 0 ? "Clear" : "Back"}
                  </button>
                  {step < 3 ? (
                    <button
                      type="button"
                      disabled={!canAdvance}
                      onClick={() => setStep((s) => s + 1)}
                      className="btn btn-blaze arrow-glide"
                    >
                      {step === 2 ? "Generate brief" : "Continue"}
                      <ArrowRight className="glide h-4 w-4" aria-hidden="true" />
                    </button>
                  ) : (
                    <button type="button" onClick={reset} className="btn btn-ghost">
                      Start over
                    </button>
                  )}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-5 grid gap-px overflow-hidden rounded-xl border border-line-brass bg-line-bone sm:grid-cols-3">
              {PICKUP_CHECKLIST.map((line, i) => (
                <div key={line} className="bg-carbon px-5 py-5">
                  <p className="mono text-[9.5px] uppercase tracking-[0.22em] text-brass-bright">
                    Pickup {String(i + 1).padStart(2, "0")}
                  </p>
                  <p className="mt-2.5 flex gap-2.5 text-[13px] leading-snug text-bone">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blaze-bright" aria-hidden="true" />
                    {line}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
