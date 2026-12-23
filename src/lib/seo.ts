import type { Metadata } from "next";
import { site } from "./site";
import type { Faq } from "./services";
import type { BlogAuthor, BlogPost } from "./blog";

export const ogImage = { url: "/og.jpg", width: 1200, height: 630, alt: "ByteVitals: Shopify, SEO and AI search agency" };

/** Branded 1200x630 share image generated per page (see app/og/route.tsx). */
export function ogImageUrl({ title, kicker }: { title: string; kicker?: string }) {
  const q = new URLSearchParams({ title: title.slice(0, 110) });
  if (kicker) q.set("kicker", kicker.slice(0, 40));
  return `/og?${q.toString()}`;
}

type Img = { url: string; width?: number; height?: number; alt?: string };

export function pageMeta({
  title,
  description,
  path,
  noindex = false,
  type = "website",
  image,
  kicker,
}: {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  type?: "website" | "article";
  /** Share image. Defaults to a generated card with the page title. */
  image?: Img;
  /** Small label on the generated share card (e.g. "Service", "Guide"). */
  kicker?: string;
}): Metadata {
  const url = `${site.url}${path}`;
  const img: Img = image || { url: ogImageUrl({ title, kicker }), width: 1200, height: 630, alt: title };
  return {
    // Long titles skip the " | ByteVitals" suffix so Google doesn't cut them off.
    title: title.length > 50 ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: site.name, type, locale: "en_US", images: [img] },
    twitter: { card: "summary_large_image", title, description, images: [img.url] },
    robots: noindex ? { index: false, follow: true } : undefined,
  };
}

const ORG_ID = `${site.url}/#organization`;

export const orgSchema = () => ({
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  "@id": ORG_ID,
  name: site.name,
  legalName: site.legalName,
  url: site.url,
  logo: { "@type": "ImageObject", url: `${site.url}/icon-512.png`, width: 512, height: 512 },
  image: `${site.url}/og.jpg`,
  email: site.email,
  description: site.description,
  slogan: "Websites, stores and SEO that keep your business growing.",
  address: {
    "@type": "PostalAddress",
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    addressCountry: site.address.country,
  },
  areaServed: [
    { "@type": "Country", name: "India" },
    { "@type": "Country", name: "United States" },
    { "@type": "Country", name: "United Kingdom" },
    { "@type": "Country", name: "United Arab Emirates" },
  ],
  knowsAbout: [
    "Shopify development",
    "WooCommerce development",
    "WordPress development",
    "E-commerce store management",
    "Search engine optimization",
    "Answer engine optimization",
    "Generative engine optimization",
    "Content writing",
    "UI/UX design",
    "White-label web development",
  ],
  contactPoint: [{ "@type": "ContactPoint", contactType: "sales", email: site.email, availableLanguage: ["English", "Hindi"] }],
  sameAs: Object.values(site.social).filter(Boolean),
});

export const websiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  url: site.url,
  name: site.name,
  inLanguage: "en",
  publisher: { "@id": ORG_ID },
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

export const serviceSchema = (s: {
  name: string;
  description: string;
  path: string;
  serviceType?: string;
  price?: { usd?: string; inr?: string };
  /** Country name(s) this page targets; defaults to all markets. */
  areaServed?: string[];
}) => {
  const offers = [];
  const num = (v?: string) => (v ? v.replace(/[^0-9.]/g, "") : "");
  if (num(s.price?.usd)) offers.push({ "@type": "Offer", priceCurrency: "USD", priceSpecification: { "@type": "PriceSpecification", minPrice: num(s.price?.usd), priceCurrency: "USD" } });
  if (num(s.price?.inr)) offers.push({ "@type": "Offer", priceCurrency: "INR", priceSpecification: { "@type": "PriceSpecification", minPrice: num(s.price?.inr), priceCurrency: "INR" } });
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${site.url}${s.path}#service`,
    name: s.name,
    serviceType: s.serviceType || s.name,
    description: s.description,
    url: `${site.url}${s.path}`,
    provider: { "@id": ORG_ID },
    areaServed: (s.areaServed || ["India", "United States", "United Kingdom", "United Arab Emirates"]).map((name) => ({ "@type": "Country", name })),
    ...(offers.length ? { offers } : {}),
  };
};

