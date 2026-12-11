"use client";

import { useSyncExternalStore } from "react";
import { INVENTORY, type InventoryItem } from "@/data/showroom";

/**
 * Owner Affiliate Manager store.
 *
 * IMPORTANT — this is per-browser storage, not a database. Links and click
 * counts saved here live in this browser's localStorage only. They do not sync
 * to the owner's other devices and visitors never see them. To publish a link
 * for everyone, it has to go into `src/data/showroom.ts` (export the JSON and
 * hand it to whoever maintains the site).
 */

export type AffiliateOverride = { url?: string | null; partnerLabel?: string };

export type AffiliateState = {
  overrides: Record<string, AffiliateOverride>;
  clicks: Record<string, number>;
};

export type LinkSource = "catalog" | "browser" | "demo" | "none";

const KEY = "smd.affiliate.v1";
const EMPTY: AffiliateState = { overrides: {}, clicks: {} };
const VALID_IDS = new Set(INVENTORY.map((item) => item.id));

let cache: AffiliateState | null = null;
const listeners = new Set<() => void>();

export function normalizeUrl(
  input: string,
): { ok: true; url: string } | { ok: false; error: string } {
  const value = input.trim();
  if (!value) return { ok: false, error: "Paste a full link starting with https://" };
  let parsed: URL;
  try {
    parsed = new URL(value);
  } catch {
    return { ok: false, error: "That isn't a full link — it should start with https://" };
  }
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    return { ok: false, error: "Only http and https links are allowed." };
  }
  return { ok: true, url: parsed.toString() };
}

function sanitize(raw: unknown): AffiliateState {
  if (!raw || typeof raw !== "object") return EMPTY;
  const source = raw as { overrides?: unknown; clicks?: unknown };
  const overrides: Record<string, AffiliateOverride> = {};
  const clicks: Record<string, number> = {};

  if (source.overrides && typeof source.overrides === "object") {
    for (const [id, value] of Object.entries(source.overrides as Record<string, unknown>)) {
      if (!VALID_IDS.has(id) || !value || typeof value !== "object") continue;
      const entry = value as { url?: unknown; partnerLabel?: unknown };
      const next: AffiliateOverride = {};
      if (entry.url === null) next.url = null;
      else if (typeof entry.url === "string") {
        const result = normalizeUrl(entry.url);
        if (result.ok) next.url = result.url;
      }
      if (typeof entry.partnerLabel === "string" && entry.partnerLabel.trim()) {
        next.partnerLabel = entry.partnerLabel.trim().slice(0, 60);
      }
      if (next.url !== undefined || next.partnerLabel) overrides[id] = next;
    }
  }

  if (source.clicks && typeof source.clicks === "object") {
    for (const [id, value] of Object.entries(source.clicks as Record<string, unknown>)) {
      if (VALID_IDS.has(id) && typeof value === "number" && value > 0) {
        clicks[id] = Math.floor(value);
      }
    }
  }

  return { overrides, clicks };
}

function read(): AffiliateState {
  if (typeof window === "undefined") return EMPTY;
  if (cache) return cache;
  try {
    cache = sanitize(JSON.parse(window.localStorage.getItem(KEY) ?? "null"));
  } catch {
    cache = EMPTY;
  }
  return cache;
}

function write(next: AffiliateState) {
  cache = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage full or disabled — keep the in-memory copy */
  }
  listeners.forEach((listener) => listener());
}

