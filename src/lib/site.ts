import { industries, portfolio, workCountries } from "./portfolio";

/**
 * Central site configuration.
 * Everything here is safe to edit. Values marked "CHANGE BEFORE LAUNCH"
 * are placeholders that must be replaced with real details.
 */

const rawUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.bytevitals.com";

export const site = {
  name: "ByteVitals",
  legalName: "ByteVitals", // CHANGE BEFORE LAUNCH: registered company name, e.g. "ByteVitals Private Limited"
  url: rawUrl.replace(/\/$/, ""),
  tagline: "Websites, stores and SEO that keep your business growing.",
  description:
    "ByteVitals is a web development and SEO agency. We build Shopify and WordPress websites, manage online stores every month, and grow traffic with SEO, AI search optimization and human-written content.",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@bytevitals.com",
  /** WhatsApp number in international format without + or spaces, e.g. 919876543210. Leave empty to hide WhatsApp buttons. */
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || "919315017018",
  /** Booking link (Calendly, Cal.com, Google Calendar). Leave empty to send people to the contact page. */
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || "",
  address: {
    locality: "Hardoi", // CHANGE BEFORE LAUNCH: city of the registered office
    region: "Uttar Pradesh",
    country: "IN",
  },
  social: {
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "",
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",
    x: process.env.NEXT_PUBLIC_X_URL || "",
  },
  replyTime: "4 working hours",
  auditTime: "48 hours",
  markets: ["India", "USA", "UK", "UAE"],
  /** Homepage stats. The first two come from the real portfolio; keep every number verifiable. */
  stats: [
    { value: portfolio.length, suffix: "+", label: "Live websites and stores" },
    { value: industries.length, suffix: "", label: "Industries served" },
    { value: workCountries.length, suffix: "", label: `Countries: ${workCountries.join(", ")}` },
    { value: 48, suffix: " hrs", label: "To deliver your free audit" },
  ],
} as const;

// Shared by the landing script, both lead clients and the email endpoint.
export const leadChannels = ["instagram", "google-business", "adsthumb-uae-1"];

export function leadChannel(value: string | null) {
  const ref = value?.trim().toLowerCase();
  return ref && leadChannels.includes(ref) ? ref : "";
}

export function leadSource() {
  const current = new URLSearchParams(location.search).get("ref");
  if (current) return leadChannel(current);
  try {
    return leadChannel(sessionStorage.getItem("bv_ref"));
  } catch {
    return "";
  }
}

export function whatsappLink(text = "Hi ByteVitals, I'd like to talk about a project.") {
  if (!site.whatsapp) return "";
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function bookingLink() {
  return site.bookingUrl || "/contact";
}

export const nav = {
  services: [
    { href: "/services/shopify-development", label: "Shopify development", desc: "Stores built to sell, on Shopify", icon: "cart" },
    { href: "/services/woocommerce-development", label: "WooCommerce development", desc: "Flexible stores on WordPress", icon: "cart" },
    { href: "/services/store-management", label: "Store management", desc: "Your store, run every month", icon: "gear" },
    { href: "/services/web-development", label: "Web development", desc: "Business sites and custom builds", icon: "code" },
    { href: "/services/seo-ai-search", label: "SEO & AI search", desc: "Rank on Google and in AI answers", icon: "search" },
    { href: "/services/content-writing", label: "Content writing", desc: "Human-written blogs and copy", icon: "pen" },
    { href: "/services/design-branding", label: "Design & branding", desc: "Logos, UI/UX and product photos", icon: "brush" },
    { href: "/services/ai-automation", label: "AI & automation", desc: "Custom tools and workflows", icon: "ai" },
    { href: "/services/website-maintenance", label: "Website maintenance", desc: "Care plans that keep sites safe", icon: "shield" },
  ],
  main: [
    { href: "/white-label", label: "For agencies" },
    { href: "/work", label: "Work" },
    { href: "/pricing", label: "Pricing" },
    { href: "/about", label: "Company" },
    { href: "/blog", label: "Blog" },
  ],
} as const;
