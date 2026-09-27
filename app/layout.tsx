import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MobileCallBar } from "@/components/mobile-call-bar";
import { PageTransition } from "@/components/page-transition";
import { LocalBusinessJsonLd } from "@/components/structured-data";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { site } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Fast Track Recovery | 24/7 Car Towing & Recovery Dubai, UAE",
    template: "%s",
  },
  description:
    "24/7 car towing across all Dubai areas. Fast, reliable recovery for cars, SUVs, vans and bikes, plus battery jump start, flat tyre, fuel delivery and lockout help. Call 052 210 4350 now.",
  keywords: [
    "car towing near me Dubai",
    "car towing services Dubai",
    "towing car nearby Dubai",
    "car recovery Dubai",
    "car towing Dubai",
    "towing service Dubai",
    "roadside assistance Dubai",
    "24/7 towing Dubai",
    "flatbed recovery Dubai",
    "breakdown recovery Dubai",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_AE",
    url: site.url,
    siteName: site.name,
    title: "24/7 Car Towing & Recovery in Dubai | Fast Track Recovery",
    description:
      "One call and we are on the way. Fast car towing, recovery and roadside assistance anywhere in Dubai.",
    images: [{ url: "/images/hero-flatbed-dubai.png", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "24/7 Car Towing & Recovery in Dubai | Fast Track Recovery",
    description: "Fast car towing, recovery and roadside assistance anywhere in Dubai.",
    images: ["/images/hero-flatbed-dubai.png"],
  },
  robots: { index: true, follow: true },
  verification: {
    google: "Amp94lb5cNyf6_8n6hOE8XnGOxyJRYlhqOwEdW8Aqnk",
  },
};

export const viewport: Viewport = {
  themeColor: "#e11924",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-white text-ink">
        <LocalBusinessJsonLd />
        <SiteHeader />
        <main className="flex-1 pb-16 lg:pb-0">
          <PageTransition>{children}</PageTransition>
        </main>
        <SiteFooter />
        <MobileCallBar />
        <SpeedInsights />
      </body>
    </html>
  );
}
