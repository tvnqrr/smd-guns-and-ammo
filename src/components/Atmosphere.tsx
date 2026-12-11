"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Desktop-only pointer polish:
 *  - a reticle ring that trails the cursor and opens over interactive targets
 *  - magnetic pull on anything carrying `.magnetic`
 *
 * The native cursor is never hidden, and the whole thing is skipped on coarse
 * pointers and when the visitor asks for reduced motion.
 */
export default function Atmosphere() {
  const ring = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    // Deferred so the effect body never triggers a cascading render.
    const enableFrame = requestAnimationFrame(() => setEnabled(true));

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const current = { ...target };
    let over = false;
    let frame = 0;
    const magnets = new Map<HTMLElement, { x: number; y: number }>();

    const onMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;

      const el = e.target as HTMLElement | null;
      over = Boolean(
        el?.closest("a, button, select, [role='button'], input, textarea"),
      );

      // Magnetic pull
      const magnet = el?.closest<HTMLElement>(".magnetic");
      if (magnet && !magnets.has(magnet)) magnets.set(magnet, { x: 0, y: 0 });
      magnets.forEach((_, node) => {
        const r = node.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const dist = Math.hypot(dx, dy);
        const radius = Math.max(r.width, r.height) * 0.9;

        if (dist < radius) {
          const pull = (1 - dist / radius) * 0.32;
          node.style.transform = `translate(${dx * pull}px, ${dy * pull}px)`;
        } else {
          node.style.transform = "";
          magnets.delete(node);
        }
      });
    };

    const tick = () => {
      current.x += (target.x - current.x) * 0.16;
      current.y += (target.y - current.y) * 0.16;
      if (ring.current) {
        const scale = over ? 1.75 : 1;
        ring.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%) scale(${scale})`;
        ring.current.style.opacity = over ? "0.95" : "0.42";
      }
      frame = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    frame = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(enableFrame);
      cancelAnimationFrame(frame);
      magnets.forEach((_, node) => {
        node.style.transform = "";
      });
    };
  }, []);

  return (
    <>
      {/* Film grain */}
      <div className="grain-overlay" aria-hidden="true" />

      {enabled && (
        <div ref={ring} className="reticle-ring" aria-hidden="true">
          <svg viewBox="0 0 40 40" fill="none">
            <circle cx="20" cy="20" r="15" stroke="currentColor" strokeWidth="1" />
            <path
              d="M20 1.5v7M20 31.5v7M1.5 20h7M31.5 20h7"
              stroke="currentColor"
              strokeWidth="1"
            />
            <circle cx="20" cy="20" r="1.2" fill="currentColor" />
          </svg>
        </div>
      )}
    </>
  );
}
