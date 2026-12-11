import type { Metadata } from "next";

export const SITE_URL = "https://smd-guns-and-ammo.vercel.app";

export const SITE_TITLE = "SMD GUNS & AMMO — West Valley Firearms Showroom & FFL | Goodyear, AZ";

export const SITE_DESCRIPTION =
  "Licensed firearms retailer at 3673 S Bullard Ave in Goodyear, Arizona. Showroom inventory, brands, ammunition, optics and in-house FFL transfers for the West Valley. 5.0 ★ from 33 Google reviews.";

const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "SMD GUNS & AMMO — West Valley Firearms Showroom & FFL. Goodyear, AZ: inventory, brands, FFL transfers.",
};

/**
 * Per-route metadata. A route's own `openGraph` replaces the inherited one, so
 * the preview image is listed explicitly or nested pages would share without it.
 */
export function pageMetadata(path: string, title: string, description: string): Metadata {
  const full = `${title} | SMD GUNS & AMMO`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: `${SITE_URL}${path}`,
      siteName: "SMD GUNS & AMMO",
      title: full,
      description,
      locale: "en_US",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: full,
      description,
      images: [{ url: "/twitter-image", width: 1200, height: 630, alt: OG_IMAGE.alt }],
    },
  };
}
