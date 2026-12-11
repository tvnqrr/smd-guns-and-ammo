"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Link as LinkIcon, Menu, Phone, X } from "lucide-react";
import { BUSINESS, NAV_LINKS } from "@/lib/business";
import { useAffiliateUI } from "@/components/affiliate/AffiliateProvider";
import { lockScroll, unlockScroll } from "@/components/SmoothScroll";
import Crest from "@/components/ui/Crest";
import StatusBadge from "@/components/ui/StatusBadge";
import { EASE } from "@/components/ui/Reveal";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export default function Header() {
  const pathname = usePathname();
  const { openManager } = useAffiliateUI();
  const reduced = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    lockScroll();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      unlockScroll();
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50">
      <div className="border-b border-line-brass bg-obsidian/85 backdrop-blur-xl">
        <div className="wrap flex h-[72px] items-center gap-4">
          <Link href="/" className="group flex shrink-0 items-center gap-3" aria-label="SMD GUNS & AMMO home">
            <Crest size={40} />
            <span className="flex flex-col">
              <span className="display text-[23px] leading-none tracking-[0.01em] text-bone transition-colors group-hover:text-blaze-bright">
                SMD Guns &amp; Ammo
              </span>
              <span className="mono mt-1 hidden text-[9px] uppercase tracking-[0.24em] text-sand sm:block">
                West Valley · Goodyear, AZ
              </span>
            </span>
          </Link>

          <nav aria-label="Primary" className="ml-4 hidden items-center gap-0.5 rounded-lg border border-line-bone bg-carbon/70 p-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative rounded-md px-3.5 py-2 text-[13px] font-medium transition-colors ${
                    active ? "text-bone" : "text-sand hover:text-bone"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-md border border-line-blaze bg-carbon-2 shadow-[inset_0_-2px_0_0_#F97316]"
                      transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative">{link.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center gap-2.5">
            <span className="hidden xl:inline-flex">
              <StatusBadge showDetail={false} />
            </span>
            <a
              href={BUSINESS.phoneHref}
              className="mono hidden items-center gap-2 rounded-md px-2.5 py-2 text-[13px] text-bone transition-colors hover:text-blaze-bright xl:inline-flex"
            >
              <Phone className="h-3.5 w-3.5 text-brass-bright" aria-hidden="true" />
              {BUSINESS.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={() => openManager()}
              className="btn btn-ghost magnetic hidden !px-3.5 !py-2.5 !text-[12.5px] md:inline-flex"
            >
              <LinkIcon className="h-3.5 w-3.5 text-brass-bright" aria-hidden="true" />
              <span className="hidden xl:inline">Owner Affiliate Links</span>
              <span className="xl:hidden">Affiliate Links</span>
            </button>
            <a
              href={BUSINESS.phoneHref}
              className="flex h-10 w-10 items-center justify-center rounded-md border border-line-bone text-bone lg:hidden"
              aria-label={`Call ${BUSINESS.phoneDisplay}`}
            >
              <Phone className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-md border border-line-bone text-bone lg:hidden"
              aria-label="Open menu"
              aria-expanded={menuOpen}
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Status strip below xl so the live indicator is always in the header */}
      <div className="border-b border-line-bone bg-carbon/95 xl:hidden">
        <div className="wrap flex h-9 items-center justify-between gap-3">
          <div className="min-w-0 overflow-hidden">
            <StatusBadge />
          </div>
          <a href={BUSINESS.phoneHref} className="mono shrink-0 whitespace-nowrap text-[11.5px] text-bone">
            {BUSINESS.phoneDisplay}
          </a>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[70] flex flex-col bg-obsidian lg:hidden"
            initial={{ opacity: 0, y: reduced ? 0 : -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduced ? 0 : -16 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <div className="wrap flex h-[72px] items-center justify-between">
              <span className="flex items-center gap-3">
                <Crest size={36} />
                <span className="display text-[21px] text-bone">SMD Guns &amp; Ammo</span>
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-md border border-line-bone text-bone"
                aria-label="Close menu"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <nav aria-label="Mobile" className="wrap mt-6 flex flex-col">
              {NAV_LINKS.map((link, i) => {
                const active = isActive(pathname, link.href);
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: reduced ? 0 : -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.05, duration: 0.45, ease: EASE }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className={`display flex items-center justify-between border-b border-line-bone py-4 text-[44px] ${
                        active ? "text-blaze-bright" : "text-bone"
                      }`}
                    >
                      {link.label}
                      <span className="mono text-[11px] tracking-[0.2em] text-sand">0{i + 1}</span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>
            <div className="wrap mt-auto space-y-3 pb-8 pt-6">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  openManager();
                }}
                className="btn btn-ghost w-full"
              >
                <LinkIcon className="h-4 w-4 text-brass-bright" aria-hidden="true" /> Owner Affiliate Links
              </button>
              <a href={BUSINESS.phoneHref} className="btn btn-blaze w-full">
                <Phone className="h-4 w-4" aria-hidden="true" /> Call {BUSINESS.phoneDisplay}
              </a>
              <p className="mono pt-2 text-center text-[10.5px] text-sand">{BUSINESS.addressOneLine}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
