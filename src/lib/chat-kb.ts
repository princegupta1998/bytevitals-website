/**
 * Free website assistant: no AI API, no running cost.
 *
 * It answers only from the site's own content (services, prices, plans, FAQs, tools),
 * so answers stay correct whenever you edit those files. When it isn't sure, it says so
 * and offers a real person instead of guessing.
 *
 * Teach it something new: add an entry to EXTRA below (keywords + answer).
 */
import { services, type Faq } from "./services";
import { agencyFaqs, homeFaqs, hostingPlan, plans, pricingFaqs } from "./content";
import { site } from "./site";
import { portfolio } from "./portfolio";
import { toolById } from "./tools";

export type ChatLink = { label: string; href: string; sponsored?: boolean };
export type Reply = { text: string; links?: ChatLink[]; chips?: string[]; handoff?: boolean; service?: string };
type Cur = "usd" | "gbp" | "inr";

/* ---------------- text helpers ---------------- */

const STOP = new Set("a an the is are am i you we to of for in on at and or do does did can could would should will my me your our it this that with be have has how what who when why about any some there please get got gets happen happens if so just also very really hai hain ka ki ke ko se me mein kya ho".split(" "));

/** Common spellings, Hinglish and synonyms, mapped to one word. */
const SYN: Record<string, string> = {
  cost: "price", costs: "price", pricing: "price", prices: "price", rate: "price", rates: "price", charge: "price", charges: "price", fee: "price", fees: "price",
  kitna: "price", kharcha: "price", lagega: "price", lagegi: "price", paisa: "price", paise: "price", budget: "price", quote: "price", quotation: "price", cheap: "price", expensive: "price", rupees: "price", rs: "price", inr: "price", usd: "price", dollar: "price",
  website: "site", websites: "site", webpage: "site", wordpress: "wp", wp: "wp",
  store: "shop", stores: "shop", ecommerce: "shop", "e-commerce": "shop", eshop: "shop", shopping: "shop",
  woo: "woocommerce", woocomerce: "woocommerce", shopfy: "shopify", shopiify: "shopify",
  host: "hosting", hosted: "hosting", server: "hosting", servers: "hosting", hostinger: "hosting", domain: "hosting", domains: "hosting",
  long: "time", days: "time", day: "time", weeks: "time", week: "time", timeline: "time", deadline: "time", din: "time", jaldi: "time", fast: "time", quickly: "time", deliver: "time", delivery: "time",
  human: "person", someone: "person", agent: "person", talk: "person", call: "person", phone: "person", whatsapp: "person", contact: "person", baat: "person", representative: "person",
  hello: "hi", hey: "hi", namaste: "hi", hii: "hi", hlo: "hi", helo: "hi", yo: "hi",
  thank: "thanks", thx: "thanks", ty: "thanks", shukriya: "thanks", dhanyavad: "thanks",
  portfolio: "work", projects: "work", project: "work", examples: "work", samples: "work", clients: "work", previous: "work",
  blogs: "content", blog: "content", article: "content", articles: "content", writing: "content", writer: "content", copywriting: "content",
  logo: "design", branding: "design", brand: "design", ui: "design", ux: "design", figma: "design",
  chatgpt: "aisearch", gemini: "aisearch", perplexity: "aisearch", geo: "aisearch", aeo: "aisearch", llm: "aisearch", llms: "aisearch",
  automation: "automate", automations: "automate", zapier: "automate", n8n: "automate",
  maintain: "maintenance", maintaining: "maintenance", update: "maintenance", updates: "maintenance", backup: "maintenance", backups: "maintenance", hacked: "maintenance", security: "maintenance",
  manage: "manager", management: "manager", managing: "manager", listing: "manager", listings: "manager", upload: "manager", uploads: "manager",
  pay: "payment", paying: "payment", payments: "payment", invoice: "payment", gst: "payment", upi: "payment", card: "payment", wise: "payment", paypal: "payment",
  cancel: "contract", cancellation: "contract", minimum: "contract", lock: "contract", commitment: "contract",
  whitelabel: "whitelabel", "white-label": "whitelabel", agency: "whitelabel", agencies: "whitelabel", partner: "whitelabel", partnership: "whitelabel", outsource: "whitelabel", resell: "whitelabel",
  job: "career", jobs: "career", hiring: "career", internship: "career", vacancy: "career", careers: "career",
  located: "where", location: "where", office: "where", based: "where", country: "where", timezone: "where", hours: "where",
  audit: "audit", review: "audit", analysis: "audit", check: "audit",
  tools: "tool", recommend: "tool", recommended: "tool", recommendation: "tool",
  plans: "plan", package: "plan", packages: "plan", monthly: "plan", subscription: "plan", retainer: "plan",
};

