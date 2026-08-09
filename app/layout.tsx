import type { Metadata } from "next";
import "./globals.css";

/*
import { Geist } from "next/font/google";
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
    default: "Fast Track Recovery | 24/7 Car Towing & Recovery in Dubai & UAE",
    template: "%s | Fast Track Recovery",
  },
  description:
    "24/7 car towing near you across the UAE. Fast, reliable recovery for cars, SUVs, vans and bikes, plus battery jump start, flat tyre, fuel delivery and lockout help. Call now.",
  keywords: [
    "car towing near me",
    "car towing services",
    "towing car nearby",
    "car recovery Dubai",
    "24/7 towing UAE",
    "roadside assistance Dubai",
    "flatbed recovery UAE",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_AE",
    url: site.url,
    siteName: site.name,
    title: "24/7 Car Towing & Recovery Across the UAE | Fast Track Recovery",
    description:
      "One call and we are on the way. Fast car towing, recovery and roadside assistance anywhere in the UAE.",
    images: [{ url: "/images/hero-flatbed-dubai.png", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "24/7 Car Towing & Recovery Across the UAE | Fast Track Recovery",
    description: "Fast car towing, recovery and roadside assistance anywhere in the UAE.",
    images: ["/images/hero-flatbed-dubai.png"],
  },
  robots: { index: true, follow: true },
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
*/

export const metadata: Metadata = {
  title: "abcfded.com",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr">
      <head>
        <meta name="color-scheme" content="light dark" />
        <meta name="theme-color" content="#202124" />
      </head>
      <body
        style={{
          margin: 0,
          padding: 0,
          backgroundColor: "#202124",
          color: "#9aa0a6",
          fontFamily: "'Segoe UI', Tahoma, sans-serif",
          fontSize: "100%",
          wordWrap: "break-word",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-start",
          alignItems: "flex-start",
        }}
      >
        <div
          style={{
            boxSizing: "border-box",
            fontSize: "1em",
            lineHeight: "1.6em",
            margin: "14vh auto 0",
            maxWidth: "600px",
            width: "100%",
            padding: "0 24px",
          }}
        >
          {/* Chrome Error Icon */}
          <div
            style={{
              height: "72px",
              width: "72px",
              marginBottom: "40px",
              backgroundImage:
                "url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABIAQMAAABvIyEEAAAABlBMVEUAAABTU1OoaSf/AAAAAXRSTlMAQObYZgAAAENJREFUeF7tzbEJACEQRNGBLeAasBCza2lLEGx0CxFGG9hBMDDxRy/72O9FMnIFapGylsu1fgoBdkXfUHLrQgdfrlJN1BdYBjQQm3UAAAAASUVORK5CYII=')",
              backgroundRepeat: "no-repeat",
              backgroundSize: "100%",
              filter: "invert(1)",
            }}
          />

          <h1
            style={{
              color: "#e8eaed",
              fontSize: "1.6em",
              fontWeight: "normal",
              lineHeight: "1.25em",
              marginBottom: "16px",
              marginTop: 0,
            }}
          >
            This site can’t be reached
          </h1>

          <p style={{ margin: "0 0 16px 0", color: "#9aa0a6", fontSize: "1em" }}>
            Check if there is a typo in https://www.fasttrackrecovery.ae/.
          </p>

          <div style={{ marginTop: "18px" }}>
            <p style={{ margin: "0 0 8px 0", color: "#9aa0a6", fontSize: "1em" }}>
              If spelling is correct,{" "}
              <a
                href="#"
                style={{ color: "#8ab4f8", textDecoration: "none" }}
              >
                try running windows network Diagnostics
              </a>
              .
            </p>
          </div>

          <div
            style={{
              color: "#9aa0a6",
              fontSize: "0.8em",
              marginTop: "24px",
              textTransform: "uppercase",
            }}
          >
            DNS_PROBE_FINISHED_NXDOMAIN
          </div>

          <div style={{ marginTop: "48px" }}>
            <button
              style={{
                border: 0,
                borderRadius: "20px",
                boxSizing: "border-box",
                color: "#202124",
                backgroundColor: "#8ab4f8",
                cursor: "pointer",
                fontSize: "0.875em",
                fontWeight: 500,
                padding: "8px 24px",
                userSelect: "none",
              }}
            >
              Reload
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
