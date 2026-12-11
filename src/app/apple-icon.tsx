import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen / bookmark icon. */
export default async function AppleIcon() {
  const logo = await readFile(join(process.cwd(), "public", "brand", "smd-logo.jpg"));
  const src = `data:image/jpeg;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "radial-gradient(circle at 50% 60%, #2a160a 0%, #090807 70%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 158,
            height: 158,
            borderRadius: 158,
            border: "2px solid rgba(249,115,22,0.7)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt=""
            width={140}
            height={140}
            style={{ width: 140, height: 140, borderRadius: 140, border: "4px solid #F59E0B" }}
          />
        </div>
      </div>
    ),
    { ...size },
  );
}