const stem = (w: string) => (w.length > 4 && w.endsWith("s") && !w.endsWith("ss") ? w.slice(0, -1) : w);

export function tokens(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/₹|\$|£/g, " price ")
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => SYN[w] || SYN[stem(w)] || stem(w))
    .filter((w) => !STOP.has(w));
}

/** Allows one typo in longer words (e.g. "maintanance"). */
function near(a: string, b: string) {
  if (a === b) return true;
  if (a.length < 5 || b.length < 5 || Math.abs(a.length - b.length) > 1) return false;
  let i = 0, j = 0, edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { i++; j++; continue; }
    if (++edits > 1) return false;
    if (a.length > b.length) i++;
    else if (b.length > a.length) j++;
    else { i++; j++; }
  }
  return edits + (a.length - i) + (b.length - j) <= 1;
}

/* ---------------- prices ---------------- */

function money(p: { usd: string; inr: string }, cur: Cur) {
  return cur === "inr" ? `${p.inr} (about ${p.usd} for international clients)` : `${p.usd} (${p.inr} for clients in India)`;
}
function planPrice(p: { usd: string; gbp: string; inr: string }, cur: Cur) {
  return cur === "inr" ? p.inr : cur === "gbp" ? p.gbp : p.usd;
}

/* ---------------- intents ---------------- */

type Intent = { id: string; keys: string[]; /** words that must appear (any one) */ need?: string[]; weight?: number; answer: (cur: Cur) => Reply };

const PERSON_CHIPS = ["Talk to a person"];
const contactLinks = (): ChatLink[] => [{ label: "Contact form", href: "/contact" }, { label: "Book a free audit", href: "/free-audit" }];

const serviceKeys: Record<string, string[]> = {
  "shopify-development": ["shopify"],
  "woocommerce-development": ["woocommerce"],
  "store-management": ["manager", "shop manager", "run", "product"],
  "web-development": ["site", "wp", "nextj", "next", "react", "landing", "redesign", "banana", "bana"],
  "seo-ai-search": ["seo", "rank", "ranking", "google", "aisearch", "ai search", "search", "traffic", "keyword"],
  "content-writing": ["content", "copy"],
  "design-branding": ["design", "photo", "photography", "shoot"],
  "ai-automation": ["ai", "automate", "saas", "chatbot", "workflow"],
  "website-maintenance": ["maintenance", "care", "fix", "slow", "speed", "down"],
};

const serviceIntents: Intent[] = services.map((s) => ({
  id: `svc:${s.slug}`,
  keys: serviceKeys[s.slug] || [s.slug.split("-")[0]],
  weight: 1.6,
  answer: (cur) => ({
    text: `${s.name}: ${s.card} Prices start at ${money(s.price, cur)}. ${s.price.note}`.trim(),
    links: [{ label: `${s.name} details`, href: `/services/${s.slug}` }, { label: "Get a fixed quote", href: `/contact?service=${encodeURIComponent(s.name)}` }],
    chips: ["What's included?", "How long does it take?", ...PERSON_CHIPS],
    service: s.name,
  }),
}));

