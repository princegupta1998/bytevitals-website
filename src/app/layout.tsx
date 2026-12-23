import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "@/lib/site";
import { ogImage } from "@/lib/seo";

/**
 * Root layout: only <html>, <body>, the font and site-wide metadata.
 * The website chrome (nav, footer, styles, motion) lives in app/(site)/layout.tsx,
 * so the CMS at /studio loads without any of it.
 */
const geist = localFont({
  src: [
    { path: "../fonts/geist-sans-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/geist-sans-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../fonts/geist-sans-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../fonts/geist-sans-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-geist",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "ByteVitals | Shopify, SEO & AI Search Agency", template: "%s | ByteVitals" },
  description: site.description,
  applicationName: site.name,
  icons: {
    icon: [
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48", type: "image/x-icon" },
      { url: "/icon.svg", sizes: "any", type: "image/svg+xml" },
    ],
    apple: { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
  },
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "technology",
  alternates: { canonical: site.url, types: { "application/rss+xml": [{ url: "/blog/rss.xml", title: "ByteVitals Blog" }] } },
  openGraph: { type: "website", siteName: site.name, url: site.url, locale: "en_US", images: [ogImage] },
  twitter: { card: "summary_large_image", images: [ogImage.url] },
  formatDetection: { telephone: false, email: false, address: false },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } : undefined,
  },
};

export const viewport: Viewport = {
  themeColor: "#05061A",
  colorScheme: "dark light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={geist.variable} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