const abs = (u: string) => (u.startsWith("http") ? u : `${site.url}${u}`);

export const articleSchema = (p: {
  title: string;
  description: string;
  path: string;
  date: string;
  updated?: string;
  author: BlogAuthor;
  image?: Img;
  section?: string;
}) => {
  const isTeam = p.author.name.startsWith(site.name);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title.slice(0, 110),
    description: p.description,
    url: `${site.url}${p.path}`,
    mainEntityOfPage: { "@type": "WebPage", "@id": `${site.url}${p.path}` },
    datePublished: p.date,
    dateModified: p.updated || p.date,
    inLanguage: "en",
    articleSection: p.section,
    author: isTeam
      ? { "@type": "Organization", "@id": ORG_ID, name: site.name, url: site.url }
      : {
          "@type": "Person",
          name: p.author.name,
          ...(p.author.role ? { jobTitle: p.author.role } : {}),
          ...(p.author.bio ? { description: p.author.bio } : {}),
          ...(p.author.linkedin ? { sameAs: [p.author.linkedin], url: p.author.linkedin } : {}),
          worksFor: { "@id": ORG_ID },
        },
    publisher: { "@id": ORG_ID },
    image: {
      "@type": "ImageObject",
      url: abs(p.image?.url || ogImage.url),
      width: p.image?.width ?? ogImage.width,
      height: p.image?.height ?? ogImage.height,
    },
  };
};

/** Blog listing: a Blog with its posts, for the blog and category pages. */
export const blogSchema = (posts: BlogPost[], path = "/blog", name = `${site.name} Blog`) => ({
  "@context": "https://schema.org",
  "@type": "Blog",
  "@id": `${site.url}${path}#blog`,
  name,
  url: `${site.url}${path}`,
  publisher: { "@id": ORG_ID },
  inLanguage: "en",
  blogPost: posts.slice(0, 20).map((p) => ({
    "@type": "BlogPosting",
    headline: p.title,
    url: `${site.url}/blog/${p.slug}`,
    datePublished: p.date,
    dateModified: p.updated || p.date,
  })),
});

/** For collection pages such as services and work. */
export const itemListSchema = (items: { name: string; path?: string; url?: string }[], name: string) => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  name,
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, url: it.url || `${site.url}${it.path}` })),
});

/** Portfolio: each live project as a CreativeWork with its screenshot. */
export const portfolioSchema = (items: { name: string; url: string; about: string; platform: string; image?: string; industry: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: `${site.name} portfolio`,
  numberOfItems: items.length,
  itemListElement: items.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "CreativeWork",
      name: `${p.name} website`,
      url: p.url,
      description: p.about,
      genre: p.industry,
      keywords: p.platform,
      creator: { "@id": ORG_ID },
      ...(p.image ? { image: abs(p.image) } : {}),
    },
  })),
});

/** Pricing page: monthly plans as an OfferCatalog in INR and USD. */
export const offerCatalogSchema = (plans: { name: string; for: string; usd: string; inr: string; per?: string }[]) => {
  const num = (v: string) => v.replace(/[^0-9.]/g, "");
  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: `${site.name} plans`,
    url: `${site.url}/pricing`,
    itemListElement: plans.flatMap((p) => [
      { cur: "INR", v: p.inr },
      { cur: "USD", v: p.usd },
    ].map(({ cur, v }) => ({ cur, v, yearly: p.per === "/year" })).map(({ cur, v, yearly }) => ({
      "@type": "Offer",
      name: yearly ? p.name : `${p.name} plan`,
      description: p.for,
      seller: { "@id": ORG_ID },
      priceSpecification: { "@type": "UnitPriceSpecification", price: num(v), priceCurrency: cur, unitText: yearly ? "YEAR" : "MONTH", referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: yearly ? "ANN" : "MON" } },
    }))),
  };
};
