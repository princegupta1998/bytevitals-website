export type Block =
  | { t: "p"; text: string; link?: { href: `/${string}`; label: string } }
  | { t: "h2"; text: string }
  | { t: "h3"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "ol"; items: string[] }
  | { t: "note"; text: string }
  | { t: "table"; head: string[]; rows: string[][] }
  /** A recommended tool card from lib/tools.ts (affiliate links are labelled and marked sponsored). */
  | { t: "tool"; id: string };

export type Post = {
  slug: string;
  title: string;
  description: string;
  category: string;
  date: string; // ISO date published
  updated?: string;
  readMins: number;
  author: string;
  /** Optional shorter title/description for Google (defaults to title/description). */
  seoTitle?: string;
  seoDescription?: string;
  /** Cover image in /public (1600x900), also used as the social share image. */
  cover?: string;
  coverAlt?: string;
  related: string[]; // service slugs
  body: Block[];
  faqs?: { q: string; a: string }[];
};

export const posts: Post[] = [
  {
    slug: "web-hosting-small-business-india",
    cover: "/blog/web-hosting-small-business-india.webp",
    coverAlt: "Shared, cloud and VPS hosting compared on a card",
    seoTitle: "Web Hosting for Small Business Websites in India: How to Choose",
    seoDescription: "Shared, cloud or VPS? What to check before you buy hosting for a small business website in India, which hosting we recommend, and when you don't need hosting at all.",
    title: "How to choose web hosting for a small business website in India",
    description:
      "Shared, cloud or VPS hosting explained in plain English, what to check before you buy, the hosting we recommend for small business websites, and when you don't need to buy hosting at all.",
    category: "Web development",
    date: "2026-12-18",
    readMins: 7,
    author: "ByteVitals Engineering",
    related: ["web-development", "website-maintenance", "woocommerce-development"],
    body: [
      { t: "p", text: "Hosting is the computer your website lives on. Choose badly and your site is slow, goes down at the worst moments or gets more expensive every year. Choose well and you won't think about it again." },
      { t: "p", text: "This guide explains the main types of hosting, what to check before you pay, and what we recommend to clients with small business websites, blogs and WooCommerce stores." },
      { t: "note", text: "Some links in this guide are affiliate or referral links. If you buy through them, we may earn a reward at no extra cost to you. We only recommend hosting we use on client projects." },
      { t: "h2", text: "First: do you need hosting at all?" },
      { t: "ul", items: [
        "Shopify store: no. Hosting is included in your Shopify plan. You only need a domain name.",
        "WordPress or WooCommerce website: yes. You need hosting plus a domain.",
        "Custom Next.js or React website: usually not traditional hosting. These run on platforms like Vercel, often free for small sites.",
      ] },
      { t: "h2", text: "Types of hosting, in plain English" },
      { t: "table", head: ["Type", "What it is", "Best for"], rows: [
        ["Shared hosting", "Your site shares a server with other sites. Cheapest and easiest.", "Business websites, blogs, portfolios, small stores"],
        ["Cloud hosting", "More power and resources, still managed for you.", "Growing WooCommerce stores, busy blogs"],
        ["VPS", "Your own virtual server. Full control, needs technical skills.", "Custom apps, developers, agencies"],
        ["Managed WordPress", "Hosting tuned for WordPress, with updates and caching handled.", "Owners who want less maintenance"],
      ] },
      { t: "p", text: "Most small business websites in India run perfectly well on good shared hosting. Move up to cloud hosting when your store gets regular traffic, or when your host tells you you're using too many resources." },
      { t: "h2", text: "What to check before you buy" },
      { t: "ul", items: [
        "Renewal price: first-term prices are often much lower than renewal prices. Compare the renewal price, not just the offer.",
        "Server location: if most visitors are in India, a server in India or nearby Asia loads faster for them.",
        "Free SSL: your site must load on https. Good hosts include SSL at no extra cost.",
        "Backups: check how often backups run and how easy they are to restore. Don't rely on your host's backups alone.",
        "Business email: check whether email accounts on your domain are included, or extra.",
        "Support: 24/7 chat support matters when your site goes down at night.",
        "Easy dashboard: a simple control panel saves time for non-technical owners.",
      ] },
      { t: "h2", text: "The hosting we recommend" },
      { t: "p", text: "For small business websites, WordPress blogs and small WooCommerce stores, we usually recommend Hostinger. It's affordable, installs WordPress in one click, includes SSL and has a dashboard most owners find easy. Buy through our link, or use referral code 1PRINCE017, and you get 20% off your first purchase." },
      { t: "tool", id: "hostinger" },
      { t: "p", text: "It's not the right choice for every project. Large stores with heavy traffic need cloud or VPS hosting with more resources, and we'll tell you if that's you." },
      { t: "h2", text: "Or let us host it for you" },
      { t: "p", text: "If you have one small website and don't want to buy a full hosting plan or deal with renewals, we can host it for you for ₹1,500 a year. We set it up, move your site if needed and remind you before renewal." },
      { t: "tool", id: "bytevitals-hosting" },
      { t: "h2", text: "After you buy: a quick setup checklist" },
      { t: "ol", items: [
        "Point your domain to the hosting (or buy the domain from the same provider).",
        "Install WordPress and turn on SSL so the site loads on https.",
        "Set up a caching plugin and compress images for speed.",
        "Create a business email address like hello@yourbrand.com.",
        "Add the site to Google Search Console and submit your sitemap.",
        "Set up off-site backups, or get a care plan that includes them.",
      ] },
    ],
    faqs: [
      { q: "How much does hosting cost for a small business website in India?", a: "Good shared hosting for a small business website usually costs a few thousand rupees a year, and renewal prices are often higher than first-term offers. Our own hosting plan is ₹1,500 a year for one small website." },
      { q: "Is shared hosting good enough for a business website?", a: "Yes, for most business websites, blogs and small stores. Upgrade to cloud hosting when traffic or store orders grow." },
      { q: "Do I need hosting for a Shopify store?", a: "No. Shopify includes hosting. You only need a domain name." },
      { q: "Can you set up hosting for me?", a: "Yes. We can host your website on our plan, or set up hosting in your own account and move your existing site." },
    ],
  },
  {
    slug: "shopify-vs-woocommerce",
    cover: "/blog/shopify-vs-woocommerce.webp",
    coverAlt: "Shopify and WooCommerce logos side by side",
    seoDescription: "Compare Shopify and WooCommerce for an Indian D2C store. Check UPI, cash on delivery, shipping, custom products and two-year costs before you choose.",
    title: "Shopify vs WooCommerce: which is right for your store?",
    description:
      "A plain-English comparison of Shopify and WooCommerce covering cost, ease of use, flexibility, SEO and speed, to help you choose the right platform for your online store.",
    category: "E-commerce",
    date: "2026-11-18",
    updated: "2027-01-01",
    readMins: 8,
    author: "ByteVitals Engineering",
    related: ["shopify-development", "woocommerce-development"],
    body: [
      { t: "p", text: "Shopify and WooCommerce power a large share of the world's online stores, and both can run a successful business. The right choice depends less on which platform is \"better\" and more on how you want to run your store day to day." },
      { t: "p", text: "This guide compares them on the points that matter most to store owners: cost, ease of use, flexibility, SEO, speed and long-term maintenance." },
      { t: "h2", text: "The short answer" },
      { t: "ul", items: [
        "Choose Shopify if you want the simplest way to run a store, with hosting, security and updates handled for you.",
        "Choose WooCommerce if you need custom product logic, full control over your data and code, or you already run a content-heavy WordPress site.",
      ] },
      { t: "h2", text: "Moving from Instagram or WhatsApp to a D2C store in India" },
      { t: "p", text: "Take one order you usually handle in DMs. Say a customer wants a blue kurta in size M, with a shorter sleeve, delivered to a particular PIN code. Can they choose the right item, see the full delivery cost and pay on their phone without messaging you? Try that order on both platforms before buying a theme." },
      { t: "p", text: "If you stock blue kurtas in size M, that combination needs its own stock count. A sleeve measurement belongs on the individual order. Ask whoever builds the store to show where your tailor will see it and what happens when the last size M sells." },
      { t: "table", head: ["Decision", "Shopify", "WooCommerce"], rows: [
        ["Stock and custom orders", "Use variants for size and colour. Ask for a demo of how a theme or app will collect alterations and any surcharge.", "Use variations for stock and prices. Test a product add-on for measurements or paid extras."],
        ["UPI and cash on delivery", "Check that an available payment provider supports UPI for your business. For COD, test the manual payment process.", "Check the gateway plugin with your checkout. If you offer COD, choose which shipping methods qualify."],
        ["Delivery and returns", "Test your shipping rates and courier integration against a local PIN code and a remote one.", "Set up shipping zones and methods. Check the rates for the same PIN codes and what buyers see outside your delivery area."],
        ["Ownership and upkeep", "Hosting is included. Keep the store owner account and app billing under your control.", "Choose a host and keep the domain and admin accounts in your name. Agree who tests updates and restores backups."],
      ] },
      { t: "p", text: "For a fair two-year quote, add setup, 24 months of subscriptions or hosting, app or extension renewals and maintenance. Then price the same mix of prepaid orders, COD collections and parcels returned to origin on both quotes. Ask which gateway, platform and courier charges still apply when an order is refunded or refused." },
      { t: "p", text: "If most orders come straight from stock and nobody on your team maintains WordPress, start with a", link: { href: "/services/shopify-development", label: "Shopify store estimate" } },
      { t: "p", text: "If you already run WordPress and alteration prices depend on several measurements, ask for a working example of those rules before committing to", link: { href: "/services/woocommerce-development", label: "WooCommerce development" } },
      { t: "h2", text: "Side-by-side comparison" },
      { t: "table", head: ["Feature", "Shopify", "WooCommerce"], rows: [
        ["Setup", "Hosting included with your plan", "Install on WordPress with your own hosting"],
        ["Running costs", "Monthly plan plus paid apps", "Hosting, premium plugins and maintenance"],
        ["Ease of use", "Very easy for non-technical teams", "Easy once set up, more settings to manage"],
        ["Flexibility", "Strong, within Shopify's rules", "Almost unlimited with custom code"],
        ["Security and updates", "Handled by Shopify", "Your responsibility or your agency's"],
        ["Content and blogging", "Good", "Excellent, it's WordPress"],
      ] },
      { t: "h2", text: "Cost: monthly fees vs moving parts" },
      { t: "p", text: "Shopify charges a monthly subscription, and most stores add a few paid apps for reviews, subscriptions or upsells. Transaction fees may apply if you don't use Shopify Payments, depending on your plan and country. Always check Shopify's current pricing page, as plans change." },
      { t: "p", text: "WooCommerce itself is free, but you pay for hosting, a domain, premium plugins and someone to keep everything updated. A small store can run cheaply; a larger store with good hosting and custom features can cost as much as Shopify, or more." },
      { t: "note", text: "Compare total cost over two years, not just the first month. Include apps or plugins, hosting, and the time or agency fees needed to maintain the store." },
      { t: "h2", text: "Ease of use" },
      { t: "p", text: "Shopify is built for store owners. Adding products, running discounts and checking orders is straightforward, and you never worry about servers or software updates." },
      { t: "p", text: "WooCommerce runs inside WordPress, which many teams already know. It offers more settings, which is powerful but means more to learn and more that can break if updates aren't tested." },
      { t: "h2", text: "Flexibility and custom features" },
      { t: "p", text: "This is where WooCommerce shines. Product configurators, complex pricing rules, B2B catalogues, bookings and unusual checkout flows are all possible because you control the code." },
      { t: "p", text: "Shopify is very capable through its app ecosystem and theme customization, and Shopify Plus adds advanced checkout and automation options. But some deep customizations are limited by the platform." },
      { t: "h2", text: "SEO" },
      { t: "p", text: "Both platforms can rank well. What matters more is site speed, clean structure, good product content and a steady stream of helpful articles. WooCommerce has a slight edge for content-led stores because WordPress is an excellent publishing platform. Shopify handles technical basics well out of the box." },
      { t: "h2", text: "Speed" },
      { t: "p", text: "Shopify stores are hosted on a fast global network, so speed mostly depends on your theme and apps. WooCommerce speed depends on your hosting, caching and plugin choices. A well-built WooCommerce store can be very fast; a poorly built one can be very slow." },
      { t: "h2", text: "Which should you choose?" },
      { t: "ol", items: [
        "List the features you need now and in the next two years.",
        "Decide who will maintain the store: your team, an agency or nobody.",
        "Estimate two-year total costs for both options.",
        "Check if any must-have feature needs custom development.",
      ] },
      { t: "p", text: "Selling through DMs today? Tell us about one typical product, where you ship and how you collect payment. You can", link: { href: "/contact?topic=first-store#enquiry", label: "request a first-store quote without a website" } },
    ],
    faqs: [
      { q: "Is Shopify or WooCommerce better for SEO?", a: "Both can rank well. WooCommerce is slightly stronger for content-heavy stores because it runs on WordPress, while Shopify handles technical basics well by default." },
      { q: "Can I move from WooCommerce to Shopify later?", a: "Yes. Check which products, customer records and orders your migration tool supports. Map old URLs to their new pages with permanent redirects and monitor search traffic after the move. Rankings can change." },
    ],
  },
  {
    slug: "what-is-generative-engine-optimization",
    cover: "/blog/what-is-generative-engine-optimization.webp",
    coverAlt: "An AI assistant answer that recommends a brand",
    seoTitle: "What Is GEO? Generative Engine Optimization Explained",
    seoDescription: "GEO (Generative Engine Optimization) explained in plain English: how ChatGPT, Gemini and Perplexity choose brands to recommend, and how to get cited.",
    title: "What is GEO? A plain-English guide to Generative Engine Optimization",
    description:
      "Generative Engine Optimization (GEO) helps your brand appear in answers from ChatGPT, Gemini, Perplexity and Google AI Overviews. Here's how it works and how it differs from SEO and AEO.",
    category: "SEO & AI search",
    date: "2026-12-02",
    readMins: 7,
    author: "ByteVitals SEO team",
    related: ["seo-ai-search", "content-writing"],
    body: [
      { t: "p", text: "People no longer only type keywords into Google. They ask AI tools full questions like \"Which Shopify agency should I hire?\" or \"What's the best moisturiser for dry skin?\" and read a written answer. If your brand isn't mentioned in that answer, you may never be considered." },
      { t: "p", text: "Generative Engine Optimization, or GEO, is the work of helping AI tools understand, trust and mention your brand." },
      { t: "h2", text: "SEO, AEO and GEO: what's the difference?" },
      { t: "table", head: ["", "Goal", "Where you show up"], rows: [
        ["SEO", "Rank in search results", "Google and Bing result pages"],
        ["AEO", "Be the direct answer", "Featured snippets, AI Overviews, voice assistants"],
        ["GEO", "Be cited or recommended", "ChatGPT, Gemini, Perplexity, Copilot and AI Overviews"],
      ] },
      { t: "p", text: "These aren't separate worlds. AI tools often draw on the same web pages that rank well in search, so strong SEO is the foundation for both AEO and GEO." },
      { t: "h2", text: "How AI tools decide what to mention" },
      { t: "p", text: "Each AI product works differently and none publishes a full rulebook, but a few patterns are consistent:" },
      { t: "ul", items: [
        "They favour clear, well-structured pages that directly answer a question.",
        "They rely on sources that are widely referenced and trusted.",
        "They look for consistent information about a brand across many websites.",
        "Tools that search the web in real time can only cite pages they can access and read.",
      ] },
      { t: "h2", text: "Seven practical GEO steps" },
      { t: "ol", items: [
        "Fix technical SEO first. Pages that can't be crawled or load slowly are less likely to be used.",
        "Write answer-first content. Put a clear, direct answer at the top of each page, then explain in detail.",
        "Add FAQ sections with real customer questions, and mark them up with structured data.",
        "Keep your brand facts consistent: name, services, locations and pricing should match everywhere.",
        "Earn mentions on trusted sites: reviews, directories, industry articles and partner pages.",
        "Publish original insight: your own data, processes and examples are more quotable than generic advice.",
        "Track priority prompts every month and note whether your brand appears.",
      ] },
      { t: "note", text: "Be wary of anyone promising guaranteed placement in AI answers. These systems change often. Focus on being the clearest, most trustworthy source on your topic." },
      { t: "h2", text: "How to measure GEO" },
      { t: "p", text: "Start with a list of 20 to 30 questions your buyers ask. Each month, check how major AI tools answer them and record whether your brand is mentioned, linked or recommended. Combine this with normal SEO metrics like rankings, traffic and leads." },
      { t: "h2", text: "Where to start" },
      { t: "p", text: "If you already have a website, a combined SEO and AI visibility audit shows what's missing. Our free audit includes a check of how AI tools currently describe your brand." },
    ],
    faqs: [
      { q: "Does GEO replace SEO?", a: "No. GEO builds on SEO. Pages that are technically sound, trusted and well structured are the ones most likely to appear in AI answers." },
      { q: "How long does GEO take?", a: "Technical and content improvements can be made within weeks, but earning trust and mentions across the web takes several months of consistent work." },
    ],
  },
  {
    slug: "shopify-store-cost-india",
    cover: "/blog/shopify-store-cost-india.webp",
    coverAlt: "Shopify store budget breakdown, with store builds from ₹15,000",
    title: "How much does a Shopify store cost in India?",
    description:
      "A practical breakdown of what it costs to build and run a Shopify store in India: platform fees, apps, design, development, content and monthly management.",
    category: "E-commerce",
    date: "2026-10-21",
    readMins: 6,
    author: "ByteVitals Engineering",
    related: ["shopify-development", "store-management"],
    body: [
      { t: "p", text: "\"How much will my Shopify store cost?\" is one of the first questions every founder asks. The honest answer is that it depends on what you need, but the costs always fall into the same few buckets." },
      { t: "h2", text: "1. Shopify platform fees" },
      { t: "p", text: "Shopify charges a monthly or yearly subscription. Plans and prices in India change from time to time, so check Shopify's official pricing page before you budget. Payment gateway charges also apply to each order, depending on the gateway you choose." },
      { t: "h2", text: "2. Theme" },
      { t: "p", text: "You can start with a free theme, buy a premium theme (a one-time cost), or have a custom theme built. Premium themes are a good middle ground for many new brands; custom themes make sense when your brand experience is a key selling point." },
      { t: "h2", text: "3. Apps" },
      { t: "p", text: "Most stores add apps for reviews, WhatsApp chat, shipping, COD verification, subscriptions or upsells. Many charge monthly, so keep a list and remove apps you don't use." },
      { t: "h2", text: "4. Design and development" },
      { t: "table", head: ["Store type", "What's included", "Typical timeline"], rows: [
        ["Starter", "Premium theme customised, up to 50 products, payments and shipping", "2 to 3 weeks"],
        ["Growth", "Custom design, custom sections, migration, SEO setup", "4 to 6 weeks"],
        ["Advanced", "Custom theme, integrations, large catalogue, custom features", "6 to 10 weeks"],
      ] },
      { t: "p", text: "At ByteVitals, Shopify store projects start from ₹15,000 (about $399 for international clients), with a fixed quote after a short discovery call." },
      { t: "h2", text: "5. Content and product photos" },
      { t: "p", text: "Good product photos and descriptions sell. Budget for product photography or AI-enhanced editing of your own photos, plus product descriptions and key pages like About, FAQs and policies." },
      { t: "h2", text: "6. Monthly running and growth" },
      { t: "ul", items: [
        "Store management: product uploads, offers, banners and fixes.",
        "Marketing: SEO, content, email and ads.",
        "Maintenance: app updates, speed checks and monitoring.",
      ] },
      { t: "note", text: "Plan your first-year budget in two parts: the one-time build, and 12 months of running costs. Many stores underestimate the second part." },
      { t: "h2", text: "How to keep costs under control" },
      { t: "ol", items: [
        "Launch with the features you need now, and add the rest later.",
        "Use a premium theme if a custom design isn't essential yet.",
        "Review your apps every quarter.",
        "Invest early in product photos and SEO-friendly descriptions, which keep paying back.",
      ] },
      { t: "p", text: "Want a quote for your store? Send us your website or idea and we'll reply with a clear plan and price." },
    ],
  },
  {
    slug: "website-maintenance-checklist",
    cover: "/blog/website-maintenance-checklist.webp",
    coverAlt: "Monthly website maintenance checklist",
    seoTitle: "Website Maintenance Checklist: Monthly Tasks",
    title: "Website maintenance checklist: what to check every month",
    description:
      "A simple monthly website maintenance checklist covering updates, backups, security, speed, forms and SEO, so your website stays fast, safe and bringing in leads.",
    category: "Web development",
    date: "2026-09-30",
    readMins: 5,
    author: "ByteVitals Engineering",
    related: ["website-maintenance", "web-development"],
    body: [
      { t: "p", text: "A website isn't finished when it launches. Software gets updated, plugins develop security holes, pages slow down and forms quietly stop working. A short monthly routine prevents most problems." },
      { t: "h2", text: "Every month" },
      { t: "ol", items: [
        "Take a full backup and confirm you can restore it.",
        "Update the CMS, theme and plugins, testing on a staging copy first if possible.",
        "Run a security scan and review user accounts with admin access.",
        "Test every contact and checkout form end to end.",
        "Check page speed on mobile with PageSpeed Insights.",
        "Look for broken links and 404 errors in Google Search Console.",
        "Review uptime reports and any downtime alerts.",
      ] },
      { t: "h2", text: "Every quarter" },
      { t: "ul", items: [
        "Remove plugins and apps you no longer use.",
        "Review key pages for outdated prices, offers or team details.",
        "Refresh your top blog posts with new information.",
        "Check your SSL certificate, domain and hosting renewal dates.",
      ] },
      { t: "note", text: "Most hacked websites we see were running outdated plugins. Updates are the single most important maintenance task." },
      { t: "h2", text: "Signs your website needs attention now" },
      { t: "ul", items: [
        "Pages take more than 3 seconds to load on mobile.",
        "You see unexpected redirects or spam pages in Google.",
        "Form enquiries have suddenly dropped.",
        "Your hosting provider sends resource or security warnings.",
      ] },
      { t: "p", text: "If you'd rather not do this yourself, our Care plan handles every item on this list each month and sends you a simple report." },
    ],
  },
  {
    slug: "white-label-web-development-for-agencies",
    cover: "/blog/white-label-web-development-for-agencies.webp",
    coverAlt: "White-label client report branded with an agency's logo",
    seoTitle: "White-Label Web Development: How Agencies Scale",
    title: "White-label web development: how agencies scale without hiring",
    description:
      "How marketing and design agencies use white-label web development, SEO and content partners to take on more clients, protect margins and deliver on time.",
    category: "Agencies",
    date: "2026-12-09",
    readMins: 6,
    author: "ByteVitals",
    related: ["shopify-development", "seo-ai-search"],
    body: [
      { t: "p", text: "Growing agencies hit the same wall: more client demand than their team can deliver. Hiring takes months and adds fixed cost. White-label partners let you deliver more work under your own brand, with flexible capacity." },
      { t: "h2", text: "What white-label means" },
      { t: "p", text: "A white-label partner does the work, and you deliver it to your client as your own. The partner never contacts your client, and all deliverables carry your branding." },
      { t: "h2", text: "What agencies commonly outsource" },
      { t: "ul", items: [
        "Shopify and WooCommerce store builds",
        "WordPress websites and landing pages",
        "Ongoing website maintenance and store management",
        "SEO fulfilment: audits, on-page work and reporting",
        "Blog and website content",
      ] },
      { t: "h2", text: "How to choose a partner" },
      { t: "ol", items: [
        "Start with a small paid trial task to judge quality and communication.",
        "Confirm working-hour overlap and response times in writing.",
        "Sign an NDA and agree that the partner never contacts your clients.",
        "Agree clear processes: briefs, revisions, QA and handover.",
        "Choose a pricing model that fits: per project, hour banks or dedicated resources.",
      ] },
      { t: "note", text: "The biggest risk isn't price, it's reliability. A slightly more expensive partner who communicates well will protect your client relationships." },
      { t: "h2", text: "Pricing models" },
      { t: "table", head: ["Model", "Best for"], rows: [
        ["Per project", "Occasional builds with clear scope"],
        ["Monthly hour bank", "A steady flow of smaller tasks"],
        ["Dedicated resource", "Full-time capacity under your direction"],
      ] },
      { t: "p", text: "ByteVitals works with agencies in the USA, UK, Australia and UAE. Start with a trial task and see how we work." },
    ],
  },
];

export const postBySlug = (slug: string) => posts.find((p) => p.slug === slug);
export const sortedPosts = () => [...posts].sort((a, b) => (a.date < b.date ? 1 : -1));
