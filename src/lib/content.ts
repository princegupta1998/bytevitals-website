import type { Faq } from "./services";

/* ------------------------------------------------------------------ */
/* Case studies                                                        */
/* ------------------------------------------------------------------ */
export type CaseStudy = {
  slug: string;
  /** Sample projects are labelled on the page, kept out of the sitemap and set to noindex. Set to false for real projects. */
  sample: boolean;
  client: string;
  title: string;
  summary: string;
  industry: string;
  country: string;
  services: string[];
  mock: "jewellery" | "blog" | "furniture";
  theme: "dark" | "pink" | "lilac";
  results: { value: string; label: string }[];
  challenge: string;
  approach: string[];
  outcome: string;
  quote?: { text: string; name: string; role: string };
};

export const cases: CaseStudy[] = [
  {
    slug: "silvera-shopify-store",
    sample: true,
    client: "Silvera",
    title: "A jewellery brand that outgrew its old store",
    summary: "New Shopify store, AI product photos and a monthly Store Manager plan.",
    industry: "Jewellery",
    country: "USA",
    services: ["Shopify development", "Design & branding", "Store management"],
    mock: "jewellery",
    theme: "dark",
    results: [
      { value: "+62%", label: "revenue in 6 months" },
      { value: "2.1s", label: "mobile load time" },
    ],
    challenge:
      "Silvera sold handmade silver jewellery on a slow, template store. Product photos were inconsistent, mobile pages took over 6 seconds to load and the team spent hours each week uploading new pieces.",
    approach: [
      "Designed a custom Shopify theme focused on product detail, reviews and gifting.",
      "Turned raw phone photos into a consistent catalogue with AI-enhanced editing.",
      "Rebuilt collections and filters so shoppers find rings, necklaces and gifts in two taps.",
      "Moved the team onto a Store Manager plan for weekly uploads and seasonal campaigns.",
    ],
    outcome:
      "The new store loads in about 2 seconds on mobile, product pages answer buyer questions up front, and new collections go live the same week they're ready.",
  },
  {
    slug: "greenhaven-content-seo",
    sample: true,
    client: "Greenhaven",
    title: "A home and garden blog, 120 articles later",
    summary: "Keyword plan, human-written articles and on-page SEO every month.",
    industry: "Publishing",
    country: "UK",
    services: ["Content writing", "SEO & AI search"],
    mock: "blog",
    theme: "pink",
    results: [
      { value: "3.4x", label: "organic traffic" },
      { value: "40+", label: "page-one keywords" },
    ],
    challenge:
      "Greenhaven published irregularly, with articles that didn't match what people searched for. Traffic had been flat for over a year.",
    approach: [
      "Built a keyword and question map around seasonal gardening topics.",
      "Published 20 human-written, edited articles a month from SEO briefs.",
      "Refreshed and merged older posts that competed with each other.",
      "Added FAQ sections and structured data to win snippets and AI Overview mentions.",
    ],
    outcome:
      "Organic traffic grew steadily month on month, and the blog now ranks on the first page for dozens of gardening questions.",
  },
  {
    slug: "oakline-woocommerce-configurator",
    sample: true,
    client: "Oakline",
    title: "A furniture store with a product configurator",
    summary: "Custom configurator, faster checkout and a monthly care plan.",
    industry: "Furniture",
    country: "India",
    services: ["WooCommerce development", "Website maintenance"],
    mock: "furniture",
    theme: "lilac",
    results: [
      { value: "+38%", label: "checkout completion" },
      { value: "0", label: "downtime since launch" },
    ],
    challenge:
      "Oakline's customers wanted to choose fabric, size and legs online, but the old store sent them to WhatsApp for every custom order, slowing sales.",
    approach: [
      "Built a WooCommerce product configurator with live price updates.",
      "Simplified checkout to a single page with Indian payment options.",
      "Optimized images and caching for fast loading on mobile networks.",
      "Set up a care plan with backups, monitoring and monthly updates.",
    ],
    outcome:
      "Customers now configure and buy custom sofas directly online, and the team spends far less time handling orders manually.",
  },
];
export const caseBySlug = (slug: string) => cases.find((c) => c.slug === slug);