const intents: Intent[] = [
  {
    id: "hi", keys: ["hi", "good morning", "good evening", "morning"], weight: 0.9,
    answer: () => ({ text: `Hi! I can answer questions about our services, prices, timelines and hosting. What are you working on?`, chips: ["Prices", "Shopify store", "Business website", "Website hosting"] }),
  },
  {
    id: "thanks", keys: ["thanks", "great", "ok", "okay", "cool", "nice", "perfect"], weight: 0.6,
    answer: () => ({ text: "You're welcome! Anything else I can help with?", chips: ["Prices", ...PERSON_CHIPS] }),
  },
  {
    id: "services", keys: ["service", "offer", "provide", "help", "kaam", "list"], weight: 1,
    answer: () => ({
      text: `We build Shopify and WooCommerce stores, business websites and custom apps, run stores every month, and grow traffic with SEO, AI search optimization and human-written content. We also do design and branding, AI automation and website care plans.`,
      links: [{ label: "All services", href: "/services" }, { label: "Pricing", href: "/pricing" }],
      chips: ["Shopify store", "Business website", "SEO", "Prices"],
    }),
  },
  {
    id: "price", keys: ["price", "much"], weight: 1.2,
    answer: (cur) => ({
      text: [
        "Starting prices:",
        ...services.map((s) => `• ${s.name}: ${cur === "inr" ? s.price.inr : s.price.usd}`),
        `• Website hosting: ${planPrice(hostingPlan, cur)} a year`,
        "Every project gets a fixed quote after a short call. No hidden fees.",
      ].join("\n"),
      links: [{ label: "Full pricing", href: "/pricing" }, { label: "Get a fixed quote", href: "/contact" }],
      chips: ["Monthly plans", "Website hosting", ...PERSON_CHIPS],
    }),
  },
  {
    id: "plans", keys: ["plan", "care", "growth", "monthly", "recurring"], weight: 1.3,
    answer: (cur) => ({
      text: [
        "Our monthly plans:",
        ...plans.map((p) => `• ${p.name} (${planPrice(p, cur)}/month): ${p.for}`),
        "Pay annually and get 2 months free. Care and Store Manager have a 3-month minimum.",
      ].join("\n"),
      links: [{ label: "Compare plans", href: "/pricing" }],
      chips: ["Website hosting", ...PERSON_CHIPS],
      service: "Website maintenance",
    }),
  },
  {
    id: "hosting", keys: ["hosting", "ssl", "cpanel", "hpanel"], weight: 2.3,
    answer: (cur) => {
      const h = toolById("hostinger");
      return {
        text: `Yes, we can host your website. Our Website hosting plan is ${planPrice(hostingPlan, cur)} a year for one small website: ${hostingPlan.features.join(", ").toLowerCase()}.\n\nPrefer your own hosting account? We recommend Hostinger for small business and WordPress sites, and we can set it up for you. Buy through our link (or use code 1PRINCE017) and you get 20% off your first purchase. It's a referral link, so we may earn a reward at no extra cost to you.\n\nShopify stores don't need hosting, it's included.`,
        links: [{ label: "Hosting plan", href: "/pricing#hosting" }, ...(h ? [{ label: "Hostinger: 20% off", href: `/go/${h.id}`, sponsored: true }] : []), { label: "Hosting guide", href: "/blog/web-hosting-small-business-india" }],
        chips: ["Host my website", ...PERSON_CHIPS],
        service: "Website hosting",
      };
    },
  },
  {
    id: "time", keys: ["time", "take", "soon", "start"], weight: 1.1,
    answer: () => ({
      text: `${homeFaqs[0].a} You get a preview link to review at every stage.`,
      links: [{ label: "Our process", href: "/about" }],
      chips: ["Prices", ...PERSON_CHIPS],
    }),
  },
  {
    id: "included", keys: ["included", "include", "includes", "get", "deliverable", "scope"], need: ["included", "include", "includes", "deliverable", "scope"], weight: 1,
    answer: () => ({
      text: "Every website or store includes design, development, mobile and speed optimization, basic SEO setup, tracking, training for your team and 1 free month of our Care plan. Each service page lists exactly what's included.",
      links: [{ label: "All services", href: "/services" }],
      chips: ["Prices", ...PERSON_CHIPS],
    }),
  },
  {
    id: "person", keys: ["person", "email", "mail", "reach", "connect", "message", "speak"], weight: 1.5,
    answer: () => ({
      text: `Happy to connect you with the team. We reply within ${site.replyTime}. Leave your details here, or use one of these:`,
      links: contactLinks(),
      handoff: true,
    }),
  },
  {
    id: "work", keys: ["work", "done", "case", "show"], weight: 1.2,
    answer: () => ({
      text: `We've built ${portfolio.length}+ live websites and stores across many industries, including Shopify and WooCommerce stores, business sites and custom builds. You can open each one live.`,
      links: [{ label: "See our work", href: "/work" }],
      chips: ["Shopify store", "Prices"],
    }),
  },
  {
    id: "audit", keys: ["audit", "free"], weight: 1.2,
    answer: () => ({
      text: `Yes, the audit is free. Send us your website and within ${site.auditTime} you get a short video and a written list of what's slowing your site, hurting SEO or losing sales. No obligation.`,
      links: [{ label: "Get a free audit", href: "/free-audit" }],
    }),
  },
  {
    id: "where", keys: ["where", "india", "usa", "uk", "uae", "dubai", "international", "abroad"], weight: 1,
    answer: () => ({
      text: `We're based in India (${site.address.locality}, ${site.address.region}) and work with clients in ${site.markets.join(", ")}. Our day is 10:00 to 19:00 IST, which overlaps with UK mornings. For US clients we schedule calls in your morning and send written updates before your day starts.`,
      links: [{ label: "About us", href: "/about" }, { label: "For agencies", href: "/white-label" }],
    }),
  },
  {
    id: "whitelabel", keys: ["whitelabel", "white label", "nda", "brand"], need: ["whitelabel", "white label", "nda"], weight: 1.6,
    answer: () => ({
      text: `Yes, we work as a white-label partner for agencies: we sign an NDA before any work, deliver under your brand and never contact your clients. ${agencyFaqs[3].a}`,
      links: [{ label: "White-label services", href: "/white-label" }],
      chips: ["Agency pricing", ...PERSON_CHIPS],
      service: "White-label partnership",
    }),
  },
  {
    id: "payment", keys: ["payment", "currency", "bill", "billing"], weight: 1.3,
    answer: () => ({ text: `${homeFaqs[4].a} ${pricingFaqs[4].a}`, links: [{ label: "Pricing", href: "/pricing" }] }),
  },
  {
    id: "contract", keys: ["contract", "cancel"], weight: 1.4,
    answer: () => ({ text: homeFaqs[5].a, links: [{ label: "Pricing", href: "/pricing" }] }),
  },
  {
    id: "career", keys: ["career", "apply", "intern", "resume", "cv"], weight: 1.6,
    answer: () => ({ text: "We're always happy to hear from good developers, SEO specialists, writers and designers.", links: [{ label: "Careers", href: "/careers" }] }),
  },
  {
    id: "shop", keys: ["shop", "sell", "online"], weight: 1.2,
    answer: (cur) => ({
      text: `We build online stores on Shopify (from ${money(services.find((s) => s.slug === "shopify-development")!.price, cur)}) and WooCommerce (from ${money(services.find((s) => s.slug === "woocommerce-development")!.price, cur)}), and can run your store every month after launch. Not sure which platform? Shopify is simpler to run; WooCommerce gives more control.`,
      links: [{ label: "Shopify vs WooCommerce", href: "/blog/shopify-vs-woocommerce" }, { label: "Store management", href: "/services/store-management" }],
      chips: ["Shopify store", "WooCommerce store", ...PERSON_CHIPS],
    }),
  },
  {
    id: "compare", keys: ["vs", "versus", "better", "difference", "compare", "which", "shopify", "woocommerce"], need: ["vs", "versus", "better", "difference", "compare", "which", " or "], weight: 1.2,
    answer: () => ({
      text: "Shopify is the easiest way to run a store, with hosting and security handled for you. WooCommerce gives you more control and no platform fees, but needs hosting and maintenance. We compared them in detail here:",
      links: [{ label: "Shopify vs WooCommerce", href: "/blog/shopify-vs-woocommerce" }],
      chips: ["Shopify store", "WooCommerce store", ...PERSON_CHIPS],
    }),
  },
  {
    id: "humanwritten", keys: ["ai written", "chatgpt written", "human", "original", "plagiarism"], need: ["human", "original", "plagiarism", "written"], weight: 1,
    answer: () => ({ text: "Our content is written by people, researched and edited before delivery, and planned with our SEO team. We don't hand you raw AI text.", links: [{ label: "Content writing", href: "/services/content-writing" }], service: "Content writing" }),
  },
  {
    id: "tool", keys: ["tool", "best", "suggest"], need: ["tool", "suggest"], weight: 1,
    answer: () => ({ text: "These are the hosting, store platforms and free tools we use and recommend, with honest notes on who each one suits.", links: [{ label: "Recommended tools", href: "/tools" }] }),
  },
  {
    id: "about-bot", keys: ["bot", "robot", "real", "real person", "chatbot"], need: ["bot", "robot", "real person", "chatbot"], weight: 1.2,
    answer: () => ({ text: "I'm a simple website assistant. I answer from the information on this website. For anything specific to your project, a real person from our team will reply.", chips: PERSON_CHIPS }),
  },
];

