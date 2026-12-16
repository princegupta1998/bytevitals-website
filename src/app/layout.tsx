import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";
import JsonLd from "@/components/JsonLd";
import { site } from "@/lib/site";
import { ogImage, orgSchema, websiteSchema } from "@/lib/seo";
import "./globals.css";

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
  alternates: { canonical: site.url },
  openGraph: { type: "website", siteName: site.name, url: site.url, locale: "en_US", images: [ogImage] },
  twitter: { card: "summary_large_image", images: [ogImage.url] },
  formatDetection: { telephone: false },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } : undefined,
  },
};

export const viewport: Viewport = {
  themeColor: "#05061A",
  colorScheme: "dark light",
};

// Runs before paint: marks JS as available, skips the intro if already seen,
// and reveals content if the app bundle fails to load for any reason.
const boot = `(function(){var d=document.documentElement;d.classList.add('js');try{if(sessionStorage.getItem('bvIntro')==='1')d.classList.add('intro-seen')}catch(e){}if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('no-intro');setTimeout(function(){if(!window.__bvReady){d.classList.remove('js');d.classList.add('no-intro')}},5000)})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={geist.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <noscript><style>{`.intro{display:none}[data-hero-el]{visibility:visible!important}`}</style></noscript>
        <JsonLd data={[orgSchema(), websiteSchema()]} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <Motion />
        {/* Vercel Analytics only works on Vercel hosting; skipped elsewhere. */}
        {process.env.VERCEL && <Analytics />}
        {process.env.VERCEL && <SpeedInsights />}
      </body>
    </html>
  );
}
