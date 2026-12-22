import type { Metadata } from "next";
import { Sora } from "next/font/google";
import localFont from "next/font/local";
import Script from "next/script";
// Vercel Web Analytics (added 2026-08-25). The /next subpath is the App Router
// build; it renders nothing and injects its script client-side, so it is
// SSR-safe in this server component.
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import SiteLayout from "./components/layout/SiteLayout";
import { getCurrentHours, getTodayLabel, HOLIDAY_CLOSURES } from "@/lib/hours";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://vikingaheimar.is";
const siteName = "Víkingaheimar";
const siteDescription =
  "Experience authentic Viking heritage in Reykjanesbær, Iceland. Explore ships, artifacts, and Norse storytelling.";

/**
 * Display Font: Norse by Joel Carrouche
 * Single-weight runic display font for headings and cinematic titles
 */
const norse = localFont({
  src: "../public/fonts/Norse.otf",
  variable: "--font-display",
  weight: "400",
  display: "swap",
});

/**
 * Body Font: Sora (modern, clean sans-serif)
 * Used for body text, UI, and supporting content
 * Excellent readability and neutral tone
 */
const sora = Sora({
  variable: "--font-text",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  openGraph: {
    type: "website",
    locale: "en_IS",
    url: siteUrl,
    siteName,
    title: siteName,
    description: siteDescription,
    images: [
      {
        url: "/viking.jpg",
        width: 1200,
        height: 630,
        alt: "Viking heritage experience at Víkingaheimar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description: siteDescription,
    images: ["/viking.jpg"],
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [{ url: '/favicon-32.png', sizes: '32x32', type: 'image/png' }],
    shortcut: '/favicon-32.png',
    apple: '/apple-touch-icon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const currentHours = getCurrentHours();
  // Upcoming Christmas closure year (Iceland is UTC year-round). After the
  // 26th it rolls over to next year's closure.
  const nowUtc = new Date();
  // Kept for reference; superseded by holidayClosureDates below.
  // const christmasClosureYear =
  //   nowUtc.getUTCMonth() === 11 && nowUtc.getUTCDate() > 26
  //     ? nowUtc.getUTCFullYear() + 1
  //     : nowUtc.getUTCFullYear();
  const todayUtc = Date.UTC(
    nowUtc.getUTCFullYear(),
    nowUtc.getUTCMonth(),
    nowUtc.getUTCDate(),
  );
  const holidayClosureDates = HOLIDAY_CLOSURES.map(({ month, day }) => {
    let year = nowUtc.getUTCFullYear();
    if (Date.UTC(year, month - 1, day) < todayUtc) year += 1;
    return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  }).sort();
  const museumSchema = {
    "@context": "https://schema.org",
    "@type": "Museum",
    name: siteName,
    description: siteDescription,
    url: siteUrl,
    image: `${siteUrl}/viking.jpg`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Reykjanesbær",
      addressCountry: "IS",
    },
    touristType: "Cultural tourism",
    // Now an array: regular hours + the Christmas closure (24–26 Dec),
    // added 2026-12-22. opens = closes = "00:00" is schema.org for "closed".
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: currentHours.open,
        closes: currentHours.close,
      },
      // Single Christmas entry replaced by one entry per closed day
      // (24–26 Dec, 31 Dec, 1 Jan), each its next upcoming date.
      // {
      //   "@type": "OpeningHoursSpecification",
      //   validFrom: `${christmasClosureYear}-12-24`,
      //   validThrough: `${christmasClosureYear}-12-26`,
      //   opens: "00:00",
      //   closes: "00:00",
      // },
      ...holidayClosureDates.map((date) => ({
        "@type": "OpeningHoursSpecification",
        validFrom: date,
        validThrough: date,
        opens: "00:00",
        closes: "00:00",
      })),
    ],
  };

  return (
    <html lang="is" className="scroll-smooth">
      <body
        className={`${norse.variable} ${sora.variable} bg-base-charcoal text-off-white antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(museumSchema) }}
        />
        <SiteLayout todayHoursLabel={getTodayLabel()}>{children}</SiteLayout>
        <Script
          src="https://widgets.bokun.io/assets/javascripts/apps/build/BokunWidgetsLoader.js?bookingChannelUUID=20a864e3-4bf8-45c4-864f-62c268deb95a"
          strategy="afterInteractive"
        />
        {/* Vercel Web Analytics — mounted once, site-wide (2026-08-25) */}
        <Analytics />
      </body>
    </html>
  );
}
