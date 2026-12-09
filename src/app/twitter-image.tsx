import OpengraphImage from "./opengraph-image";

export const runtime = "nodejs";
export const alt =
  "SMD GUNS & AMMO — Firearms, Ammunition, Optics & FFL Transfers in Goodyear, Arizona";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function TwitterImage() {
  return OpengraphImage();
}