/* ------------------------------------------------------------------ */
/* Pricing                                                             */
/* ------------------------------------------------------------------ */
export type Plan = { name: string; for: string; usd: string; gbp: string; inr: string; features: string[]; pick?: boolean; cta: string };
export const plans: Plan[] = [
  {
    name: "Care",
    for: "Keep any website fast and safe.",
    usd: "$49",
    gbp: "£39",
    inr: "₹2,999",
    features: ["Updates, backups and security", "Uptime and speed monitoring", "2 hours of small edits", "Monthly health report"],
    cta: "Choose Care",
  },
  {
    name: "Store Manager",
    for: "Your Shopify or WooCommerce store, run for you.",
    usd: "$129",
    gbp: "£99",
    inr: "₹8,999",
    features: ["Everything in Care", "Up to 50 product uploads a month", "Sale banners, coupons and offers", "AI product photo edits", "Named account manager"],
    pick: true,
    cta: "Choose Store Manager",
  },
  {
    name: "Growth",
    for: "More traffic and sales, every month.",
    usd: "$229",
    gbp: "£179",
    inr: "₹14,999",
    features: ["Care or Store Manager included", "SEO and AI search optimization", "4 human-written blogs a month", "Rankings and AI visibility report"],
    cta: "Choose Growth",
  },
];

/**
 * Yearly hosting for small websites (one site per plan).
 * Edit the feature list to match exactly what you provide.
 */
export const hostingPlan = {
  name: "Website hosting",
  for: "For small business websites that don't need a full hosting plan of their own.",
  usd: "$25",
  gbp: "£20",
  inr: "₹1,500",
  per: "/year",
  features: [
    "Hosting for one website",
    "Free SSL certificate (https)",
    "Set up, or moved from your old host, by us",
    "Renewal reminders and support on WhatsApp or email",
  ],
  note: "Want backups, updates and monitoring too? Add a Care plan. Need a bigger site or your own account? See our recommended hosting.",
  cta: "Host my website",
};

export const models = [
  { tag: "One-time", once: true, title: "Project", text: "A website, store, logo or audit at a fixed price." },
  { tag: "Monthly", once: false, title: "Managed services", text: "Store management, care, SEO and content." },
  { tag: "Monthly", once: false, title: "Dedicated team", text: "A developer, SEO specialist or writer for 80 or 160 hours." },
  { tag: "Monthly", once: false, title: "White label", text: "We deliver under your agency's brand." },
];

/* ------------------------------------------------------------------ */
/* FAQs                                                                */
/* ------------------------------------------------------------------ */
export const homeFaqs: Faq[] = [
  { q: "How long does a website or store take?", a: "Most business websites take 2 to 4 weeks. A Shopify or WooCommerce store usually takes 3 to 6 weeks, depending on products and custom features." },
  { q: "What happens after my site launches?", a: "You get 1 free month of our Care plan. After that, continue on a monthly plan for updates, store management or SEO, or take full control yourself. We train your team either way." },
  { q: "What is AI search optimization?", a: "It helps ChatGPT, Gemini, Perplexity and Google's AI Overviews understand and mention your brand, through answer-first content, structured data and mentions on trusted websites." },
  { q: "Do you work with agencies as a white-label partner?", a: "Yes. We sign an NDA, deliver under your brand, never contact your clients, and work around your time zone with daily written updates." },
  { q: "How do payments work for international clients?", a: "We invoice in USD, GBP or AED and accept bank transfer, Wise and card payments. Indian clients are invoiced in INR with GST." },
  { q: "Can I cancel a monthly plan?", a: "Yes. After a short minimum term (3 months, or 6 for SEO), you can cancel any time with 30 days' notice." },
];

