import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Browser-tab icon: the store's own lion logo on scorched obsidian with a brass ring. */
export default async function Icon() {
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
          background: "#090807",
          borderRadius: 16,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt=""
          width={58}
          height={58}
          style={{ width: 58, height: 58, borderRadius: 58, border: "3px solid #F59E0B" }}
        />
      </div>
    ),
    { ...size },
  );
}
