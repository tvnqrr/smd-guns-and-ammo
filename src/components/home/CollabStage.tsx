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
import { Pause, Play } from "lucide-react";
import { COLLAB_VIDEO_CONFIG, type CollabSource } from "@/data/collab";
import { STORE_VIDEOS } from "@/data/media";
import { GrowFrame } from "@/components/motion/Scroll";
import { EASE, Reveal, SectionHead } from "@/components/ui/Reveal";

const CLIP_LENGTH = 7;

/* Real footage the store posted — stands in until the collab video exists. */
const CLIPS = [
  { id: "desert", title: "Range day", sub: "Arizona desert · filmed by the store", video: STORE_VIDEOS["range-desert"] },
  { id: "indoor", title: "On the lane", sub: "9mm PCC running at the range", video: STORE_VIDEOS["range-indoor"] },
  { id: "night", title: "After dark", sub: "Late-night desert session", video: STORE_VIDEOS["range-night"] },
] as const;

const DURATION = CLIP_LENGTH * CLIPS.length;

const BARS = Array.from({ length: 30 }, (_, i) => ({
  delay: ((i * 37) % 100) / 110,
  duration: 0.6 + ((i * 53) % 60) / 100,
}));

function timecode(seconds: number) {
  const s = Math.max(0, Math.floor(seconds));
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

function Reel() {
  const reduced = useReducedMotion() ?? false;
  const stageRef = useRef<HTMLDivElement>(null);
  const rangeRef = useRef<HTMLInputElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const inView = useInView(stageRef, { amount: 0.35 });

  const [userPlaying, setUserPlaying] = useState<boolean | null>(null);
  const playing = userPlaying ?? !reduced;
  const active = playing && inView;

  const progress = useMotionValue(0);
  const [clip, setClip] = useState(0);
  const [second, setSecond] = useState(0);

  useAnimationFrame((_, delta) => {
    if (!active) return;
    progress.set((progress.get() + delta / 1000 / DURATION) % 1);
  });

  useMotionValueEvent(progress, "change", (v) => {
    const sec = Math.floor(v * DURATION);
    const c = Math.min(CLIPS.length - 1, Math.floor(sec / CLIP_LENGTH));
    setClip((prev) => (prev === c ? prev : c));
    setSecond((prev) => (prev === sec ? prev : sec));
    const range = rangeRef.current;
    if (range && document.activeElement !== range) range.value = String(Math.round(v * 1000));
  });

  // Only the visible clip plays.
  useEffect(() => {
    videoRefs.current.forEach((video, i) => {
      if (!video) return;
      if (i === clip && active) {
        void video.play().catch(() => undefined);
      } else {
        video.pause();
      }
    });
  }, [clip, active]);

  const seek = (v: number) => {
    const clamped = Math.min(0.999, Math.max(0, v));
    progress.set(clamped);
    const target = Math.min(CLIPS.length - 1, Math.floor((clamped * DURATION) / CLIP_LENGTH));
    const video = videoRefs.current[target];
    if (video && Number.isFinite(video.duration) && video.duration > 0) {
      video.currentTime = ((clamped * DURATION) % CLIP_LENGTH) % video.duration;
    }
  };

  const current = CLIPS[clip];

  return (
    <div>
      <GrowFrame className="ticks relative border border-line-brass bg-carbon">
        <div ref={stageRef} className={`relative aspect-[4/5] sm:aspect-video ${active ? "" : "is-paused"}`}>
          {CLIPS.map((c, i) => (
            <video
              key={c.id}
              ref={(el) => {
                videoRefs.current[i] = el;
              }}
              src={c.video.src}
              poster={c.video.poster}
              muted
              loop
              playsInline
              preload={i === 0 ? "auto" : "metadata"}
              aria-hidden="true"
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                i === clip ? "opacity-100" : "opacity-0"
              }`}
              style={{ objectPosition: "50% 45%" }}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/10 to-obsidian/40" />

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              className="absolute inset-x-0 bottom-[86px] px-5 sm:bottom-[92px] sm:px-8"
              initial={{ opacity: 0, y: reduced ? 0 : 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <p className="mono text-[10px] uppercase tracking-[0.24em] text-brass-bright">
                Clip {String(clip + 1).padStart(2, "0")} — @smd_gunsnammo
              </p>
              <h3 className="display mt-2 text-[clamp(2.2rem,6vw,4.6rem)] text-bone">{current.title}</h3>
              <p className="mono mt-2 text-[11px] text-bone/80 sm:text-[12px]">{current.sub}</p>
            </motion.div>
          </AnimatePresence>

          <div className="absolute left-4 top-4 sm:left-6 sm:top-6">
            <span className="tag tag-brass !bg-obsidian/70 !px-2.5 !py-1.5 !text-[9.5px] backdrop-blur-md sm:!text-[10.5px]">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brass-bright" aria-hidden="true" />
              Demo placeholder — ready for collab video
            </span>
          </div>

          <div className="absolute inset-x-0 bottom-0 border-t border-line-bone bg-obsidian/80 px-4 py-3.5 backdrop-blur-md sm:px-6">
            <div className="flex items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => setUserPlaying(!playing)}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blaze-bright text-obsidian transition-transform hover:scale-105"
                aria-label={playing ? "Pause reel" : "Play reel"}
              >
                {playing ? <Pause className="h-4 w-4" fill="currentColor" /> : <Play className="ml-0.5 h-4 w-4" fill="currentColor" />}
              </button>
              <span className="mono w-[44px] shrink-0 text-[11px] text-bone">{timecode(second)}</span>
              <div className="relative h-8 flex-1">
                <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 overflow-hidden rounded-full bg-line-bone-strong">
                  <motion.div style={{ scaleX: progress }} className="h-full w-full origin-left bg-blaze-bright" />
                </div>
                {CLIPS.map((c, i) =>
                  i === 0 ? null : (
                    <span
                      key={c.id}
                      className="absolute top-1/2 h-3 w-px -translate-y-1/2 bg-brass-bright/70"
                      style={{ left: `${(i / CLIPS.length) * 100}%` }}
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
                  aria-label="Scrub reel"
                  className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                />
              </div>
              <div className="hidden h-7 shrink-0 items-end gap-[3px] md:flex" aria-hidden="true">
                {BARS.map((bar, i) => (
                  <span
                    key={i}
                    className="viz-bar block w-[3px] rounded-full bg-brass-bright/80"
                    style={{ height: "100%", animationDelay: `${bar.delay}s`, animationDuration: `${bar.duration}s` }}
                  />
                ))}
              </div>
              <span className="mono hidden shrink-0 text-[11px] text-sand lg:inline">{timecode(DURATION)}</span>
            </div>
          </div>
        </div>
      </GrowFrame>

      <div className="mt-4 grid grid-cols-3 gap-2">
        {CLIPS.map((c, i) => {
          const isActive = i === clip;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => seek((i * CLIP_LENGTH + 0.05) / DURATION)}
              className={`tactile relative overflow-hidden rounded-lg border px-4 py-3.5 text-left ${
                isActive ? "border-line-blaze bg-carbon-2" : "border-line-bone bg-carbon"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="reel-clip"
                  className="absolute inset-x-0 bottom-0 h-0.5 bg-blaze-bright"
                  transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="mono text-[9.5px] uppercase tracking-[0.2em] text-sand">
                {timecode(i * CLIP_LENGTH)}
              </span>
              <span className={`sub mt-1 block text-[13.5px] ${isActive ? "text-bone" : "text-sand"}`}>{c.title}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function RealVideo({ source }: { source: Exclude<CollabSource, { kind: "demo" }> }) {
  return (
    <GrowFrame className="ticks relative aspect-video border border-line-brass bg-carbon">
      {source.kind === "mp4" ? (
        <video src={source.src} poster={COLLAB_VIDEO_CONFIG.poster} controls playsInline preload="metadata" className="h-full w-full object-cover" />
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
    </GrowFrame>
  );
}

export default function CollabStage() {
  const { source } = COLLAB_VIDEO_CONFIG;
  return (
    <section className="clip-x relative bg-obsidian py-24 sm:py-32">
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
              ? "The store's collab feature is being filmed. Until it lands, this stage plays real clips the store posted from the range."
              : "The SMD GUNS & AMMO collab feature."
          }
        />
        <Reveal className="mt-12">{source.kind === "demo" ? <Reel /> : <RealVideo source={source} />}</Reveal>
      </div>
    </section>
  );
}
