"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Download,
  ExternalLink,
  Info,
  Link as LinkIcon,
  RotateCcw,
  Search,
  Sparkles,
  Upload,
  X,
} from "lucide-react";
import { CATEGORY_LABEL, INVENTORY, type InventoryItem } from "@/data/showroom";
import {
  affiliateStore,
  buildExport,
  effectiveUrl,
  linkSource,
  normalizeUrl,
  useAffiliateState,
  type AffiliateState,
  type LinkSource,
} from "@/lib/affiliateStore";
import { lockScroll, unlockScroll } from "@/components/SmoothScroll";
import { EASE } from "@/components/ui/Reveal";
import { useAffiliateUI } from "./AffiliateProvider";

const SOURCE_PILL: Record<LinkSource, { label: string; className: string }> = {
  none: { label: "Not set", className: "tag-bone" },
  catalog: { label: "Published", className: "tag !text-emerald-300 !border-emerald-400/30" },
  browser: { label: "This browser", className: "tag-brass" },
  demo: { label: "Demo", className: "tag-blaze" },
};

function Row({
  item,
  state,
  focused,
}: {
  item: InventoryItem;
  state: AffiliateState;
  focused: boolean;
}) {
  const url = effectiveUrl(state, item) ?? "";
  const label = state.overrides[item.id]?.partnerLabel ?? "";
  return (
    <RowEditor
      key={`${url}|${label}`}
      item={item}
      url={url}
      label={label}
      source={linkSource(state, item)}
      clicks={state.clicks[item.id] ?? 0}
      focused={focused}
    />
  );
}