export const pricingFaqs: Faq[] = [
  { q: "Are these prices fixed?", a: "Monthly plan prices are starting points. Project prices depend on scope, so you get a fixed quote after a short discovery call. There are no hidden fees." },
  { q: "Which currency will I be billed in?", a: "Clients in India are billed in INR with GST. International clients are billed in USD, GBP or AED." },
  { q: "Is there a minimum contract?", a: "Care and Store Manager plans have a 3-month minimum. SEO plans have a 6-month minimum because results take time. After that, everything is month to month." },
  { q: "Do you offer annual billing?", a: "Yes. Pay annually and get 2 months free on any monthly plan." },
  { q: "What payment methods do you accept?", a: "Bank transfer, UPI (India), Wise and major credit cards." },
  { q: "Do you host websites?", a: "Yes. Our Website hosting plan is ₹1,500 a year ($25 for international clients) for one small website, set up by us. If you'd rather own your hosting account, we recommend a provider and set it up for you." },
];

export const agencyFaqs: Faq[] = [
  { q: "Will you ever contact our clients?", a: "Never. We sign an NDA before any work and communicate only with your team." },
  { q: "Can reports and deliverables carry our branding?", a: "Yes. SEO reports, documents and handover materials are delivered with your logo and in your format." },
  { q: "How do you handle time zones?", a: "Our working day (10:00 to 19:00 IST) overlaps 4 to 5 hours with UK working hours. For US partners, we schedule calls in your morning (our evening) and send a written update before your day starts, so work moves forward while you sleep. Updates come on Slack, Teams or email." },
  { q: "How do we start?", a: "Start with a small paid trial task. If you're happy with quality and communication, we agree a monthly hour bank or per-project pricing." },
  { q: "What's your pricing model for agencies?", a: "Per-project pricing for builds, or monthly hour banks for ongoing work. Dedicated resources are billed monthly for 80 or 160 hours." },
];

/* ------------------------------------------------------------------ */
/* Locations                                                           */
/* ------------------------------------------------------------------ */
export type Location = {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  points: { title: string; text: string }[];
  currency: "usd" | "inr";
  hours: string;
  billing: string;
};
export const locations: Location[] = [
  {
    slug: "india",
    name: "India",
    metaTitle: "Shopify, Website & SEO Company in India",
    metaDescription:
      "Shopify and WooCommerce development, website design, SEO and store management for businesses across India. GST invoices, INR pricing and WhatsApp support.",
    h1: "Web development and SEO for growing Indian businesses",
    intro:
      "From D2C brands to local service businesses, we help Indian companies sell online and get found on Google. You get one team for your website, store, SEO and content, with clear pricing in INR.",
    points: [
      { title: "Built for Indian shoppers", text: "Fast pages on mobile networks, UPI and COD-ready checkouts, and shipping set up for Indian pin codes." },
      { title: "GST invoices and INR pricing", text: "Transparent monthly plans and project quotes in rupees, with proper GST invoices." },
      { title: "WhatsApp support", text: "Message your account manager directly and get replies within 4 working hours." },
    ],
    currency: "inr",
    hours: "Monday to Saturday, 10:00 to 19:00 IST",
    billing: "INR with GST. Bank transfer, UPI and cards.",
  },
  {
    slug: "usa",
    name: "USA",
    metaTitle: "Shopify Development & SEO Agency for US Brands",
    metaDescription:
      "Offshore Shopify development, SEO, AI search and white-label services for US brands and agencies. Calls in your morning, progress overnight.",
    h1: "Shopify, SEO and white-label delivery for US brands and agencies",
    intro:
      "US brands and agencies work with us for Shopify builds, store management, SEO and content at a fraction of local agency cost, without the usual offshore headaches.",
    points: [
      { title: "Work moves while you sleep", text: "Brief us at the end of your day and wake up to progress. Calls are scheduled in your morning, our evening." },
      { title: "White-label ready", text: "We deliver under your agency's brand, sign an NDA first, and never contact your clients." },
      { title: "Clear USD pricing", text: "Fixed project quotes or monthly retainers in USD, paid by card, Wise or bank transfer." },
    ],
    currency: "usd",
    hours: "Calls in your morning (ET/PT), Monday to Friday",
    billing: "USD. Card, Wise and bank transfer.",
  },
  {
    slug: "uk",
    name: "UK",
    metaTitle: "Web Development & SEO Partner for UK Businesses",
    metaDescription:
      "Shopify, WordPress and WooCommerce development, SEO and content for UK businesses and agencies. Same-day replies with daily UK working-hour overlap.",
    h1: "A reliable web and SEO partner for UK businesses and agencies",
    intro:
      "UK businesses and agencies use ByteVitals as an extension of their team: building stores and websites, running SEO and producing content, with most of the UK working day covered.",
    points: [
      { title: "Daily UK overlap", text: "India is 4.5 to 5.5 hours ahead, so your mornings overlap with our working day, with same-day replies." },
      { title: "UK English content", text: "Writers who use UK spelling and understand UK search intent." },
      { title: "Billing in GBP", text: "Invoices in GBP, paid by card, Wise or bank transfer." },
    ],
    currency: "usd",
    hours: "Overlap with UK working hours, Monday to Friday",
    billing: "GBP or USD. Card, Wise and bank transfer.",
  },
  {
    slug: "uae",
    name: "UAE",
    metaTitle: "Shopify, Website & SEO Agency for UAE Businesses",
    metaDescription:
      "Website development, Shopify stores, SEO and store management for businesses in Dubai, Abu Dhabi and across the UAE, with near-identical working hours.",
    h1: "Websites, stores and SEO for businesses in the UAE",
    intro:
      "With only 1.5 hours of time difference, we work almost exactly the same hours as UAE teams. Brands in Dubai, Abu Dhabi and Sharjah use us for e-commerce, websites and SEO.",
    points: [
      { title: "Same working day", text: "Just 1.5 hours apart, so calls and quick changes happen in real time." },
      { title: "E-commerce ready", text: "Stores set up for UAE shipping, VAT and local payment gateways." },
      { title: "Billing in AED", text: "Invoices in AED or USD, paid by card, Wise or bank transfer." },
    ],
    currency: "usd",
    hours: "Same working day as the UAE, Sunday to Friday by arrangement",
    billing: "AED or USD. Card, Wise and bank transfer.",
  },
];
export const locationBySlug = (slug: string) => locations.find((l) => l.slug === slug);

