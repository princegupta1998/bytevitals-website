/**
 * Recommended tools shown on /tools, in blog guides and by the chat assistant.
 *
 * Add a tool: copy an entry and edit it. That's all.
 *
 * Affiliate tools:
 *  - Put your affiliate or referral link in `affiliateUrl`. Links go through /go/<id>, so the
 *    link lives in one place. Optionally set the environment variable named in `affiliateEnv`
 *    (e.g. HOSTINGER_AFFILIATE_URL in Vercel) to override it without editing code.
 *  - Affiliate links are marked rel="sponsored nofollow" (Google's rule) and the page shows a disclosure.
 *  - Never buy through your own affiliate link: that breaks most programs' terms.
 */
export type Tool = {
  id: string;
  name: string;
  category: ToolCategory;
  /** One line: what it is. */
  what: string;
  /** Why we recommend it, in plain words. */
  why: string;
  goodFor: string[];
  /** Honest caveat, shown on the card. */
  notFor?: string;
  /** Normal website address (used when no affiliate link is set). */
  url: string;
  /** Your affiliate/referral link. Presence makes this an affiliate tool. */
  affiliateUrl?: string;
  /** Optional environment variable that overrides affiliateUrl (change the link without a code edit). */
  affiliateEnv?: string;
  /** Optional referral/discount code to show on the card. */
  coupon?: string;
  /** What the visitor gets from using our link or code, e.g. "20% off your first purchase". */
  offer?: string;
  /** Simple Icons slug from lib/tech-logos.ts, if available. */
  logo?: string;
  /** Internal links (our own services) skip /go and open on the same site. */
  internal?: boolean;
  cta: string;
  /** Show first in its category. */
  pick?: boolean;
};

export type ToolCategory = "hosting" | "platforms" | "free" | "design";

export const toolCategories: { id: ToolCategory; title: string; sub: string }[] = [
  { id: "hosting", title: "Hosting, domains and email", sub: "Where your website lives. Pick one of these, or let us host it for you." },
  { id: "platforms", title: "Online store platforms", sub: "The two platforms we build most stores on." },
  { id: "free", title: "Free tools every website should use", sub: "No cost, big impact on speed, security and Google rankings." },
  { id: "design", title: "Design", sub: "What we use to design websites and brands." },
];

export const tools: Tool[] = [
  {
    id: "hostinger",
    name: "Hostinger",
    category: "hosting",
    what: "Web hosting, domains and business email in one account.",
    why: "Our pick for small business websites and WordPress sites. Plans are affordable, WordPress installs in one click, SSL is included and the hPanel dashboard is simple enough for non-technical owners.",
    goodFor: ["Business websites", "WordPress blogs", "Small WooCommerce stores"],
    notFor: "Big stores with heavy traffic. Those need cloud or VPS hosting. Also check the renewal price before you buy, as first-term prices are usually lower.",
    url: "https://www.hostinger.com/in",
    affiliateUrl: "https://www.hostinger.com/in?REFERRALCODE=1PRINCE017",
    affiliateEnv: "HOSTINGER_AFFILIATE_URL",
    coupon: "1PRINCE017",
    offer: "20% off your first purchase",
    cta: "Get 20% off Hostinger",
    pick: true,
  },
  {
    id: "bytevitals-hosting",
    name: "ByteVitals Website hosting",
    category: "hosting",
    what: "We host your website for you. ₹1,500 a year for one small website.",
    why: "For owners who don't want to buy a full hosting plan for a single small site, or deal with hosting at all. We set it up, move your site if needed and handle renewals.",
    goodFor: ["One small business website", "Owners who want it handled"],
    url: "/pricing#hosting",
    internal: true,
    cta: "See the hosting plan",
  },
  {
    id: "shopify",
    name: "Shopify",
    category: "platforms",
    what: "Hosted online store platform. Hosting, security and checkout included.",
    why: "The easiest way to run a store without managing a server. Great themes, reliable checkout and a huge app store.",
    goodFor: ["D2C brands", "Owners who want less tech", "Stores selling worldwide"],
    notFor: "Stores that need very custom product logic, or owners who want full control of the code.",
    url: "https://www.shopify.com",
    logo: "shopify",
    cta: "Visit Shopify",
    pick: true,
  },
  {
    id: "woocommerce",
    name: "WooCommerce",
    category: "platforms",
    what: "Free store plugin for WordPress. You choose the hosting.",
    why: "Full control over design, data and features, with no platform transaction fees. Ideal if you already run a WordPress site.",
    goodFor: ["Custom product options", "Content-heavy stores", "Tight budgets"],
    notFor: "Owners who don't want to think about hosting, updates and security (or get a care plan).",
    url: "https://woocommerce.com",
    logo: "woocommerce",
    cta: "Visit WooCommerce",
  },
  {
    id: "cloudflare",
    name: "Cloudflare",
    category: "free",
    what: "Free DNS, CDN and basic security in front of your website.",
    why: "Makes sites faster around the world and blocks a lot of bad traffic. The free plan is enough for most small businesses.",
    goodFor: ["Speed", "Security", "International visitors"],
    url: "https://www.cloudflare.com",
    logo: "cloudflare",
    cta: "Visit Cloudflare",
  },
  {
    id: "search-console",
    name: "Google Search Console",
    category: "free",
    what: "Shows how your site performs in Google Search.",
    why: "See which searches bring visitors, find pages Google can't index and submit your sitemap. Every website should have it.",
    goodFor: ["SEO", "Fixing indexing problems"],
    url: "https://search.google.com/search-console",
    logo: "googlesearchconsole",
    cta: "Open Search Console",
    pick: true,
  },
  {
    id: "google-analytics",
    name: "Google Analytics",
    category: "free",
    what: "Free website analytics from Google.",
    why: "See where visitors come from, what they read and which pages lead to sales or enquiries.",
    goodFor: ["Traffic reports", "Conversion tracking"],
    url: "https://marketingplatform.google.com/about/analytics/",
    logo: "googleanalytics",
    cta: "Open Google Analytics",
  },
  {
    id: "google-business-profile",
    name: "Google Business Profile",
    category: "free",
    what: "Your free listing on Google Search and Maps.",
    why: "The fastest way for a local business to show up on Google Maps, collect reviews and get calls.",
    goodFor: ["Local businesses", "Shops and clinics", "Service areas"],
    url: "https://www.google.com/business/",
    cta: "Create your profile",
  },
  {
    id: "figma",
    name: "Figma",
    category: "design",
    what: "Design tool for websites, apps and brand assets.",
    why: "We design every website in Figma, so you can review and comment on designs in your browser before we build.",
    goodFor: ["Website design", "Reviewing designs with your team"],
    url: "https://www.figma.com",
    logo: "figma",
    cta: "Visit Figma",
  },
];

export const toolById = (id: string) => tools.find((t) => t.id === id);
export const isAffiliate = (t: Tool) => !!(t.affiliateUrl || t.affiliateEnv);
/** Where a card's button points. Affiliate tools go through our /go redirect. */
export const toolHref = (t: Tool) => (t.internal ? t.url : isAffiliate(t) ? `/go/${t.id}` : t.url);
