import type { Metadata } from "next";
import { Karla, Montserrat } from "next/font/google";
import "./globals.css";
import SiteChrome from "@/components/SiteChrome";
import { site } from "@/lib/site";
import { buildSiteGraphSchema } from "@/lib/schema";

const inter = Karla({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], variable: "--font-inter" });
const display = Montserrat({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-display" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Dentist in Ambala Cantt | Dr. Bindra Dental Care Centre",
    template: "%s | Dr. Bindra Dental Care Centre",
  },
  description: `Dental implants, clear aligners, CBCT 3D scans, pediatric dentistry & facial aesthetics in Ambala Cantt by Dr. Himanshu Bindra (BDS, MS Dental Implantology) and Dr. Sukhmani Bindra (BDS). Rated ${site.rating}★ from ${site.reviewCount} Google reviews. Serving patients since ${site.since}.`,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  openGraph: { type: "website", siteName: site.name, locale: "en_IN" },
  verification: {
    google: "U5pYaU--A7y5qc2AnCLbSvCH6txAG6YE7xo5FU5VOvY",
  },
};

const jsonLd = buildSiteGraphSchema();

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // suppressHydrationWarning: browser extensions (e.g. ColorZilla's `cz-shortcut-listen`, Grammarly)
    // inject attributes on <html>/<body> before React hydrates. This only silences attribute
    // mismatches on these two elements — children are still checked normally.
    <html lang="en" className={`${inter.variable} ${display.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased" suppressHydrationWarning>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
