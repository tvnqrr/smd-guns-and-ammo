"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
} from "framer-motion";
import { Check, Pause, Play } from "lucide-react";
import { COLLAB_VIDEO_CONFIG, type CollabSource } from "@/data/collab";
import { PICKUP_CHECKLIST, SERVICE_AREA } from "@/lib/business";
import Silhouette from "@/components/art/Silhouette";
import { Ridge } from "@/components/art/Backdrops";
import { EASE, Reveal, SectionHead } from "@/components/ui/Reveal";

const DURATION = 24;
const CHAPTER_LENGTH = 6;

const CHAPTERS = [
  { id: "showroom", title: "The Showroom", sub: "3673 S Bullard Ave · Goodyear, AZ" },
  { id: "counter", title: "Counter Inventory", sub: "9mm · 5.56 NATO · .308 Win · .22 LR · 12 GA" },
  { id: "ffl", title: "FFL Transfers In House", sub: "Inbound & outbound · checked at the counter" },
  { id: "valley", title: "West Valley, Arizona", sub: SERVICE_AREA.join(" · ") },
] as const;

const BARS = Array.from({ length: 30 }, (_, i) => ({
  delay: ((i * 37) % 100) / 110,
  duration: 0.6 + ((i * 53) % 60) / 100,
}));

const CALIBERS = ["9mm", "5.56 NATO", ".308 Win", ".22 LR", "12 GA"];

