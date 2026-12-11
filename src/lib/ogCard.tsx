import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

/* Shared 1200×630 link-preview artwork for opengraph-image and twitter-image.
   Scorched obsidian ground, blaze and brass light, the store's crest, and the
   AZ Desert Operators condensed type. Fonts are committed (OFL) in assets/. */

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_ALT =
  "SMD GUNS & AMMO — West Valley Firearms Showroom & FFL. Goodyear, AZ: inventory, brands, FFL transfers.";

const CONTOURS = [
  "M-40 120 Q 200 70 420 130 T 860 110 T 1260 140",
  "M-40 190 Q 240 140 470 200 T 900 180 T 1260 210",
  "M-40 260 Q 220 220 500 270 T 940 250 T 1260 290",
  "M-40 340 Q 260 290 520 350 T 960 330 T 1260 360",
  "M-40 420 Q 240 380 540 430 T 980 410 T 1260 440",
];

const RIDGE =
  "M0 560 L60 560 L84 530 L170 530 L188 550 L260 550 L300 512 L420 512 L446 542 L540 542 L560 526 L640 526 L668 554 L760 554 L800 518 L900 518 L930 546 L1020 546 L1050 532 L1120 532 L1140 556 L1200 556 V630 H0 Z";

export async function renderOgCard() {
  const [logoBytes, extraBold, semiBold] = await Promise.all([
    readFile(join(process.cwd(), "public", "brand", "smd-logo.jpg")),
    readFile(join(process.cwd(), "assets", "fonts", "BarlowCondensed-ExtraBold.ttf")),
    readFile(join(process.cwd(), "assets", "fonts", "BarlowCondensed-SemiBold.ttf")),
  ]);
  const logo = `data:image/jpeg;base64,${logoBytes.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          position: "relative",
          background: "#090807",
          fontFamily: "Barlow",
          color: "#FAF6F0",
        }}
      >
        {/* Topo + ridge */}
        <svg
          width="1200"
          height="630"
          viewBox="0 0 1200 630"
          style={{ position: "absolute", top: 0, left: 0 }}
        >
          <defs>
            <radialGradient id="blaze" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor="#F97316" stopOpacity="0.55" />
              <stop offset="0.5" stopColor="#EA580C" stopOpacity="0.2" />
              <stop offset="1" stopColor="#090807" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="brass" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor="#F59E0B" stopOpacity="0.32" />
              <stop offset="0.55" stopColor="#EAB308" stopOpacity="0.08" />
              <stop offset="1" stopColor="#090807" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="160" cy="640" r="600" fill="url(#blaze)" />
          <circle cx="1090" cy="30" r="470" fill="url(#brass)" />
          {CONTOURS.map((d, i) => (
            <path key={i} d={d} fill="none" stroke="#F59E0B" strokeWidth={i === 2 ? 1.6 : 1} opacity={i === 2 ? 0.24 : 0.13} />
          ))}
          <path d={RIDGE} fill="#14110E" />
          <path
            d="M0 560 L60 560 L84 530 L170 530 L188 550 L260 550 L300 512 L420 512 L446 542 L540 542 L560 526 L640 526 L668 554 L760 554 L800 518 L900 518 L930 546 L1020 546 L1050 532 L1120 532 L1140 556 L1200 556"
            fill="none"
            stroke="rgba(245,158,11,0.55)"
            strokeWidth="1.5"
          />
        </svg>

        {/* Body */}
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            flex: 1,
            padding: "48px 72px 134px 72px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 128,
                height: 128,
                borderRadius: 128,
                border: "2px solid rgba(249,115,22,0.75)",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={logo}
                alt=""
                width={112}
                height={112}
                style={{ width: 112, height: 112, borderRadius: 112, border: "4px solid #F59E0B" }}
              />
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", fontSize: 26, fontWeight: 600, letterSpacing: 6, color: "#F59E0B" }}>
                LICENSED FIREARMS RETAILER
              </div>
              <div style={{ display: "flex", marginTop: 6, fontSize: 26, fontWeight: 600, letterSpacing: 6, color: "#A89E90" }}>
                3673 S BULLARD AVE · GOODYEAR, ARIZONA
              </div>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              marginTop: 28,
              fontSize: 140,
              fontWeight: 800,
              lineHeight: 0.9,
              letterSpacing: -1,
              color: "#FAF6F0",
            }}
          >
            SMD GUNS &amp; AMMO
          </div>
          <div style={{ display: "flex", marginTop: 12, fontSize: 52, fontWeight: 800, letterSpacing: 0.5, color: "#F97316" }}>
            WEST VALLEY FIREARMS SHOWROOM &amp; FFL
          </div>

          <div style={{ display: "flex", flex: 1 }} />

          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 28, fontWeight: 600, letterSpacing: 3, color: "#F59E0B" }}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="#F59E0B">
                <path d="m12 3.3 2.7 5.6 6.1.85-4.45 4.25 1.05 6.1-5.4-2.9-5.4 2.9 1.05-6.1L3.2 9.75l6.1-.85L12 3.3Z" />
              </svg>
              <span style={{ display: "flex" }}>5.0 · 33 GOOGLE REVIEWS</span>
            </div>
            <div style={{ display: "flex", fontSize: 28, color: "rgba(250,246,240,0.3)" }}>/</div>
            <div style={{ display: "flex", fontSize: 28, fontWeight: 600, letterSpacing: 3, color: "#FAF6F0" }}>
              (623) 398-9058
            </div>
          </div>
          <div style={{ display: "flex", marginTop: 10, fontSize: 28, fontWeight: 600, letterSpacing: 5, color: "#A89E90" }}>
            GOODYEAR, AZ • INVENTORY • BRANDS • FFL TRANSFERS
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Barlow", data: extraBold, weight: 800, style: "normal" },
        { name: "Barlow", data: semiBold, weight: 600, style: "normal" },
      ],
    },
  );
}
