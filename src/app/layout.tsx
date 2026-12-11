import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Atmosphere from "@/components/Atmosphere";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { AffiliateProvider } from "@/components/affiliate/AffiliateProvider";
import AffiliateManager from "@/components/affiliate/AffiliateManager";
import { BUSINESS, SERVICE_AREA } from "@/lib/business";
import { SITE_URL, SITE_TITLE, SITE_DESCRIPTION } from "@/lib/site";

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-jakarta",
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

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | SMD GUNS & AMMO",
  },
  description: SITE_DESCRIPTION,
  applicationName: BUSINESS.name,
  keywords: [
    "gun store Goodyear AZ",
    "FFL transfer Goodyear",
    "firearms showroom West Valley",
    "ammunition Goodyear Arizona",
    "optics and red dots Arizona",
    "SMD Guns & Ammo",
    ...SERVICE_AREA.map((place) => `gun store ${place} AZ`),
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: BUSINESS.name,
    title: "SMD GUNS & AMMO — West Valley Firearms Showroom & FFL",
    description: SITE_DESCRIPTION,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "SMD GUNS & AMMO — West Valley Firearms Showroom & FFL",
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "Firearms Retail",
};

export const viewport: Viewport = {
  themeColor: "#090807",
  width: "device-width",
  initialScale: 1,
};

const SCHEMA = {
  "@context": "https://schema.org",
  "@type": "GunStore",
  name: BUSINESS.name,
  description: SITE_DESCRIPTION,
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
  geo: { "@type": "GeoCoordinates", latitude: BUSINESS.lat, longitude: BUSINESS.lng },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: BUSINESS.rating,
    reviewCount: BUSINESS.reviewCount,
    bestRating: "5",
  },
  areaServed: SERVICE_AREA.map((place) => ({ "@type": "City", name: `${place}, AZ` })),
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

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${barlow.variable} ${jakarta.variable} ${inter.variable} ${jetbrains.variable}`}
    >
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }}
        />
        <AffiliateProvider>
          <SmoothScroll />
          <Atmosphere />
          <a
            href="#main"
            className="sr-only z-[100] rounded-md bg-blaze-bright px-4 py-2 text-obsidian focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
          >
            Skip to content
          </a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <AffiliateManager />
        </AffiliateProvider>
      </body>
    </html>
  );
}