/* Teach the assistant something new here. */
const EXTRA: Intent[] = [
  {
    id: "shopify-hosting", keys: ["shopify", "hosting"], need: ["hosting", "host", "server", "domain"], weight: 1.6,
    answer: () => ({ text: "Shopify stores don't need separate hosting: it's included in your Shopify plan. You only need a domain name, and we connect it for you.", links: [{ label: "Shopify development", href: "/services/shopify-development" }], chips: ["Shopify store", ...PERSON_CHIPS], service: "Shopify development" }),
  },
  // { id: "diwali-offer", keys: ["diwali", "offer", "discount"], weight: 1.5, answer: () => ({ text: "..." }) },
  {
    id: "discount", keys: ["discount", "offer", "coupon", "sale", "deal"], weight: 1.3,
    answer: () => ({ text: "Pay annually for any monthly plan and you get 2 months free. Every website or store we build also includes 1 free month of Care.", links: [{ label: "Pricing", href: "/pricing" }] }),
  },
];

/* FAQs from across the site become answers automatically. */
const allFaqs: Faq[] = [...homeFaqs, ...pricingFaqs, ...agencyFaqs, ...services.flatMap((s) => s.faqs)];
const faqIndex = allFaqs.map((f) => ({ f, t: new Set(tokens(f.q)) }));