export const affiliateStore = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    const onStorage = (event: StorageEvent) => {
      if (event.key === KEY) {
        cache = null;
        listener();
      }
    };
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  },
  getSnapshot: read,
  getServerSnapshot: () => EMPTY,

  setUrl(id: string, url: string | null) {
    const state = read();
    write({
      ...state,
      overrides: { ...state.overrides, [id]: { ...state.overrides[id], url } },
    });
  },

  setLabel(id: string, label: string) {
    const state = read();
    const current = { ...state.overrides[id] };
    if (label.trim()) current.partnerLabel = label.trim().slice(0, 60);
    else delete current.partnerLabel;
    const overrides = { ...state.overrides };
    if (current.url === undefined && !current.partnerLabel) delete overrides[id];
    else overrides[id] = current;
    write({ ...state, overrides });
  },

  clearItem(id: string) {
    const state = read();
    const overrides = { ...state.overrides };
    delete overrides[id];
    write({ ...state, overrides });
  },

  recordClick(id: string) {
    const state = read();
    write({ ...state, clicks: { ...state.clicks, [id]: (state.clicks[id] ?? 0) + 1 } });
  },

  loadDemoLinks() {
    const state = read();
    const overrides = { ...state.overrides };
    for (const item of INVENTORY) {
      overrides[item.id] = {
        url: `https://example.com/partner-demo/${item.id}`,
        partnerLabel: "Demo partner",
      };
    }
    write({ ...state, overrides });
  },

  resetAll() {
    write(EMPTY);
  },

  /** Import an exported file. Returns how many items were applied. */
  importJson(text: string): { ok: true; applied: number } | { ok: false; error: string } {
    let parsed: unknown;
    try {
      parsed = JSON.parse(text);
    } catch {
      return { ok: false, error: "That file isn't valid JSON." };
    }
    if (!parsed || typeof parsed !== "object") {
      return { ok: false, error: "Nothing to import in that file." };
    }
    const data = parsed as { items?: unknown; overrides?: unknown; clicks?: unknown };

    let incoming: AffiliateState;
    if (Array.isArray(data.items)) {
      const overrides: Record<string, AffiliateOverride> = {};
      const clicks: Record<string, number> = {};
      for (const row of data.items as Record<string, unknown>[]) {
        if (!row || typeof row.id !== "string") continue;
        overrides[row.id] = {
          url: typeof row.affiliateUrl === "string" ? row.affiliateUrl : null,
          partnerLabel: typeof row.partnerLabel === "string" ? row.partnerLabel : undefined,
        };
        if (typeof row.localClicks === "number") clicks[row.id] = row.localClicks;
      }
      incoming = sanitize({ overrides, clicks });
    } else {
      incoming = sanitize(data);
    }

    const applied = Object.keys(incoming.overrides).length;
    if (!applied && !Object.keys(incoming.clicks).length) {
      return { ok: false, error: "No matching catalog items were found in that file." };
    }
    const state = read();
    write({
      overrides: { ...state.overrides, ...incoming.overrides },
      clicks: { ...state.clicks, ...incoming.clicks },
    });
    return { ok: true, applied };
  },
};

export function useAffiliateState(): AffiliateState {
  return useSyncExternalStore(
    affiliateStore.subscribe,
    affiliateStore.getSnapshot,
    affiliateStore.getServerSnapshot,
  );
}

export function effectiveUrl(state: AffiliateState, item: InventoryItem): string | null {
  const override = state.overrides[item.id];
  if (override && override.url !== undefined) return override.url;
  return item.affiliateUrl;
}

export function effectiveLabel(state: AffiliateState, item: InventoryItem): string {
  return state.overrides[item.id]?.partnerLabel?.trim() || item.partnerLabel;
}

export function linkSource(state: AffiliateState, item: InventoryItem): LinkSource {
  const url = effectiveUrl(state, item);
  if (!url) return "none";
  if (url.includes("example.com")) return "demo";
  const override = state.overrides[item.id];
  return override && override.url !== undefined ? "browser" : "catalog";
}

export function buildExport(state: AffiliateState) {
  return {
    store: "SMD GUNS & AMMO",
    exportedAt: new Date().toISOString(),
    note:
      "Affiliate links saved in one browser. To publish them for every visitor, copy each affiliateUrl into src/data/showroom.ts. localClicks only counts clicks made in that browser.",
    items: INVENTORY.map((item) => ({
      id: item.id,
      name: item.name,
      brand: item.brand,
      affiliateUrl: effectiveUrl(state, item),
      partnerLabel: effectiveLabel(state, item),
      source: linkSource(state, item),
      localClicks: state.clicks[item.id] ?? 0,
    })),
  };
}
