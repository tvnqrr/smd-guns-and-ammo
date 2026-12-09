"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BUSINESS, PICKUP_CHECKLIST } from "@/lib/business";
import { VISIT_WINDOWS } from "@/lib/hours";
import {
  IconArrow,
  IconCheck,
  IconCopy,
  IconPhone,
  IconRounds,
  IconScope,
  IconShield,
  IconTarget,
  IconTransfer,
} from "./Brand";
import { Reveal, SectionLabel } from "./Reveal";

const EASE = [0.22, 1, 0.36, 1] as const;

type Option = {
  id: string;
  label: string;
  note: string;
  icon?: (p: { className?: string }) => React.ReactElement;
};

const REQUEST_TYPES: Option[] = [
  {
    id: "inbound-transfer",
    label: "Inbound FFL transfer",
    note: "A firearm is shipping to us from a dealer or online retailer.",
    icon: IconTransfer,
  },
  {
    id: "special-order",
    label: "Special order / allocation request",
    note: "Something specific that is not currently in the case.",
    icon: IconTarget,
  },
  {
    id: "ammo-check",
    label: "Bulk ammunition availability check",
    note: "Checking quantity and caliber against current stock.",
    icon: IconRounds,
  },
  {
    id: "first-time",
    label: "First-time buyer consultation",
    note: "Fitment, platform comparison and safe-handling orientation.",
    icon: IconShield,
  },
];

const CATEGORIES: Option[] = [
  { id: "handgun", label: "Handgun", note: "Compact, full-size or optic-ready" },
  {
    id: "rifle",
    label: "Modern sporting / precision rifle",
    note: "MSR platforms and bolt-action precision",
  },
  { id: "shotgun", label: "Shotgun", note: "Pump and semi-automatic" },
  { id: "ammunition", label: "Ammunition", note: "Target, defense, rimfire and rifle" },
  { id: "optics", label: "Optics & gear", note: "Red dots, LPVOs, lights, carry gear", icon: IconScope },
];

const CALIBERS: Option[] = [
  { id: "9mm", label: "9mm", note: "Target & defense" },
  { id: "5.56", label: "5.56 / .223", note: "MSR platforms" },
  { id: "308", label: ".308 / 7.62", note: "Precision & hunting" },
  { id: "rimfire", label: "Rimfire (.22 LR)", note: "Training & plinking" },
  { id: "other", label: "Other caliber", note: "Note it below" },
];

const STEP_TITLES = [
  "What do you need?",
  "What is it for?",
  "When can you come in?",
  "Your inquiry brief",
];

function refCode(seed: string) {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return `SMD-${seed.slice(0, 2).toUpperCase()}-${String(hash % 9973).padStart(4, "0")}`;
}

