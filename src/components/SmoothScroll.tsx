"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

const HEADER_OFFSET = -104;

let instance: Lenis | null = null;

let locks = 0;

/** Stop page scroll while a drawer or modal is open. Calls nest. */
export function lockScroll() {
  locks += 1;
  if (locks > 1) return;
  instance?.stop();
  document.documentElement.style.overflow = "hidden";
}

export function unlockScroll() {
  locks = Math.max(0, locks - 1);
  if (locks > 0) return;
  instance?.start();
  document.documentElement.style.overflow = "";
}

function scrollToTarget(target: HTMLElement) {
  if (instance) instance.scrollTo(target, { offset: HEADER_OFFSET, duration: 1.15 });
  else {
    const top = target.getBoundingClientRect().top + window.scrollY + HEADER_OFFSET;
    window.scrollTo({ top });
  }
}

export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!reduced) {
      instance = new Lenis({ lerp: 0.08, smoothWheel: true, touchMultiplier: 1.6 });
    }

    let frame = 0;
    const raf = (time: number) => {
      instance?.raf(time);
      frame = requestAnimationFrame(raf);
    };
    if (instance) frame = requestAnimationFrame(raf);

    // Same-page hash links scroll smoothly instead of jumping.
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey) return;
      const anchor = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>("a[href*='#']");
      if (!anchor || anchor.target === "_blank") return;
      const url = new URL(anchor.href, window.location.href);
      if (url.pathname !== window.location.pathname || !url.hash) return;
      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!target) return;
      event.preventDefault();
      window.history.replaceState(null, "", url.hash);
      scrollToTarget(target);
    };
    document.addEventListener("click", onClick);

    // Hash typed into the address bar (or history back/forward) on the same page.
    const onHashChange = () => {
      const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
      if (target) scrollToTarget(target);
    };
    window.addEventListener("hashchange", onHashChange);

    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("hashchange", onHashChange);
      cancelAnimationFrame(frame);
      instance?.destroy();
      instance = null;
    };
  }, []);

  // New route: honour a #hash, otherwise start at the top.
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const hash = window.location.hash.slice(1);
      const target = hash ? document.getElementById(decodeURIComponent(hash)) : null;
      if (target) scrollToTarget(target);
      else if (instance) instance.scrollTo(0, { immediate: true });
      else window.scrollTo(0, 0);
    });
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return null;
}
