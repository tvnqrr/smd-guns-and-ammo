import { OG_ALT, renderOgCard } from "@/lib/ogCard";

export const runtime = "nodejs";
export const alt = OG_ALT;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return renderOgCard();
}