/* ---------------- matching ---------------- */

function score(intent: Intent, words: string[], raw: string) {
  if (intent.need && !intent.need.some((n) => words.includes(n) || raw.includes(n))) return 0;
  let hits = 0;
  for (const k of intent.keys) {
    if (k.includes(" ")) { if (raw.includes(k)) hits += 1.5; continue; }
    if (words.some((w) => near(w, k))) hits += 1;
  }
  return hits * (intent.weight || 1);
}

const followUps: Record<string, string> = {
  "prices": "price", "monthly plans": "plans", "shopify store": "svc:shopify-development", "woocommerce store": "svc:woocommerce-development",
  "business website": "svc:web-development", "seo": "svc:seo-ai-search", "website hosting": "hosting", "host my website": "person",
  "how long does it take?": "time", "what's included?": "included", "talk to a person": "person", "agency pricing": "whitelabel",
};

const ALL = [...intents, ...EXTRA, ...serviceIntents];
const byId = (id: string) => ALL.find((i) => i.id === id);

export const starterChips = ["Prices", "Shopify store", "Business website", "Website hosting", "Talk to a person"];

export const FALLBACK: Reply = {
  text: "I'm not sure about that one, and I'd rather not guess. A person from our team can answer it properly. Want to leave your details, or try one of these?",
  chips: ["Prices", "Website hosting", "Talk to a person"],
  links: contactLinks(),
};

/** Find the best answer. `lastService` keeps context ("how much?" after asking about Shopify). */
export function answer(input: string, cur: Cur, lastService?: string): Reply {
  const raw = input.toLowerCase().trim();
  if (!raw) return FALLBACK;
  const chip = followUps[raw];
  if (chip) {
    const i = byId(chip);
    if (i) return withContext(i, cur, lastService);
  }
  const words = tokens(raw);
  if (!words.length) return byId("hi")!.answer(cur);

  const ranked = ALL.map((i) => ({ i, s: score(i, words, raw) })).filter((x) => x.s > 0).sort((a, b) => b.s - a.s);
  const svcHit = ranked.find((x) => x.i.id.startsWith("svc:"));
  const top = ranked[0];

  // "Shopify price" or "how much for a website" -> the service answer already includes its price.
  const asksTime = ranked.some((x) => x.i.id === "time");
  if (svcHit && top && (top.i.id.startsWith("svc:") || top.i.id === "price" || top.i.id === "time") && (asksTime || top.i.id === "price")) {
    const r = svcHit.i.answer(cur);
    if (asksTime) r.text = `${homeFaqs[0].a}\n\n${r.text}`;
    return r;
  }

  // FAQ match: share of the question's words found in the visitor's message.
  let best: { f: Faq; s: number } | undefined;
  for (const { f, t } of faqIndex) {
    let hit = 0;
    for (const w of t) if (words.some((x) => near(x, w))) hit++;
    const s = t.size ? hit / t.size : 0;
    if (hit >= 2 && s > (best?.s || 0)) best = { f, s };
  }
  if (best && ((best.s >= 0.75 && (!top || top.s < 2.2)) || (best.s >= 0.6 && (!top || top.s < 1.5)))) {
    return { text: best.f.a, chips: ["Prices", ...PERSON_CHIPS] };
  }

  if (top && top.s >= 0.9) return withContext(top.i, cur, lastService);
  if (best && best.s >= 0.5) return { text: best.f.a, chips: ["Prices", ...PERSON_CHIPS] };
  return FALLBACK;
}

/** Generic follow-ups ("how much?", "how long?") use the service the visitor asked about last. */
function withContext(i: Intent, cur: Cur, lastService?: string): Reply {
  const s = lastService ? services.find((x) => x.name === lastService) : undefined;
  if (s && i.id === "price") return serviceIntents.find((x) => x.id === `svc:${s.slug}`)!.answer(cur);
  if (s && i.id === "included") {
    return { text: `${s.name} includes:\n${s.included.map((x) => `• ${x}`).join("\n")}`, links: [{ label: `${s.name} details`, href: `/services/${s.slug}` }], chips: ["How long does it take?", ...PERSON_CHIPS], service: s.name };
  }
  return i.answer(cur);
}

export const greeting: Reply = {
  text: `Hi, I'm the ByteVitals assistant. Ask me about prices, services, timelines or hosting. I answer from our website, and a real person is one tap away.`,
  chips: starterChips,
};