function OptionGrid({
  options,
  value,
  onPick,
  columns = 2,
}: {
options: Option[];
value: string | null;
onPick: (id: string) => void;
columns?: number;
}) {
return (
  <div className={`grid gap-3 ${columns === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"}`}>
    {options.map((o) => {
      const active = value === o.id;
      const Icon = o.icon;
      return (
        <button
          key={o.id}
          type="button"
          onClick={() => onPick(o.id)}
          aria-pressed={active}
          className={`brass-lift brass-lift-inv relative flex flex-col items-start gap-2 rounded-xl border p-5 text-left transition-colors ${
            active
              ? "border-brass-bright bg-brass/[0.14]"
              : "border-hairline-inv bg-white/[0.03] hover:bg-white/[0.06]"
          }`}
        >
          <span className="flex w-full items-start justify-between gap-3">
            <span className="flex items-center gap-2.5">
              {Icon && <Icon className="h-4 w-4 text-brass-bright" />}
              <span className="text-[13.5px] font-medium leading-snug text-ink-inv">
                {o.label}
              </span>
            </span>
            <span
              className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors ${
                active
                  ? "border-brass-bright bg-brass-bright text-obsidian"
                  : "border-hairline-inv-strong"
              }`}
            >
              {active && <IconCheck className="h-2.5 w-2.5" strokeWidth={3} />}
            </span>
          </span>
          <span className="text-[12px] leading-relaxed text-ink-inv-soft">{o.note}</span>
        </button>
      );
    })}
  </div>
);
}

export default function TransferDesk() {
  const [step, setStep] = useState(0);
  const [requestType, setRequestType] = useState<string | null>(null);
  const [category, setCategory] = useState<string | null>(null);
  const [caliber, setCaliber] = useState<string | null>(null);
  const [visit, setVisit] = useState<string | null>(null);
  const [notes, setNotes] = useState("");
  const [copied, setCopied] = useState(false);

  const needsCaliber = category === "ammunition" || requestType === "ammo-check";

  const canAdvance = useMemo(() => {
    if (step === 0) return Boolean(requestType);
    if (step === 1) return Boolean(category) && (!needsCaliber || Boolean(caliber));
    if (step === 2) return Boolean(visit);
    return true;
  }, [step, requestType, category, caliber, visit, needsCaliber]);

  const brief = useMemo(() => {
    const rt = REQUEST_TYPES.find((o) => o.id === requestType);
    const cat = CATEGORIES.find((o) => o.id === category);
    const cal = CALIBERS.find((o) => o.id === caliber);
    const win = VISIT_WINDOWS.find((o) => o.id === visit);
    const reference = refCode(`${requestType ?? ""}${category ?? ""}${visit ?? ""}`);

    const lines = [
      "SMD GUNS & AMMO — INQUIRY BRIEF",
      `Reference: ${reference}`,
      "",
      `Request type:   ${rt?.label ?? "—"}`,
      `Category focus: ${cat?.label ?? "—"}`,
    ];
    if (needsCaliber && cal) lines.push(`Caliber:        ${cal.label}`);
    lines.push(
      `Visit window:   ${win?.value ?? "—"}`,
      "",
      "Notes:",
      notes.trim() ? notes.trim() : "(none added)",
      "",
      "BRING TO PICKUP — ARIZONA CHECKLIST",
      ...PICKUP_CHECKLIST.map((c) => `  - ${c}`),
      "",
      "STORE",
      `  ${BUSINESS.name}`,
      `  ${BUSINESS.addressOneLine}`,
      `  ${BUSINESS.phoneRaw}`,
      "  Mon-Fri 10:00 AM - 6:00 PM | Sat 10:00 AM - 3:00 PM | Sun closed",
      "",
      "This brief was prepared on your own device. It has not been sent anywhere.",
      "Bring it in or read it out when you call the store.",
    );
    return { text: lines.join("\n"), reference };
  }, [requestType, category, caliber, visit, notes, needsCaliber]);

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
    setRequestType(null);
    setCategory(null);
    setCaliber(null);
    setVisit(null);
    setNotes("");
    setCopied(false);
  };

  return (
    <section
      id="ffl-transfers"
      className="relative scroll-mt-28 overflow-hidden bg-obsidian py-20 sm:py-28"
    >
      <div className="precision-grid absolute inset-0 opacity-70" />
      <div
        className="absolute -left-[10%] top-[12%] h-[460px] w-[460px] rounded-full blur-[150px]"
        style={{ background: "radial-gradient(circle, rgba(180,83,9,0.26), transparent 70%)" }}
      />

      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-7">
        <div className="max-w-[52ch]">
          <Reveal>
            <SectionLabel tone="dark">FFL Transfer &amp; Special Order Desk</SectionLabel>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="font-display mt-6 text-[clamp(1.9rem,4.8vw,3.4rem)] leading-[1.02] text-ink-inv">
              Build your brief before you walk in.
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-5 text-[15px] leading-relaxed text-ink-inv-soft">
              Three questions, and you leave with a clean reference brief plus the
              Arizona pickup checklist. Nothing is submitted or transmitted — the
              brief is generated on your device for you to copy, bring in, or read
              out over the phone.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.14}>
          <div
            id="inquiry"
            className="mt-12 scroll-mt-28 overflow-hidden rounded-2xl border border-hairline-inv bg-white/[0.02] backdrop-blur-sm"
          >
            {/* Step rail */}
            <div className="grid grid-cols-4 gap-px border-b border-hairline-inv bg-white/[0.06]">
              {STEP_TITLES.map((title, i) => {
                const state = i === step ? "current" : i < step ? "done" : "todo";
                return (
                  <button
                    key={title}
                    type="button"
                    disabled={i > step}
                    onClick={() => i < step && setStep(i)}
                    className={`relative flex flex-col items-start gap-1.5 bg-obsidian px-3 py-4 text-left transition-colors sm:px-5 ${
                      i < step ? "cursor-pointer hover:bg-white/[0.04]" : ""
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className={`font-mono-spec flex h-5 w-5 items-center justify-center rounded-full text-[9.5px] ${
                          state === "current"
                            ? "bg-brass-bright text-obsidian"
                            : state === "done"
                              ? "bg-brass/30 text-brass-bright"
                              : "border border-hairline-inv text-ink-inv-soft/60"
                        }`}
                      >
                        {state === "done" ? <IconCheck className="h-2.5 w-2.5" strokeWidth={3} /> : i + 1}
                      </span>
                      <span
                        className={`font-mono-spec hidden text-[9.5px] uppercase tracking-[0.16em] sm:inline ${
                          state === "todo" ? "text-ink-inv-soft/50" : "text-ink-inv"
                        }`}
                      >
                        {title}
                      </span>
                    </span>
                    {state === "current" && (
                      <motion.span
                        layoutId="desk-step"
                        className="absolute inset-x-0 bottom-0 h-px bg-brass-bright"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="p-5 sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4, ease: EASE }}
                >
                  {step === 0 && (
                    <div>
                      <h3 className="font-display text-[19px] text-ink-inv sm:text-[22px]">
                        {STEP_TITLES[0]}
                      </h3>
                      <p className="mt-2 text-[13px] text-ink-inv-soft">
                        Pick the one that fits closest. You can add detail in step three.
                      </p>
                      <div className="mt-6">
                        <OptionGrid
                          options={REQUEST_TYPES}
                          value={requestType}
                          onPick={(id) => {
                            setRequestType(id);
                            if (id === "ammo-check") setCategory("ammunition");
                          }}
                        />
                      </div>
                    </div>
                  )}

                  {step === 1 && (
                    <div>
                      <h3 className="font-display text-[19px] text-ink-inv sm:text-[22px]">
                        {STEP_TITLES[1]}
                      </h3>
                      <p className="mt-2 text-[13px] text-ink-inv-soft">
                        Narrow it to a category so we can pull the right information
                        before you arrive.
                      </p>
                      <div className="mt-6">
                        <OptionGrid
                          options={CATEGORIES}
                          value={category}
                          onPick={(id) => {
                            setCategory(id);
                            if (id !== "ammunition") setCaliber(null);
                          }}
                        />
                      </div>

                      <AnimatePresence>
                        {needsCaliber && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.42, ease: EASE }}
                            className="overflow-hidden"
                          >
                            <div className="mt-7 border-t border-hairline-inv pt-7">
                              <p className="font-mono-spec text-[9.5px] uppercase tracking-[0.22em] text-brass-bright">
                                Caliber
                              </p>
                              <div className="mt-4">
                                <OptionGrid
                                  options={CALIBERS}
                                  value={caliber}
                                  onPick={setCaliber}
                                  columns={3}
                                />
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )}

                  {step === 2 && (
                    <div>
                      <h3 className="font-display text-[19px] text-ink-inv sm:text-[22px]">
                        {STEP_TITLES[2]}
                      </h3>
                      <p className="mt-2 text-[13px] text-ink-inv-soft">
                        A preferred window, so we know roughly when to expect you.
                      </p>
                      <div className="mt-6 grid gap-3 sm:grid-cols-2">
                        {VISIT_WINDOWS.map((w) => {
                          const active = visit === w.id;
                          return (
                            <button
                              key={w.id}
                              type="button"
                              onClick={() => setVisit(w.id)}
                              aria-pressed={active}
                              className={`brass-lift brass-lift-inv flex flex-col items-start gap-2 rounded-xl border p-5 text-left ${
                                active
                                  ? "border-brass-bright bg-brass/[0.14]"
                                  : "border-hairline-inv bg-white/[0.03] hover:bg-white/[0.06]"
                              }`}
                            >
                              <span className="flex w-full items-center justify-between gap-3">
                                <span className="text-[13.5px] font-medium text-ink-inv">
                                  {w.label}
                                </span>
                                <span
                                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                                    active
                                      ? "border-brass-bright bg-brass-bright text-obsidian"
                                      : "border-hairline-inv-strong"
                                  }`}
                                >
                                  {active && <IconCheck className="h-2.5 w-2.5" strokeWidth={3} />}
                                </span>
                              </span>
                              <span className="font-mono-spec text-[11.5px] text-brass-bright">
                                {w.value}
                              </span>
                              <span className="text-[12px] text-ink-inv-soft">{w.note}</span>
                            </button>
                          );
                        })}
                      </div>

                      <div className="mt-7">
                        <label
                          htmlFor="desk-notes"
                          className="font-mono-spec text-[9.5px] uppercase tracking-[0.22em] text-brass-bright"
                        >
                          Notes (optional)
                        </label>
                        <textarea
                          id="desk-notes"
                          value={notes}
                          onChange={(e) => setNotes(e.target.value.slice(0, 600))}
                          rows={4}
                          placeholder="Model or part number, sending dealer, quantity, or anything else worth knowing before you arrive."
                          className="mt-3 w-full resize-none rounded-xl border border-hairline-inv bg-white/[0.03] px-4 py-3.5 text-[13.5px] text-ink-inv placeholder:text-ink-inv-soft/50 focus:border-brass-bright focus:outline-none"
                        />
                        <p className="font-mono-spec mt-2 text-right text-[10px] text-ink-inv-soft/60">
                          {notes.length} / 600
                        </p>
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <h3 className="font-display text-[19px] text-ink-inv sm:text-[22px]">
                          {STEP_TITLES[3]}
                        </h3>
                        <span className="font-mono-spec rounded-full border border-brass-bright/40 bg-brass/[0.12] px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] text-brass-bright">
                          Ref {brief.reference}
                        </span>
                      </div>

                      <p className="mt-3 text-[13px] leading-relaxed text-ink-inv-soft">
                        Generated here in your browser. Nothing has been sent to the
                        store — copy it below and bring it in, or call and read out
                        the reference.
                      </p>

                      <pre className="thin-scroll font-mono-spec mt-6 max-h-[340px] overflow-auto whitespace-pre-wrap rounded-xl border border-hairline-inv bg-black/40 p-5 text-[12px] leading-relaxed text-ink-inv">
{brief.text}
                      </pre>

                      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                        <button
                          type="button"
                          onClick={copy}
                          className="flex flex-1 items-center justify-center gap-2.5 rounded-full bg-brass px-5 py-4 text-[13.5px] font-medium text-white transition-colors hover:bg-brass-bright"
                        >
                          {copied ? (
                            <>
                              <IconCheck className="h-4 w-4" />
                              Copied to clipboard
                            </>
                          ) : (
                            <>
                              <IconCopy className="h-4 w-4" />
                              Copy inquiry brief
                            </>
                          )}
                        </button>
                        <a
                          href={BUSINESS.phoneHref}
                          className="font-mono-spec flex items-center justify-center gap-2.5 rounded-full border border-hairline-inv px-5 py-4 text-[13px] text-ink-inv transition-colors hover:border-brass-bright hover:text-brass-bright"
                        >
                          <IconPhone className="h-4 w-4" />
                          Call store
                        </a>
                      </div>

                      <AnimatePresence>
                        {copied && (
                          <motion.p
                            initial={{ opacity: 0, y: -6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="font-mono-spec mt-4 flex items-center gap-2 text-[11.5px] text-brass-bright"
                          >
                            <IconCheck className="h-3.5 w-3.5" />
                            Brief copied. Bring it to the counter or read the
                            reference out when you call.
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Controls */}
              <div className="mt-9 flex items-center justify-between gap-4 border-t border-hairline-inv pt-6">
                <button
                  type="button"
                  onClick={() => (step === 0 ? reset() : setStep((s) => s - 1))}
                  className="font-mono-spec text-[11px] uppercase tracking-[0.18em] text-ink-inv-soft transition-colors hover:text-ink-inv"
                >
                  {step === 0 ? "Clear" : "Back"}
                </button>

                {step < 3 ? (
                  <button
                    type="button"
                    disabled={!canAdvance}
                    onClick={() => setStep((s) => s + 1)}
                    className="arrow-glide flex items-center gap-3 rounded-full bg-ink-inv px-6 py-3.5 text-[13px] font-medium text-obsidian transition-all hover:bg-brass-bright hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    {step === 2 ? "Generate brief" : "Continue"}
                    <IconArrow className="glide h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={reset}
                    className="font-mono-spec rounded-full border border-hairline-inv px-6 py-3.5 text-[12px] uppercase tracking-[0.16em] text-ink-inv transition-colors hover:border-brass-bright hover:text-brass-bright"
                  >
                    Start over
                  </button>
                )}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Arizona checklist rail */}
        <Reveal delay={0.1}>
          <div className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-hairline-inv bg-white/[0.06] sm:grid-cols-3">
            {PICKUP_CHECKLIST.map((item, i) => (
              <div key={item} className="bg-obsidian px-6 py-6">
                <span className="font-mono-spec text-[9.5px] uppercase tracking-[0.22em] text-brass-bright">
                  Pickup {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-3 flex items-start gap-2.5 text-[13px] leading-snug text-ink-inv">
                  <IconCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brass-bright" />
                  {item}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
