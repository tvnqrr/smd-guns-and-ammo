import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Syne } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Atmosphere from "@/components/Atmosphere";
import { BUSINESS, SERVICE_AREA } from "@/lib/business";

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

const SITE_URL = "https://smd-guns-and-ammo.vercel.app";

const TITLE = "SMD GUNS & AMMO — Firearms, Ammunition & FFL Transfers in Goodyear, AZ";
const DESCRIPTION =
  "Licensed firearms retailer on S Bullard Ave in Goodyear, Arizona. Handguns, rifles and shotguns, ammunition and range supplies, optics and accessories, plus in-house FFL transfers for the West Valley. 5.0 ★ from 33 Google reviews.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | SMD GUNS & AMMO",
  },
  description: DESCRIPTION,
  applicationName: BUSINESS.name,
  keywords: [
    "gun store Goodyear AZ",
    "FFL transfer Goodyear",
    "ammunition Goodyear Arizona",
    "firearms West Valley Phoenix",
    "optics and red dots Arizona",
    "SMD Guns & Ammo",
    ...SERVICE_AREA.map((place) => `gun store ${place} AZ`),
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: BUSINESS.name,
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "Firearms Retail",
};

export const viewport: Viewport = {
  themeColor: "#090B0E",
  width: "device-width",
  initialScale: 1,
};

const SCHEMA = {
  "@context": "https://schema.org",
  "@type": "GunStore",
  name: BUSINESS.name,
  description: DESCRIPTION,
  url: SITE_URL,
  telephone: BUSINESS.phoneRaw,
  image: `${SITE_URL}/opengraph-image`,
  sameAs: [BUSINESS.instagramUrl, BUSINESS.googleUrl],
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.street,
    addressLocality: BUSINESS.city,
    addressRegion: BUSINESS.state,
    postalCode: BUSINESS.zip,
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: BUSINESS.lat,
    longitude: BUSINESS.lng,
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: BUSINESS.rating,
    reviewCount: BUSINESS.reviewCount,
    bestRating: "5",
  },
  areaServed: SERVICE_AREA.map((place) => ({
    "@type": "City",
    name: `${place}, AZ`,
  })),
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "10:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday"],
      opens: "10:00",
      closes: "15:00",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${syne.variable} ${inter.variable} ${jetbrains.variable}`}>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }}
        />
        <SmoothScroll />
        <Atmosphere />
        {children}
      </body>
    </html>
  );
}
