/**
 * Front-page collab video
 * =======================
 * The owner is filming a collab piece. Until it exists, the home page shows an
 * interactive demo reel clearly badged "DEMO PLACEHOLDER".
 *
 * ONE-LINE SWAP — change `source` to one of:
 *   source: { kind: "mp4", src: "/media/collab.mp4" },
 *   source: { kind: "youtube", id: "VIDEO_ID" },
 *   source: { kind: "vimeo", id: "VIDEO_ID" },
 */

export type CollabSource =
  | { kind: "demo" }
  | { kind: "mp4"; src: string }
  | { kind: "youtube"; id: string }
  | { kind: "vimeo"; id: string };

export const COLLAB_VIDEO_CONFIG: {
  source: CollabSource;
  title: string;
  poster: string;
  /** Royalty-free range footage (Pexels) used behind the demo reel only. */
  demoBackdrop: string;
} = {
  source: { kind: "demo" },
  title: "SMD GUNS & AMMO — collab feature",
  poster: "/media/hero-poster.jpg",
  demoBackdrop: "/media/hero-placeholder.mp4",
};
