export type Faq = { q: string; a: string };
export type Service = {
  slug: string;
  name: string;
  group: "E-commerce" | "Web" | "Growth" | "Creative" | "AI";
  icon: "cart" | "code" | "search" | "pen" | "brush" | "ai" | "gear" | "shield";
  visual: "store" | "web" | "seo" | "content" | "brand" | "ai";
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  card: string;
  tags: string[];
  outcomes: { title: string; text: string }[];
  included: string[];
  process: { title: string; text: string }[];
  bestFor: string[];
  price: { usd: string; inr: string; note: string };
  faqs: Faq[];
  related: string[];
};

export const services: Service[] = [
  {
    slug: "shopify-development",
    name: "Shopify development",
    group: "E-commerce",
    icon: "cart",
    visual: "store",
    metaTitle: "Shopify Development Agency | Custom Shopify Stores",
    metaDescription:
      "Custom Shopify store design and development for D2C brands in India, the USA, UK and UAE: fast themes, high-converting product pages and migrations.",
    h1: "Shopify stores that load fast and sell more",
    intro:
      "We design and build Shopify stores around one goal: turning visitors into customers. Every store launches with fast load times, clear product pages, a smooth checkout and the SEO basics already done.",
    card: "Custom Shopify stores built for speed and conversions, from first launch to migration.",
    tags: ["Custom themes", "Migrations", "Shopify Plus", "Apps"],
    outcomes: [
      { title: "Faster pages", text: "Lean themes and optimized images so product pages load quickly on mobile, where most shoppers buy." },
      { title: "Higher conversion", text: "Product pages, collections and cart designed to answer buyer questions and remove friction at checkout." },
      { title: "Easy to run", text: "A store your team can update without a developer, with a recorded walkthrough and written guide." },
    ],
    included: [
      "Custom design for desktop and mobile, based on your brand",
      "Theme development (Online Store 2.0 sections you can rearrange)",
      "Product, collection and variant setup, including bulk import",
      "Payments, shipping zones, taxes and checkout configuration",
      "Speed optimization and Core Web Vitals checks before launch",
      "On-page SEO: titles, meta descriptions, structured data and redirects",
      "Analytics, Meta and Google tracking set up correctly",
      "Migration from WooCommerce, Wix, Magento or another platform",
    ],
    process: [
      { title: "Discovery", text: "We review your products, competitors and goals, then agree a page plan and timeline." },
      { title: "Design", text: "Homepage, collection and product page designs for desktop and mobile, revised until approved." },
      { title: "Build", text: "We build the theme, import products and connect apps on a preview store you can test." },
      { title: "Launch", text: "Speed, SEO and checkout tests, domain connection and a handover session with your team." },
    ],
    bestFor: ["D2C brands launching their first store", "Stores outgrowing a basic theme", "Brands moving from WooCommerce, Wix or Magento"],
    price: { usd: "$399", inr: "₹15,000", note: "Typical range depends on number of pages, custom features and product count." },
    faqs: [
      { q: "How long does a Shopify store take to build?", a: "A standard store takes 3 to 6 weeks. Larger catalogues, custom features or migrations can take 6 to 10 weeks. You get a clear timeline after the discovery call." },
      { q: "Do you use a premade theme or build custom?", a: "Both. If a premium theme fits your brand, we customize it to save budget. If you need a unique experience, we build a custom Online Store 2.0 theme so your team can still edit every section." },
      { q: "Can you migrate my existing store to Shopify?", a: "Yes. We move products, customers, order history where possible, and set up 301 redirects so you keep your Google rankings." },
      { q: "Will my store be ready for SEO?", a: "Yes. Every store launches with clean URLs, titles, meta descriptions, structured data for products and a submitted sitemap." },
      { q: "Can you manage the store after launch?", a: "Yes. Our Store Manager plan covers product uploads, offers, banners, app updates and fixes every month." },
    ],
    related: ["store-management", "seo-ai-search", "design-branding"],
  },
  {
    slug: "woocommerce-development",
    name: "WooCommerce development",
    group: "E-commerce",
    icon: "cart",
    visual: "store",
    metaTitle: "WooCommerce Development Services & Custom Stores",
    metaDescription:
      "WooCommerce store development, custom plugins, product configurators and speed optimization. Flexible WordPress e-commerce built and maintained by one team.",
    h1: "WooCommerce stores with the flexibility you need",
    intro:
      "WooCommerce is ideal when you need full control: custom product logic, configurators, B2B pricing or content-heavy stores. We build WooCommerce stores that stay fast, secure and easy to manage.",
    card: "Flexible WordPress stores with custom features, configurators and fast checkouts.",
    tags: ["WordPress", "Custom plugins", "Configurators", "B2B"],
    outcomes: [
      { title: "Full flexibility", text: "Custom product types, configurators, bookings, subscriptions or B2B pricing, built properly as plugins." },
      { title: "Fast and secure", text: "Caching, image optimization and hardened hosting so your store stays quick and protected." },
      { title: "Content and commerce", text: "Blog, guides and products on one site, which makes WooCommerce strong for SEO." },
    ],
    included: [
      "Custom design and theme development",
      "Product, variation and category setup",
      "Custom plugins and checkout changes",
      "Product configurators and custom pricing rules",
      "Payment gateways for India and international cards",
      "Caching, CDN and Core Web Vitals optimization",
      "Security hardening and automated backups",
      "Migration from other platforms with redirects",
    ],
    process: [
      { title: "Discovery", text: "We map your products, special features and integrations before any design work." },
      { title: "Design", text: "Key page designs for desktop and mobile, approved before development." },
      { title: "Build", text: "Theme, plugins and integrations on a staging site with test orders." },
      { title: "Launch", text: "Speed and security checks, go-live and a training session for your team." },
    ],
    bestFor: ["Stores needing custom product logic", "Brands already on WordPress", "B2B and wholesale stores"],
    price: { usd: "$449", inr: "₹18,000", note: "Custom plugins and configurators are quoted separately after discovery." },
    faqs: [
      { q: "Is WooCommerce better than Shopify?", a: "It depends on your needs. Shopify is simpler to run; WooCommerce gives more control and no platform transaction fees. Read our Shopify vs WooCommerce guide or ask us for a recommendation on your call." },
      { q: "Can you build a product configurator?", a: "Yes. We build configurators for furniture, apparel, print and custom products, with live price updates and options that pass correctly into the cart and order." },
      { q: "Will my WooCommerce store be slow?", a: "Not if it's built properly. We use lightweight themes, server and page caching, optimized images and only the plugins you need." },
      { q: "Do you provide hosting?", a: "Yes. Small stores can use our Website hosting plan (₹1,500 a year). Bigger stores need more power, so we set up cloud hosting in your own account, or work with your existing host." },
    ],
    related: ["store-management", "website-maintenance", "seo-ai-search"],
  },
  {
    slug: "store-management",
    name: "Store management",
    group: "E-commerce",
    icon: "gear",
    visual: "store",
    metaTitle: "Shopify & WooCommerce Store Management Services",
    metaDescription:
      "Monthly Shopify and WooCommerce store management: product uploads, offers, banners, app updates and fixes, by a dedicated team with one account manager.",
    h1: "Your online store, run for you every month",
    intro:
      "You focus on products and customers. We handle the day-to-day work of running your store: new products, offers, banners, updates and fixes, with one account manager and a monthly report.",
    card: "Product uploads, offers, banners, updates and fixes, handled every month.",
    tags: ["Product uploads", "Offers", "Updates", "Monthly"],
    outcomes: [
      { title: "Always up to date", text: "New products, prices and stock go live quickly, with correct images, descriptions and SEO." },
      { title: "Ready for every sale", text: "Banners, coupons and collection pages prepared ahead of festivals and seasonal campaigns." },
      { title: "No tech headaches", text: "Apps, plugins and theme updates handled safely, with fixes done within hours, not days." },
    ],
    included: [
      "Product uploads and listings with optimized titles and descriptions",
      "AI-enhanced product photo editing",
      "Sale banners, coupons, bundles and seasonal campaigns",
      "Collection and homepage updates",
      "App, plugin and theme updates with testing",
      "Uptime, speed and checkout monitoring",
      "Small design and content changes on request",
      "Monthly report with what was done and what's next",
    ],
    process: [
      { title: "Onboarding", text: "We review your store, set up access and agree a monthly priority list." },
      { title: "Weekly work", text: "Your account manager collects requests and our team completes them on schedule." },
      { title: "Monitoring", text: "We watch uptime, speed and checkout so problems are fixed before customers notice." },
      { title: "Monthly review", text: "A short report and call covering work done, results and next month's plan." },
    ],
    bestFor: ["Store owners without an in-house tech team", "Brands adding products every month", "Stores running regular sales and campaigns"],
    price: { usd: "$129/mo", inr: "₹8,999/mo", note: "Plans scale with product volume and request hours." },
    faqs: [
      { q: "How many products can you upload each month?", a: "The Store Manager plan includes up to 50 product uploads a month. Larger volumes are available on custom plans." },
      { q: "How fast are requests handled?", a: "Small changes are usually done within one working day. Urgent issues like checkout problems are handled the same day." },
      { q: "Do I need a contract?", a: "Plans have a 3-month minimum, then continue monthly. You can cancel with 30 days' notice." },
      { q: "Can you manage a store you didn't build?", a: "Yes. We start with a short audit of your store, then take over management." },
    ],
    related: ["shopify-development", "woocommerce-development", "seo-ai-search"],
  },
  {
    slug: "web-development",
    name: "Web development",
    group: "Web",
    icon: "code",
    visual: "web",
    metaTitle: "Website Development Company for Business Sites",
    metaDescription:
      "Business website development on WordPress and Next.js. Fast, secure, SEO-ready websites designed to bring enquiries, with care plans after launch.",
    h1: "Websites built to bring you enquiries",
    intro:
      "Your website should be your best salesperson. We design and develop fast, secure websites that explain what you do clearly, rank on Google and turn visitors into enquiries.",
    card: "Business websites on WordPress or Next.js, fast, secure and ready for SEO.",
    tags: ["WordPress", "Next.js", "Landing pages", "Custom builds"],
    outcomes: [
      { title: "Clear message", text: "Pages structured around what your customers need to know, so they understand your offer in seconds." },
      { title: "Fast everywhere", text: "Optimized code, images and hosting for strong Core Web Vitals on mobile and desktop." },
      { title: "Built to rank", text: "Technical SEO, schema markup and a content structure planned for the searches your buyers make." },
    ],
    included: [
      "Sitemap, page planning and copy guidance",
      "Custom design for desktop and mobile",
      "WordPress (Elementor or custom theme) or Next.js development",
      "Contact forms connected to email or your CRM",
      "Technical SEO, schema markup and sitemap submission",
      "Speed optimization and security hardening",
      "Analytics and conversion tracking",
      "Training and 1 free month of website care",
    ],
    process: [
      { title: "Plan", text: "We agree pages, content and features, and choose the right platform for your goals." },
      { title: "Design", text: "Designs for key pages, revised until you're happy." },
      { title: "Develop", text: "We build on a preview link so you can review progress any time." },
      { title: "Launch", text: "Final checks, go-live, tracking set up and a handover for your team." },
    ],
    bestFor: ["Service businesses and startups", "Companies replacing an outdated site", "Teams that need a site they can edit themselves"],
    price: { usd: "$299", inr: "₹10,000", note: "Depends on number of pages, features and platform." },
    faqs: [
      { q: "Should I choose WordPress or Next.js?", a: "WordPress suits most business sites and is easy to edit. Next.js suits sites that need top performance, complex features or app-like interactions. We recommend the right option after understanding your needs." },
      { q: "How long does a website take?", a: "Most business websites take 2 to 4 weeks from approved content." },
      { q: "Do you write the content?", a: "We can. Our content team writes human-written, SEO-friendly copy for every page." },
      { q: "Will I be able to edit the website?", a: "Yes. You get edit access, a recorded walkthrough and written instructions." },
      { q: "Do I need to buy hosting?", a: "Not necessarily. For a small business site, our Website hosting plan is ₹1,500 a year ($25 for international clients) and we set everything up. If you'd rather own your hosting account, we'll recommend a provider and set it up for you." },
    ],
    related: ["website-maintenance", "seo-ai-search", "design-branding"],
  },
  {
    slug: "seo-ai-search",
    name: "SEO & AI search",
    group: "Growth",
    icon: "search",
    visual: "seo",
    metaTitle: "SEO & AI Search Optimization (AEO, GEO) Services",
    metaDescription:
      "SEO, AEO and GEO services to rank on Google and get your brand recommended in ChatGPT, Gemini, Perplexity and Google AI Overviews. Monthly reports.",
    h1: "Rank on Google. Get named by AI.",
    intro:
      "Buyers now search on Google and ask AI tools like ChatGPT, Gemini and Perplexity what to buy and who to hire. We optimize your website for both, then report rankings, traffic and AI mentions every month.",
    card: "Technical SEO, content and AI visibility, so buyers find you on Google and in AI answers.",
    tags: ["SEO", "AEO", "GEO", "LLM visibility"],
    outcomes: [
      { title: "SEO", text: "Search Engine Optimization: rank on Google and Bing for the searches your buyers make." },
      { title: "AEO", text: "Answer Engine Optimization: become the direct answer in AI Overviews, featured snippets and voice search." },
      { title: "GEO", text: "Generative Engine Optimization: get cited and recommended in answers from ChatGPT, Gemini and Perplexity." },
    ],
    included: [
      "Technical SEO audit and fixes (speed, indexing, crawl errors, schema)",
      "Keyword research and content strategy based on buyer intent",
      "On-page optimization of existing pages",
      "Answer-first content and FAQ schema for AI Overviews and snippets",
      "AI visibility tracking across priority prompts",
      "Brand mentions and digital PR on trusted websites",
      "Local SEO and Google Business Profile optimization",
      "Monthly report: rankings, traffic, conversions and AI mentions",
    ],
    process: [
      { title: "Audit", text: "Technical, content and AI visibility audit to find what's holding you back." },
      { title: "Strategy", text: "Keyword and prompt targets, page priorities and a 90-day plan." },
      { title: "Optimize", text: "Fixes, on-page work, new content and brand mentions every month." },
      { title: "Report", text: "Monthly report and review call, with the next month's priorities." },
    ],
    bestFor: ["Stores and businesses wanting steady free traffic", "Brands losing visibility to AI answers", "Companies entering new markets"],
    price: { usd: "$299/mo", inr: "₹14,999/mo", note: "6-month minimum, because SEO results build over time." },
    faqs: [
      { q: "What is GEO and how is it different from SEO?", a: "SEO helps you rank in Google's list of results. GEO (Generative Engine Optimization) helps AI tools like ChatGPT and Perplexity understand, trust and mention your brand in their answers. They overlap, and we work on both together." },
      { q: "How long does SEO take to show results?", a: "Technical fixes can help within weeks. Meaningful ranking and traffic growth usually takes 3 to 6 months, depending on competition and your site's starting point." },
      { q: "Can you guarantee first position on Google?", a: "No honest agency can guarantee rankings, because Google controls them. We commit to clear work, best practices and transparent monthly reporting." },
      { q: "How do you track AI visibility?", a: "We track a set of priority questions your buyers ask AI tools and record whether, and how, your brand appears in the answers each month." },
      { q: "Do you write the content too?", a: "Yes. Our in-house content team writes human-written articles planned with the SEO team." },
    ],
    related: ["content-writing", "web-development", "shopify-development"],
  },
  {
    slug: "content-writing",
    name: "Content writing",
    group: "Growth",
    icon: "pen",
    visual: "content",
    metaTitle: "Human-Written Content & Blog Writing Services",
    metaDescription:
      "Human-written blog posts, website copy and product descriptions. Researched, edited and SEO-planned content for brands, stores and agencies.",
    h1: "Content written by people, planned to rank",
    intro:
      "Readers and search engines both reward content that is genuinely useful. Our writers research every topic, write in your brand voice, and an editor reviews every piece before it reaches you.",
    card: "Researched, edited blogs and copy written by people and planned with SEO.",
    tags: ["Blogs", "Website copy", "Product descriptions", "Human-written"],
    outcomes: [
      { title: "Trustworthy", text: "Accurate, well-researched content that builds credibility with readers and search engines." },
      { title: "On brand", text: "Written in your voice, following a style guide we create with you." },
      { title: "Planned to rank", text: "Every brief is built from keyword and question research with our SEO team." },
    ],
    included: [
      "Content strategy and monthly content calendar",
      "SEO briefs with target keywords and questions",
      "Blog posts, guides and listicles",
      "Website and landing page copy",
      "Product and collection descriptions",
      "Editing, fact-checking and plagiarism checks",
      "Formatting and upload to your website",
      "Refreshing older articles to regain rankings",
    ],
    process: [
      { title: "Brief", text: "We agree topics, keywords, audience and tone for each piece." },
      { title: "Write", text: "A specialist writer researches and drafts the content." },
      { title: "Edit", text: "An editor checks accuracy, clarity, SEO and brand voice." },
      { title: "Publish", text: "Formatted and uploaded, or delivered as a document for your review." },
    ],
    bestFor: ["Blogs and publishers", "Stores with large catalogues", "Agencies needing white-label content"],
    price: { usd: "$29/article", inr: "₹800/article", note: "Price varies by length, research depth and topic." },
    faqs: [
      { q: "Is your content written by AI?", a: "No. Our content is researched and written by people and reviewed by an editor. We may use tools for research and grammar checks, but the writing is human." },
      { q: "How long are your articles?", a: "Most articles are 1,000 to 2,000 words. We recommend length based on what currently ranks and what the reader needs." },
      { q: "Can you write in our brand voice?", a: "Yes. We create a short style guide with you and follow it in every piece." },
      { q: "Do you upload content to our website?", a: "Yes. We can format and upload content to WordPress, Shopify and most CMS platforms." },
    ],
    related: ["seo-ai-search", "shopify-development", "web-development"],
  },
  {
    slug: "design-branding",
    name: "Design & branding",
    group: "Creative",
    icon: "brush",
    visual: "brand",
    metaTitle: "Logo Design, UI/UX & AI Product Photography",
    metaDescription:
      "Logo and brand identity design, UI/UX design for websites and apps, and AI-enhanced product photography that turns raw photos into store-ready images.",
    h1: "Design that makes your brand look established",
    intro:
      "First impressions decide whether people trust you. We design logos, brand identities, interfaces and product photos that make your business look as good as it is.",
    card: "Logos, brand identity, UI/UX design and AI-enhanced product photography.",
    tags: ["Logo", "Brand identity", "UI/UX", "Product photos"],
    outcomes: [
      { title: "Memorable brand", text: "A logo and identity system that works everywhere, from favicon to billboard." },
      { title: "Clear interfaces", text: "Website and app designs that are easy to use and convert visitors." },
      { title: "Store-ready photos", text: "Raw product photos turned into clean, consistent images that sell." },
    ],
    included: [
      "Logo design with multiple concepts and revisions",
      "Brand guidelines: colours, typography and usage rules",
      "UI/UX design for websites, stores and apps in Figma",
      "Wireframes, prototypes and design systems",
      "AI-enhanced product photography from your raw photos",
      "Background removal, lifestyle scenes and colour correction",
      "Social media and ad creative templates",
      "All source files handed over",
    ],
    process: [
      { title: "Brief", text: "We learn your audience, competitors and the impression you want to make." },
      { title: "Concepts", text: "Initial directions presented with the thinking behind each one." },
      { title: "Refine", text: "We develop the chosen direction with your feedback." },
      { title: "Deliver", text: "Final files in every format you need, plus guidelines." },
    ],
    bestFor: ["New businesses needing a brand", "Brands refreshing an outdated look", "Stores needing consistent product photos"],
    price: { usd: "$249", inr: "₹10,000", note: "Logo projects from this price. Product photos priced per image." },
    faqs: [
      { q: "How does AI product photography work?", a: "You send raw photos taken on a phone or simple setup. We clean them up, remove backgrounds, correct colour and create consistent catalogue or lifestyle images using AI tools, then check every image by hand." },
      { q: "How many logo concepts do I get?", a: "Usually 3 concepts, followed by revisions on the direction you choose." },
      { q: "Do I own the final designs?", a: "Yes. Once paid, you own all final files and rights to use them." },
      { q: "Do you design in Figma?", a: "Yes. UI/UX work is delivered in Figma, ready for development." },
    ],
    related: ["shopify-development", "web-development", "store-management"],
  },
  {
    slug: "ai-automation",
    name: "AI & automation",
    group: "AI",
    icon: "ai",
    visual: "ai",
    metaTitle: "AI Automation & Custom Tool Development",
    metaDescription:
      "Custom AI tools, workflow automation and SaaS development. Connect your apps, automate repetitive work and build internal tools that save hours every week.",
    h1: "AI tools and automations that save hours every week",
    intro:
      "Many teams lose hours to copying data, writing repeat replies and updating spreadsheets. We build automations and AI-powered tools that handle that work reliably, so your team can focus on customers.",
    card: "Custom AI tools, workflow automation and SaaS platforms built by our engineers.",
    tags: ["AI tools", "Workflows", "Integrations", "SaaS"],
    outcomes: [
      { title: "Less manual work", text: "Repetitive tasks like data entry, reporting and order updates run automatically." },
      { title: "Connected apps", text: "Your store, CRM, email and spreadsheets share data without copy and paste." },
      { title: "Custom software", text: "Internal tools, dashboards and SaaS products built to production standards." },
    ],
    included: [
      "Workflow audit to find tasks worth automating",
      "Automations with tools like Make, Zapier or custom code",
      "AI assistants for support, content and data tasks",
      "Integrations between stores, CRMs and internal tools",
      "Custom dashboards and internal tools",
      "SaaS and web app development with Next.js",
      "Documentation and team training",
      "Monitoring and support after launch",
    ],
    process: [
      { title: "Map", text: "We map your current workflow and estimate the time each step costs." },
      { title: "Design", text: "We propose the automation or tool, with costs and expected time saved." },
      { title: "Build", text: "We build, test with real data and refine with your team." },
      { title: "Support", text: "Monitoring, fixes and improvements as your needs grow." },
    ],
    bestFor: ["Teams doing repetitive admin every day", "Stores connecting several apps", "Founders building a SaaS product"],
    price: { usd: "$499", inr: "₹20,000", note: "Simple automations from this price. Custom software quoted per project." },
    faqs: [
      { q: "What kind of tasks can be automated?", a: "Common examples are order notifications, lead routing to a CRM, report generation, product data updates, support reply drafts and syncing data between apps." },
      { q: "Is my data safe with AI tools?", a: "We choose tools and settings that fit your privacy needs and never send sensitive data to services you haven't approved." },
      { q: "Can you build a full SaaS product?", a: "Yes. Our engineering team builds web apps and SaaS products with Next.js, secure databases and modern hosting." },
    ],
    related: ["web-development", "store-management", "seo-ai-search"],
  },
  {
    slug: "website-maintenance",
    name: "Website maintenance",
    group: "Web",
    icon: "shield",
    visual: "web",
    metaTitle: "Website Maintenance Services & Care Plans",
    metaDescription:
      "Monthly website maintenance and care plans: updates, backups, security, uptime monitoring, speed checks and small edits for WordPress and Shopify sites.",
    h1: "Website care that keeps your site fast and safe",
    intro:
      "Websites need regular care. Outdated plugins cause security problems, slow pages lose visitors, and broken forms lose leads. Our care plans handle all of it every month.",
    card: "Updates, backups, security, uptime monitoring and small edits every month.",
    tags: ["Updates", "Backups", "Security", "Monitoring"],
    outcomes: [
      { title: "Secure", text: "Core, theme and plugin updates tested and applied, with security monitoring." },
      { title: "Always online", text: "Uptime monitoring and fast fixes if anything breaks." },
      { title: "Fast", text: "Monthly speed checks and fixes to keep Core Web Vitals healthy." },
    ],
    included: [
      "WordPress core, theme and plugin updates, tested first",
      "Daily or weekly backups stored off-site",
      "Security scanning and firewall configuration",
      "Uptime monitoring with alerts",
      "Monthly speed and Core Web Vitals check",
      "Broken link and form testing",
      "2 hours of small edits each month",
      "Monthly health report",
    ],
    process: [
      { title: "Audit", text: "We check your site's health, security and speed before taking over." },
      { title: "Set up", text: "Backups, monitoring and security tools configured." },
      { title: "Maintain", text: "Updates, checks and edits handled every month." },
      { title: "Report", text: "A clear monthly report of everything done." },
    ],
    bestFor: ["Businesses without a developer", "Sites built on WordPress or Shopify", "Anyone whose website brings leads or sales"],
    price: { usd: "$49/mo", inr: "₹2,999/mo", note: "3-month minimum, then monthly." },
    faqs: [
      { q: "What happens if my site gets hacked?", a: "We restore it from a clean backup, remove the cause and harden security. Clean-up is included for sites on our care plan." },
      { q: "Do you maintain sites you didn't build?", a: "Yes. We start with a health audit and fix any urgent issues first." },
      { q: "What counts as a small edit?", a: "Text and image changes, adding a page section, updating forms or menus. Larger changes are quoted separately." },
      { q: "Can you host my website too?", a: "Yes. Our Website hosting plan is ₹1,500 a year for one small website. Add a Care plan on top for backups, updates and monitoring." },
    ],
    related: ["web-development", "woocommerce-development", "store-management"],
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);

/** Six main service groups shown on the home page. */
export const homeServices = [
  { slug: "shopify-development", title: "E-commerce", text: "Stores that load fast and sell, plus a team that runs them every month.", tags: ["Shopify", "WooCommerce", "Store management", "Product listing"], visual: "store" as const },
  { slug: "web-development", title: "Web development", text: "Websites built to bring enquiries, with care plans that keep them fast and safe.", tags: ["Business sites", "WordPress", "Next.js", "Maintenance"], visual: "web" as const },
  { slug: "seo-ai-search", title: "SEO & AI search", text: "Rank on Google and get mentioned in ChatGPT, Gemini and Perplexity answers.", tags: ["SEO", "AEO", "GEO", "LLM visibility"], visual: "seo" as const },
  { slug: "content-writing", title: "Content", text: "Researched, edited content written by people and planned with our SEO team.", tags: ["Blogs", "Product copy", "Human-written"], visual: "content" as const },
  { slug: "design-branding", title: "Design & brand", text: "Logos, interfaces and product photos that make your brand look established.", tags: ["Logo", "UI/UX", "AI product photos"], visual: "brand" as const },
  { slug: "ai-automation", title: "AI & automation", text: "Custom tools and automations that save your team hours every week.", tags: ["AI tools", "Workflows", "SaaS"], visual: "ai" as const },
];
