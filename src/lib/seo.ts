import type { Metadata } from "next";
import { site } from "./site";
import type { Faq } from "./services";

export const ogImage = { url: "/og.jpg", width: 1200, height: 630, alt: "ByteVitals: Shopify, SEO and AI search agency" };

export function pageMeta({
  title,
  description,
  path,
  noindex = false,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  type?: "website" | "article";
}): Metadata {
  const url = `${site.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: site.name, type, locale: "en_US", images: [ogImage] },
    twitter: { card: "summary_large_image", title, description, images: [ogImage.url] },
    robots: noindex ? { index: false, follow: true } : undefined,
  };
}

export const orgSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${site.url}/#organization`,
  name: site.name,
  legalName: site.legalName,
  url: site.url,
  logo: `${site.url}/icon-512.png`,
  email: site.email,
  description: site.description,
  address: {
    "@type": "PostalAddress",
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    addressCountry: site.address.country,
  },
  areaServed: ["IN", "US", "GB", "AE"],
  sameAs: Object.values(site.social).filter(Boolean),
});

export const websiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  url: site.url,
  name: site.name,
  publisher: { "@id": `${site.url}/#organization` },
});

export const faqSchema = (faqs: Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const breadcrumbSchema = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${site.url}${it.path}` })),
});

export const serviceSchema = (s: { name: string; description: string; path: string }) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: s.name,
  description: s.description,
  url: `${site.url}${s.path}`,
  provider: { "@id": `${site.url}/#organization` },
  areaServed: ["IN", "US", "GB", "AE"],
});

export const articleSchema = (p: { title: string; description: string; path: string; date: string; updated?: string; author: string }) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: p.title,
  description: p.description,
  url: `${site.url}${p.path}`,
  mainEntityOfPage: `${site.url}${p.path}`,
  datePublished: p.date,
  dateModified: p.updated || p.date,
  author: { "@type": "Organization", name: p.author },
  publisher: { "@id": `${site.url}/#organization` },
  image: `${site.url}/og.jpg`,
});