function RowEditor({
  item,
  url,
  label,
  source,
  clicks,
  focused,
}: {
  item: InventoryItem;
  url: string;
  label: string;
  source: LinkSource;
  clicks: number;
  focused: boolean;
}) {
  const [draft, setDraft] = useState(url);
  const [labelDraft, setLabelDraft] = useState(label);
  const [error, setError] = useState<string | null>(null);
  const pill = SOURCE_PILL[source];
  const dirty = draft.trim() !== url;

  const save = () => {
    if (!draft.trim()) {
      affiliateStore.clearItem(item.id);
      return;
    }
    const result = normalizeUrl(draft);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setError(null);
    affiliateStore.setUrl(item.id, result.url);
  };

  return (
    <li
      className={`rounded-lg border p-4 transition-colors ${
        focused ? "border-line-blaze bg-blaze/[0.06]" : "border-line-bone bg-obsidian/40"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="sub truncate text-[14px] text-bone">{item.name}</p>
          <p className="mono mt-1 text-[10px] uppercase tracking-[0.14em] text-sand">
            {item.brand} · {CATEGORY_LABEL[item.category]}
          </p>
        </div>
        <span className={`tag shrink-0 ${pill.className}`}>{pill.label}</span>
      </div>

      <label className="mono mt-4 block text-[9.5px] uppercase tracking-[0.2em] text-brass-bright" htmlFor={`aff-${item.id}`}>
        Affiliate URL
      </label>
      <div className="mt-2 flex gap-2">
        <input
          id={`aff-${item.id}`}
          type="url"
          inputMode="url"
          value={draft}
          onChange={(e) => {
            setDraft(e.target.value);
            setError(null);
          }}
          onKeyDown={(e) => e.key === "Enter" && save()}
          placeholder="https://partner.example/your-affiliate-link"
          className="field !py-2.5 !text-[12.5px]"
          autoFocus={focused}
        />
        <button
          type="button"
          onClick={save}
          disabled={!dirty}
          className="btn btn-blaze !px-3.5 !py-2.5 !text-[12px]"
        >
          Save
        </button>
      </div>
      {error && <p className="mono mt-2 text-[10.5px] text-blaze-bright">{error}</p>}

      <div className="mt-3 grid gap-2 sm:grid-cols-[1fr_auto]">
        <input
          type="text"
          value={labelDraft}
          onChange={(e) => setLabelDraft(e.target.value)}
          onBlur={() => labelDraft.trim() !== label && affiliateStore.setLabel(item.id, labelDraft)}
          placeholder="Partner label, e.g. the retailer's name"
          aria-label={`Partner label for ${item.name}`}
          className="field !py-2 !text-[12px]"
        />
        <div className="flex items-center justify-between gap-3 sm:justify-end">
          <span className="mono text-[10.5px] text-sand" title="Counted in this browser only">
            {clicks} local {clicks === 1 ? "click" : "clicks"}
          </span>
          {url && (
            <a
              href={url}
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="mono inline-flex items-center gap-1 text-[10.5px] uppercase tracking-[0.12em] text-sand hover:text-blaze-bright"
            >
              Test <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          )}
          {(url || label) && (
            <button
              type="button"
              onClick={() => affiliateStore.clearItem(item.id)}
              className="mono inline-flex items-center gap-1 text-[10.5px] uppercase tracking-[0.12em] text-sand hover:text-blaze-bright"
            >
              <X className="h-3 w-3" aria-hidden="true" /> Clear
            </button>
          )}
        </div>
      </div>
    </li>
  );
}

export default function AffiliateManager() {
  const { open, closeManager, focusId } = useAffiliateUI();
  const state = useAffiliateState();
  const reduced = useReducedMotion();
  const [query, setQuery] = useState("");
  const [notice, setNotice] = useState<{ tone: "ok" | "error"; text: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    lockScroll();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeManager();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      unlockScroll();
      window.removeEventListener("keydown", onKey);
    };
  }, [open, closeManager]);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q
      ? INVENTORY.filter((item) =>
          `${item.name} ${item.brand} ${item.caliber} ${item.category}`.toLowerCase().includes(q),
        )
      : INVENTORY;
    if (!focusId) return list;
    return [...list].sort((a, b) => Number(b.id === focusId) - Number(a.id === focusId));
  }, [query, focusId]);

  const configured = INVENTORY.filter((item) => effectiveUrl(state, item)).length;
  const totalClicks = Object.values(state.clicks).reduce((sum, n) => sum + n, 0);

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(buildExport(state), null, 2)], {
      type: "application/json",
    });
    const href = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = href;
    a.download = `smd-affiliate-links-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(href), 1500);
    setNotice({ tone: "ok", text: "Exported. Keep that file — it's your backup and what gets published." });
  };

  const importFile = async (file: File) => {
    const result = affiliateStore.importJson(await file.text());
    setNotice(
      result.ok
        ? { tone: "ok", text: `Imported ${result.applied} link${result.applied === 1 ? "" : "s"} into this browser.` }
        : { tone: "error", text: result.error },
    );
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[80]" role="dialog" aria-modal="true" aria-labelledby="aff-title">
          <motion.button
            type="button"
            aria-label="Close affiliate manager"
            onClick={closeManager}
            className="absolute inset-0 cursor-default bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.aside
            className="absolute inset-y-0 right-0 flex w-full max-w-[580px] flex-col border-l border-line-brass bg-carbon shadow-[0_0_80px_-20px_rgba(249,115,22,0.45)]"
            initial={{ x: reduced ? 0 : "100%", opacity: reduced ? 0 : 1 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: reduced ? 0 : "100%", opacity: reduced ? 0 : 1 }}
            transition={{ duration: 0.55, ease: EASE }}
          >
            <header className="flex items-start justify-between gap-4 border-b border-line-bone px-6 py-5">
              <div>
                <span className="eyebrow">Owner tools</span>
                <h2 id="aff-title" className="display mt-3 text-[34px] text-bone">
                  Owner Affiliate Manager
                </h2>
              </div>
              <button
                type="button"
                onClick={closeManager}
                className="rounded-md border border-line-bone p-2 text-sand transition-colors hover:border-line-blaze hover:text-blaze-bright"
                aria-label="Close"
                autoFocus={!focusId}
              >
                <X className="h-4 w-4" />
              </button>
            </header>

            <div data-lenis-prevent className="thin-scroll flex-1 overflow-y-auto px-6 py-6">
              <div className="rounded-lg border border-line-brass bg-brass/[0.06] p-4">
                <p className="flex items-start gap-2.5 text-[13px] leading-relaxed text-bone">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-brass-bright" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold">Saved in this browser only.</strong> Links you
                    set here work on this device, in this browser — they don&apos;t sync to your
                    phone or laptop, and visitors won&apos;t see them until they&apos;re added to the
                    site&apos;s catalog. Export your JSON to keep a copy and send it to whoever
                    publishes the site.
                  </span>
                </p>
                <p className="mono mt-3 text-[10.5px] leading-relaxed text-sand">
                  Click counts are local to this browser too. Your affiliate network&apos;s
                  dashboard is the real record of clicks and commission.
                </p>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line-bone bg-line-bone">
                <div className="bg-carbon px-4 py-3">
                  <p className="mono text-[9.5px] uppercase tracking-[0.2em] text-sand">Links set</p>
                  <p className="display mt-1 text-[30px] text-bone">
                    {configured}
                    <span className="text-sand"> / {INVENTORY.length}</span>
                  </p>
                </div>
                <div className="bg-carbon px-4 py-3">
                  <p className="mono text-[9.5px] uppercase tracking-[0.2em] text-sand">Local clicks</p>
                  <p className="display mt-1 text-[30px] text-bone">{totalClicks}</p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <button type="button" onClick={exportJson} className="btn btn-ghost !px-3.5 !py-2.5 !text-[12px]">
                  <Download className="h-3.5 w-3.5" aria-hidden="true" /> Export JSON
                </button>
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="btn btn-ghost !px-3.5 !py-2.5 !text-[12px]"
                >
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" /> Import JSON
                </button>
                <input
                  ref={fileRef}
                  type="file"
                  accept="application/json,.json"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) void importFile(file);
                    e.target.value = "";
                  }}
                />
                <button
                  type="button"
                  onClick={() => {
                    affiliateStore.loadDemoLinks();
                    setNotice({ tone: "ok", text: "Demo links loaded in this browser. They point at a reserved example address." });
                  }}
                  className="btn btn-ghost !px-3.5 !py-2.5 !text-[12px]"
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> Preview demo links
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (!confirmReset) {
                      setConfirmReset(true);
                      return;
                    }
                    affiliateStore.resetAll();
                    setConfirmReset(false);
                    setNotice({ tone: "ok", text: "Everything in this browser was reset." });
                  }}
                  onBlur={() => setConfirmReset(false)}
                  className={`btn !px-3.5 !py-2.5 !text-[12px] ${
                    confirmReset ? "btn-blaze" : "btn-ghost"
                  }`}
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  {confirmReset ? "Click again to reset" : "Reset"}
                </button>
              </div>

              {notice && (
                <p
                  className={`mono mt-3 text-[11px] ${
                    notice.tone === "ok" ? "text-brass-bright" : "text-blaze-bright"
                  }`}
                  role="status"
                >
                  {notice.text}
                </p>
              )}

              <div className="relative mt-6">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-sand" aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Find an item…"
                  aria-label="Find an item"
                  className="field !pl-10"
                />
              </div>

              <ul className="mt-4 space-y-3 pb-6">
                {rows.map((item) => (
                  <Row key={item.id} item={item} state={state} focused={item.id === focusId} />
                ))}
              </ul>
            </div>

            <footer className="flex items-center gap-2 border-t border-line-bone px-6 py-4">
              <LinkIcon className="h-3.5 w-3.5 text-brass-bright" aria-hidden="true" />
              <p className="mono text-[10.5px] leading-snug text-sand">
                Links open in a new tab with rel=&quot;sponsored&quot;. Still no cart or checkout on this site.
              </p>
            </footer>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
