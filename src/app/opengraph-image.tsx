import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt =
  "SMD GUNS & AMMO — Firearms, Ammunition, Optics & FFL Transfers in Goodyear, Arizona";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const jpegUri = (bytes: Buffer) =>
  `data:image/jpeg;base64,${bytes.toString("base64")}`;

export default async function OpengraphImage() {
  const [backdropBytes, logoBytes] = await Promise.all([
    readFile(join(process.cwd(), "public", "brand", "og-backdrop.jpg")),
    readFile(join(process.cwd(), "public", "brand", "smd-logo.jpg")),
  ]);
  const backdrop = jpegUri(backdropBytes);
  const logo = jpegUri(logoBytes);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          position: "relative",
          background: "#090B0E",
          fontFamily: "sans-serif",
        }}
      >
        {/* Photographic backdrop */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={backdrop}
          alt=""
          width={1200}
          height={630}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1200,
            height: 630,
            objectFit: "cover",
            opacity: 0.3,
          }}
        />
        {/* Obsidian wash so the type stays legible */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            background:
              "linear-gradient(100deg, #090B0E 18%, rgba(9,11,14,0.94) 48%, rgba(9,11,14,0.62) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            background:
              "linear-gradient(to bottom, rgba(9,11,14,0.72) 0%, rgba(9,11,14,0.1) 38%, rgba(9,11,14,0.55) 100%)",
          }}
        />
        {/* Precision grid */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            backgroundImage:
              "linear-gradient(to right, rgba(248,250,252,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(248,250,252,0.055) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
        {/* Brass glow */}
        <div
          style={{
            position: "absolute",
            display: "flex",
            top: -210,
            right: -150,
            width: 760,
            height: 760,
            borderRadius: 760,
            background:
              "radial-gradient(circle, rgba(217,119,6,0.32) 0%, rgba(180,83,9,0.12) 45%, rgba(9,11,14,0) 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            display: "flex",
            bottom: -260,
            left: -180,
            width: 640,
            height: 640,
            borderRadius: 640,
            background:
              "radial-gradient(circle, rgba(180,83,9,0.22) 0%, rgba(9,11,14,0) 70%)",
          }}
        />

        {/* Body */}
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            flex: 1,
            padding: "60px 72px 0 72px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={logo}
              alt=""
              width={104}
              height={104}
              style={{
                width: 104,
                height: 104,
                borderRadius: 104,
                objectFit: "cover",
                border: "1px solid rgba(217,119,6,0.55)",
              }}
            />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div
                style={{
                  display: "flex",
                  fontSize: 15,
                  letterSpacing: 6,
                  color: "#CBD5E1",
                  textTransform: "uppercase",
                }}
              >
                Licensed Firearms Retailer
              </div>
              <div
                style={{
                  display: "flex",
                  marginTop: 9,
                  fontSize: 15,
                  letterSpacing: 6,
                  color: "#F59E0B",
                  textTransform: "uppercase",
                }}
              >
                Goodyear · Arizona
              </div>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              marginTop: 58,
              fontSize: 92,
              fontWeight: 800,
              letterSpacing: -3.2,
              color: "#F8FAFC",
              lineHeight: 1,
            }}
          >
            SMD GUNS &amp; AMMO
          </div>

          <div
            style={{
              display: "flex",
              marginTop: 28,
              fontSize: 30,
              color: "#94A3B8",
              letterSpacing: -0.5,
              lineHeight: 1.3,
              maxWidth: 1010,
            }}
          >
            Firearms, Ammunition, Optics &amp; FFL Transfers • Goodyear &amp; West Valley, AZ
          </div>

          <div style={{ display: "flex", flex: 1 }} />
        </div>

        {/* Bottom bar */}
        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            gap: 20,
            borderTop: "1px solid rgba(248,250,252,0.14)",
            background: "rgba(9,11,14,0.72)",
            padding: "30px 72px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 9,
              fontSize: 22,
              color: "#F59E0B",
              letterSpacing: 1.4,
            }}
          >
            <span style={{ display: "flex" }}>5.0</span>
            <svg width="21" height="21" viewBox="0 0 24 24" fill="#F59E0B">
              <path d="m12 3.3 2.7 5.6 6.1.85-4.45 4.25 1.05 6.1-5.4-2.9-5.4 2.9 1.05-6.1L3.2 9.75l6.1-.85L12 3.3Z" />
            </svg>
            <span style={{ display: "flex" }}>RATED (33 REVIEWS)</span>
          </div>
          <div style={{ display: "flex", fontSize: 20, color: "rgba(248,250,252,0.22)" }}>•</div>
          <div style={{ display: "flex", fontSize: 22, color: "#F8FAFC", letterSpacing: 1.4 }}>
            (623) 398-9058
          </div>
          <div style={{ display: "flex", fontSize: 20, color: "rgba(248,250,252,0.22)" }}>•</div>
          <div style={{ display: "flex", fontSize: 22, color: "#94A3B8", letterSpacing: 1.4 }}>
            3673 S BULLARD AVE #122, GOODYEAR
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