/* ------------------------------------------------------------------ */
/* Company                                                             */
/* ------------------------------------------------------------------ */
export const departments = [
  { icon: "code", title: "Engineering", text: "Websites, Shopify and WooCommerce builds, custom development and our own SaaS products.", lead: "Led by the founder" },
  { icon: "cart", title: "E-commerce operations", text: "Store management, product listings, offers and website care, every month.", lead: "Operations team" },
  { icon: "search", title: "SEO & AI search", text: "Technical SEO, keyword strategy, AEO, GEO and AI visibility reports.", lead: "SEO lead" },
  { icon: "pen", title: "Content", text: "Human-written blogs, product copy and landing pages, edited before delivery.", lead: "Content lead" },
  { icon: "brush", title: "Creative", text: "Logos, brand identity, UI/UX design and AI-enhanced product photography.", lead: "Design team" },
  { icon: "ai", title: "AI & automation", text: "AI tools, workflow automation and integrations that save hours every week.", lead: "Engineering" },
] as const;

export const processSteps = [
  { title: "Discover", text: "A free call and audit. We learn your goals and find what's holding you back.", out: "You get: audit video and plan" },
  { title: "Build", text: "Design and development with a preview link to review at every stage.", out: "You get: staging site to review" },
  { title: "Launch", text: "Speed, SEO and tracking checked before go-live. No surprises.", out: "You get: launch checklist and training" },
  { title: "Manage", text: "Updates, products and fixes handled every month by your team.", out: "You get: named account manager" },
  { title: "Grow", text: "SEO, AI search and content that bring more buyers month after month.", out: "You get: monthly growth report" },
];

export const platforms = ["Shopify", "WooCommerce", "WordPress", "Elementor", "Next.js", "React", "Google Search Console", "Google Analytics", "Klaviyo", "Figma"];