function timecode(seconds: number) {
  const s = Math.max(0, Math.floor(seconds));
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

/* ---------- Chapter overlays ---------- */

function ChapterArt({ chapter, reduced }: { chapter: number; reduced: boolean }) {
  const rise = (delay: number) => ({
    initial: { opacity: 0, y: reduced ? 0 : 26 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: EASE },
  });

  if (chapter === 0) {
    return (
      <div className="flex h-full items-end justify-center gap-[4%] px-[6%] pb-[30%] sm:pb-[16%]">
        {(["pistol-compact", "rifle-ar", "optic-reflex"] as const).map((kind, i) => (
          <motion.div key={kind} {...rise(0.15 + i * 0.12)} className={kind === "rifle-ar" ? "w-[44%]" : "w-[22%]"}>
            <Silhouette kind={kind} className="w-full drop-shadow-[0_18px_24px_rgba(0,0,0,0.6)]" />
            <div className="mt-3 h-px w-full bg-brass-bright/50" />
          </motion.div>
        ))}
      </div>
    );
  }

  if (chapter === 1) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-6 pb-[24%] sm:pb-[10%]">
        <motion.svg
          viewBox="0 0 200 200"
          className="h-[34%] w-auto text-blaze-bright"
          initial={{ scale: reduced ? 1 : 1.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: EASE }}
          aria-hidden="true"
        >
          <circle cx="100" cy="100" r="84" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="100" cy="100" r="40" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.6" />
          <path d="M100 4 V70 M100 130 V196 M4 100 H70 M130 100 H196" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="100" cy="100" r="3" fill="currentColor" />
        </motion.svg>
        <div className="flex flex-wrap justify-center gap-2 px-6">
          {CALIBERS.map((c, i) => (
            <motion.span key={c} {...rise(0.25 + i * 0.08)} className="tag tag-brass !text-[11px]">
              {c}
            </motion.span>
          ))}
        </div>
      </div>
    );
  }

  if (chapter === 2) {
    return (
      <div className="flex h-full items-center justify-center pb-[26%] sm:pb-[10%]">
        <motion.div {...rise(0.1)} className="ticks w-[min(420px,80%)] rounded-lg border border-line-brass bg-obsidian/75 p-5 backdrop-blur-sm">
          <p className="mono text-[10px] uppercase tracking-[0.22em] text-brass-bright">Arizona pickup checklist</p>
          <ul className="mt-4 space-y-3">
            {PICKUP_CHECKLIST.map((line, i) => (
              <motion.li key={line} {...rise(0.3 + i * 0.22)} className="flex items-center gap-3 text-[13px] text-bone">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-sm bg-blaze-bright text-obsidian">
                  <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                </span>
                {line}
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative h-full">
      <motion.div
        className="absolute left-1/2 top-[22%] h-[38%] w-auto -translate-x-1/2 rounded-full"
        style={{
          aspectRatio: "1",
          background: "radial-gradient(circle, rgba(249,115,22,0.85), rgba(234,88,12,0.35) 45%, transparent 70%)",
        }}
        initial={{ y: reduced ? 0 : 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.2, ease: EASE }}
      />
      <Ridge className="absolute inset-x-0 bottom-[22%] h-[22%] w-full sm:bottom-[12%]" fill="#090807" />
    </div>
  );
}

/* ---------- Demo reel ---------- */

function DemoReel() {
  const reduced = useReducedMotion() ?? false;
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const rangeRef = useRef<HTMLInputElement>(null);
  const inView = useInView(stageRef, { amount: 0.35 });

  const [userPlaying, setUserPlaying] = useState<boolean | null>(null);
  const playing = userPlaying ?? !reduced;
  const active = playing && inView;

  const progress = useMotionValue(0);
  const [chapter, setChapter] = useState(0);
  const [second, setSecond] = useState(0);

  useAnimationFrame((_, delta) => {
    if (!active) return;
    progress.set((progress.get() + delta / 1000 / DURATION) % 1);
  });

  useMotionValueEvent(progress, "change", (v) => {
    const sec = Math.floor(v * DURATION);
    const ch = Math.min(CHAPTERS.length - 1, Math.floor(sec / CHAPTER_LENGTH));
    setChapter((prev) => (prev === ch ? prev : ch));
    setSecond((prev) => (prev === sec ? prev : sec));
    const range = rangeRef.current;
    if (range && document.activeElement !== range) range.value = String(Math.round(v * 1000));
  });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (active) void video.play().catch(() => undefined);
    else video.pause();
  }, [active]);

  const seek = (v: number) => {
    const clamped = Math.min(0.999, Math.max(0, v));
    progress.set(clamped);
    const video = videoRef.current;
    if (video && Number.isFinite(video.duration) && video.duration > 0) {
      video.currentTime = (clamped * DURATION) % video.duration;
    }
  };

  const current = CHAPTERS[chapter];

  return (
    <div>
      <div
        ref={stageRef}
        className={`ticks relative aspect-[4/5] overflow-hidden rounded-xl border border-line-brass bg-carbon sm:aspect-video ${
          active ? "" : "is-paused"
        }`}
      >
        <video
          ref={videoRef}
          src={COLLAB_VIDEO_CONFIG.demoBackdrop}
          poster={COLLAB_VIDEO_CONFIG.poster}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ filter: "sepia(0.6) saturate(1.4) hue-rotate(-14deg) contrast(1.15) brightness(0.4)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-obsidian/60" />
        <div
          className="absolute inset-0"
          style={{ background: "radial-gradient(ellipse at center, transparent 40%, rgba(9,8,7,0.75) 100%)" }}
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
          >
            <ChapterArt chapter={chapter} reduced={reduced} />
            <div className="absolute inset-x-0 bottom-[86px] px-5 sm:bottom-[92px] sm:px-8">
              <motion.p
                className="mono text-[10px] uppercase tracking-[0.24em] text-brass-bright"
                initial={{ opacity: 0, x: reduced ? 0 : -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, ease: EASE }}
              >
                Ch {String(chapter + 1).padStart(2, "0")} — SMD Guns &amp; Ammo
              </motion.p>
              <motion.h3
                className="display mt-2 text-[clamp(2.2rem,6vw,4.6rem)] text-bone"
                initial={{ opacity: 0, y: reduced ? 0 : 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
              >
                {current.title}
              </motion.h3>
              <motion.p
                className="mono mt-2 text-[11px] leading-relaxed text-sand sm:text-[12px]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                {current.sub}
              </motion.p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Placeholder badge */}
        <div className="absolute left-4 top-4 sm:left-6 sm:top-6">
          <span className="tag tag-brass !bg-obsidian/70 !px-2.5 !py-1.5 !text-[9.5px] backdrop-blur-md sm:!text-[10.5px]">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brass-bright" aria-hidden="true" />
            Demo placeholder — ready for collab video
          </span>
        </div>
        <div className="mono absolute right-4 top-4 hidden text-[10.5px] tracking-[0.18em] text-sand sm:right-6 sm:top-6 sm:block">
          {timecode(second)} / {timecode(DURATION)}
        </div>

        {/* Controls */}
        <div className="absolute inset-x-0 bottom-0 border-t border-line-bone bg-obsidian/80 px-4 py-3.5 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => setUserPlaying(!playing)}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blaze-bright text-obsidian transition-transform hover:scale-105"
              aria-label={playing ? "Pause demo reel" : "Play demo reel"}
            >
              {playing ? <Pause className="h-4 w-4" fill="currentColor" /> : <Play className="ml-0.5 h-4 w-4" fill="currentColor" />}
            </button>

            <span className="mono w-[44px] shrink-0 text-[11px] text-bone">{timecode(second)}</span>

            <div className="relative h-8 flex-1">
              <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 overflow-hidden rounded-full bg-line-bone-strong">
                <motion.div style={{ scaleX: progress }} className="h-full w-full origin-left bg-blaze-bright" />
              </div>
              {CHAPTERS.map((c, i) =>
                i === 0 ? null : (
                  <span
                    key={c.id}
                    className="absolute top-1/2 h-3 w-px -translate-y-1/2 bg-brass-bright/70"
                    style={{ left: `${(i / CHAPTERS.length) * 100}%` }}
                    aria-hidden="true"
                  />
                ),
              )}
              <input
                ref={rangeRef}
                type="range"
                min={0}
                max={1000}
                step={1}
                defaultValue={0}
                onChange={(e) => seek(Number(e.target.value) / 1000)}
                aria-label="Scrub demo reel"
                className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
              />
            </div>

            <div className="hidden h-7 shrink-0 items-end gap-[3px] md:flex" aria-hidden="true">
              {BARS.map((bar, i) => (
                <span
                  key={i}
                  className="viz-bar block w-[3px] rounded-full bg-brass-bright/80"
                  style={{
                    height: "100%",
                    animationDelay: `${bar.delay}s`,
                    animationDuration: `${bar.duration}s`,
                  }}
                />
              ))}
            </div>
            <span className="mono hidden shrink-0 text-[9px] uppercase tracking-[0.16em] text-sand lg:inline">
              Visual only
            </span>
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 lg:grid-cols-4">
        {CHAPTERS.map((c, i) => {
          const isActive = i === chapter;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => seek((i * CHAPTER_LENGTH + 0.05) / DURATION)}
              className={`tactile relative overflow-hidden rounded-lg border px-4 py-3.5 text-left ${
                isActive ? "border-line-blaze bg-carbon-2" : "border-line-bone bg-carbon"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="reel-chapter"
                  className="absolute inset-x-0 bottom-0 h-0.5 bg-blaze-bright"
                  transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="mono text-[9.5px] uppercase tracking-[0.2em] text-sand">
                {timecode(i * CHAPTER_LENGTH)} · Ch {String(i + 1).padStart(2, "0")}
              </span>
              <span className={`sub mt-1 block text-[13.5px] ${isActive ? "text-bone" : "text-sand"}`}>
                {c.title}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function RealVideo({ source }: { source: Exclude<CollabSource, { kind: "demo" }> }) {
  return (
    <div className="ticks relative aspect-video overflow-hidden rounded-xl border border-line-brass bg-carbon">
      {source.kind === "mp4" ? (
        <video
          src={source.src}
          poster={COLLAB_VIDEO_CONFIG.poster}
          controls
          playsInline
          preload="metadata"
          className="h-full w-full object-cover"
        />
      ) : (
        <iframe
          title={COLLAB_VIDEO_CONFIG.title}
          src={
            source.kind === "youtube"
              ? `https://www.youtube-nocookie.com/embed/${source.id}?rel=0`
              : `https://player.vimeo.com/video/${source.id}?dnt=1`
          }
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
          className="h-full w-full"
        />
      )}
    </div>
  );
}

export default function CollabStage() {
  const { source } = COLLAB_VIDEO_CONFIG;
  return (
    <section className="relative overflow-hidden bg-obsidian py-24 sm:py-32">
      <div
        className="pointer-events-none absolute -left-40 top-20 h-[520px] w-[520px] rounded-full blur-[140px]"
        style={{ background: "radial-gradient(closest-side, rgba(234,88,12,0.22), transparent)" }}
      />
      <div className="wrap relative">
        <SectionHead
          eyebrow="Front-page feature"
          title={
            <>
              The collab <span className="text-blaze-grad">reel.</span>
            </>
          }
          intro={
            source.kind === "demo"
              ? "The store's collab feature is being filmed. Until it lands, this stage runs a demo reel of the counter — the real cut drops in right here."
              : "The SMD GUNS & AMMO collab feature."
          }
        />
        <Reveal className="mt-12">
          {source.kind === "demo" ? <DemoReel /> : <RealVideo source={source} />}
        </Reveal>
      </div>
    </section>
  );
}
