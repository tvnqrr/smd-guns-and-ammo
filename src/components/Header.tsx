"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BUSINESS, NAV_LINKS } from "@/lib/business";
import { getStoreStatus, type StoreStatus } from "@/lib/hours";
import {
  Emblem,
  IconArrow,
  IconClose,
  IconInstagram,
  IconMenu,
  IconPhone,
  Wordmark,
} from "./Brand";

function StatusDot({ open }: { open: boolean }) {
  return (
    <span className="relative flex h-2 w-2 shrink-0">
      {open && (
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber/70 opacity-75" />
      )}
      <span
        className={`relative inline-flex h-2 w-2 rounded-full ${
          open ? "bg-amber" : "bg-ink-inv-soft/60"
        }`}
      />
    </span>
  );
}

export default function Header() {
  const [status, setStatus] = useState<StoreStatus | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const tick = () => setStatus(getStoreStatus());
    tick();
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      {/* Live store status bar */}
      <div className="fixed inset-x-0 top-0 z-50 border-b border-hairline-inv bg-obsidian/95 backdrop-blur-xl">
        <div className="mx-auto flex h-9 max-w-[1320px] items-center justify-between gap-4 px-4 sm:px-7">
          <div className="flex min-w-0 items-center gap-2.5">
            <StatusDot open={Boolean(status?.isOpen)} />
            <span className="font-mono-spec truncate text-[10px] uppercase tracking-[0.18em] text-ink-inv">
              {status ? status.label : "Store hours"}
            </span>
            <span className="hidden text-hairline-inv-strong sm:inline" aria-hidden="true">
              /
            </span>
            <span className="font-mono-spec hidden truncate text-[10px] uppercase tracking-[0.18em] text-ink-inv-soft sm:inline">
              {status ? status.detail : "Mon–Fri 10–6 · Sat 10–3"}
            </span>
          </div>
          <a
            href={BUSINESS.phoneHref}
            className="arrow-glide font-mono-spec flex shrink-0 items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-ink-inv transition-colors hover:text-brass-bright"
          >
            <IconPhone className="h-3 w-3" />
            {BUSINESS.phoneDisplay}
          </a>
        </div>
      </div>

      {/* Floating glass header */}
      <header className="fixed inset-x-0 top-9 z-40 px-3 pt-3 sm:px-5 sm:pt-4">
        <div
          className={`mx-auto flex max-w-[1320px] items-center gap-4 rounded-full border px-3 py-2 backdrop-blur-xl transition-all duration-500 sm:px-4 ${
            scrolled
              ? "border-hairline-strong bg-surface/85 shadow-[0_18px_50px_-30px_rgba(11,14,20,0.6)]"
              : "border-hairline bg-surface/65"
          }`}
        >
          <a
            href="#top"
            className="flex shrink-0 items-center gap-2.5 pl-1 text-ink transition-opacity hover:opacity-70"
          >
            <Emblem className="h-8 w-8 text-brass" />
            <Wordmark compact />
          </a>

          <nav className="ml-auto hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-3 py-2 text-[12.5px] text-ink-soft transition-colors hover:bg-ink/[0.04] hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            <a
              href={BUSINESS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`SMD GUNS & AMMO on Instagram, ${BUSINESS.instagramHandle}`}
              className="hidden h-9 w-9 items-center justify-center rounded-full border border-hairline text-ink-soft transition-colors hover:border-brass/50 hover:text-brass sm:flex"
            >
              <IconInstagram className="h-[15px] w-[15px]" />
            </a>
            <a
              href={BUSINESS.phoneHref}
              aria-label={`Call SMD GUNS & AMMO at ${BUSINESS.phoneDisplay}`}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline text-ink-soft transition-colors hover:border-brass/50 hover:text-brass sm:hidden"
            >
              <IconPhone className="h-[15px] w-[15px]" />
            </a>
            <a
              href="#inquiry"
              className="arrow-glide hidden items-center gap-2 rounded-full bg-obsidian px-4 py-2.5 text-[12.5px] font-medium text-ink-inv transition-colors hover:bg-brass sm:flex"
            >
              Inquire / FFL Transfer
              <IconArrow className="glide h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline text-ink lg:hidden"
            >
              <IconMenu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[60] bg-obsidian lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
          >
            <div className="precision-grid flex h-full flex-col px-6 py-6">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2.5 text-ink-inv">
                  <Emblem className="h-8 w-8 text-brass-bright" />
                  <Wordmark compact />
                </span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-hairline-inv text-ink-inv"
                >
                  <IconClose className="h-4 w-4" />
                </button>
              </div>

              <nav className="mt-12 flex flex-col gap-1">
                {NAV_LINKS.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 * i + 0.08, duration: 0.5 }}
                    className="font-display border-b border-hairline-inv py-4 text-[26px] text-ink-inv"
                  >
                    {link.label}
                  </motion.a>
                ))}
              </nav>

              <div className="mt-auto flex flex-col gap-3 pt-10">
                <a
                  href="#inquiry"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between rounded-full bg-brass px-5 py-4 text-sm font-medium text-white"
                >
                  Inquire / FFL Transfer
                  <IconArrow className="h-4 w-4" />
                </a>
                <a
                  href={BUSINESS.phoneHref}
                  className="font-mono-spec flex items-center justify-between rounded-full border border-hairline-inv px-5 py-4 text-sm text-ink-inv"
                >
                  {BUSINESS.phoneDisplay}
                  <IconPhone className="h-4 w-4" />
                </a>
                <a
                  href={BUSINESS.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-spec flex items-center justify-between rounded-full border border-hairline-inv px-5 py-4 text-sm text-ink-inv-soft"
                >
                  {BUSINESS.instagramHandle}
                  <IconInstagram className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
