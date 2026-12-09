import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt =
  "SMD GUNS & AMMO — Firearms, Ammunition, Optics & FFL Transfers in Goodyear, Arizona";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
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
              "radial-gradient(circle, rgba(217,119,6,0.34) 0%, rgba(180,83,9,0.12) 45%, rgba(9,11,14,0) 70%)",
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
              "radial-gradient(circle, rgba(180,83,9,0.24) 0%, rgba(9,11,14,0) 70%)",
          }}
        />

        {/* Body */}
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            flex: 1,
            padding: "68px 72px 0 72px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
            <svg width="72" height="72" viewBox="0 0 48 48" fill="none">
              <path
                d="M24 2.5 42 9.2v14.1c0 11.2-7.3 19.3-18 22.2C13.3 42.6 6 34.5 6 23.3V9.2L24 2.5Z"
                stroke="#D97706"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path
                d="M24 7.2 37.4 12v11.3c0 8.9-5.6 15.4-13.4 17.8C16.2 38.7 10.6 32.2 10.6 23.3V12L24 7.2Z"
                stroke="#D97706"
                strokeOpacity="0.35"
                strokeWidth="1"
                strokeLinejoin="round"
              />
              <circle cx="24" cy="23" r="8.4" stroke="#D97706" strokeWidth="1.5" />
              <circle cx="24" cy="23" r="2.1" fill="#D97706" />
              <path
                d="M24 9.6v6.6M24 29.9v6.6M10.9 23h6.6M30.5 23h6.6"
                stroke="#D97706"
                strokeWidth="1.5"
              />
            </svg>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div
                style={{
                  display: "flex",
                  fontSize: 15,
                  letterSpacing: 6,
                  color: "#94A3B8",
                  textTransform: "uppercase",
                }}
              >
                Licensed Firearms Retailer
              </div>
              <div
                style={{
                  display: "flex",
                  marginTop: 8,
                  fontSize: 15,
                  letterSpacing: 6,
                  color: "#D97706",
                  textTransform: "uppercase",
                }}
              >
                Est. Goodyear · Arizona
              </div>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              marginTop: 76,
              fontSize: 96,
              fontWeight: 800,
              letterSpacing: -3.4,
              color: "#F8FAFC",
              lineHeight: 1,
            }}
          >
            SMD GUNS &amp; AMMO
          </div>

          <div
            style={{
              display: "flex",
              marginTop: 30,
              fontSize: 31,
              color: "#94A3B8",
              letterSpacing: -0.5,
              lineHeight: 1.3,
              maxWidth: 940,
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
            background: "rgba(248,250,252,0.035)",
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
