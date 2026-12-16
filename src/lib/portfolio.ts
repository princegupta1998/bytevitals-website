/**
 * Real portfolio: live websites and stores built by the team, grouped by industry.
 *
 * Images (optional): put a screenshot at public/work/<id>.jpg (1600x1000 works well)
 * and set `image` on the project. Without one, a branded browser-frame preview is used.
 * Only use client screenshots and logos with the client's permission.
 */
export type Platform = "WordPress" | "Shopify" | "WooCommerce";
export type IndustryId = "tech" | "fashion" | "spaces" | "health" | "education" | "community" | "agencies";

export type PortfolioItem = {
  id: string;
  name: string;
  url: string;
  platform: Platform;
  scope: string;
  industry: IndustryId;
  about: string;
  featured?: boolean;
  image?: string; // e.g. "/work/birla-fertility.jpg"
};

export type Industry = { id: IndustryId; name: string; need: string; theme: string };

export const industries: Industry[] = [
  { id: "tech", name: "Technology & SaaS", theme: "t-blue", need: "Software companies need to explain complex products simply and turn visitors into demo requests." },
  { id: "fashion", name: "Fashion & lifestyle", theme: "t-pink", need: "Fashion and lifestyle brands need product pages that feel premium on mobile and make checkout effortless." },
  { id: "spaces", name: "Construction, real estate & interiors", theme: "t-sand", need: "Builders, realtors and designers need portfolios and listings that build trust before the first call." },
  { id: "health", name: "Healthcare & wellness", theme: "t-mint", need: "Healthcare and wellness brands need calm, credible websites that make booking or buying easy." },
  { id: "education", name: "Education & training", theme: "t-lilac", need: "Schools and training providers need clear information, admissions journeys and resources that are easy to find." },
  { id: "community", name: "Non-profit & civic", theme: "t-coral", need: "Non-profits and civic causes need to tell their story, rally supporters and make taking part simple." },
  { id: "agencies", name: "Agencies, events & studios", theme: "t-void", need: "Agencies and studios need websites that show off their work and convert enquiries quickly." },
];

const E2E = "End-to-end development";
const FIGMA = "Built from Figma designs";

export const portfolio: PortfolioItem[] = [
  // Technology & SaaS
  { id: "digisigns", name: "Digisigns", url: "https://digisigns.in/", platform: "WordPress", scope: E2E, industry: "tech", about: "Cloud-based digital signage software", featured: true },
  { id: "digiqueue", name: "Digiqueue", url: "https://digiqueue.in/", platform: "WordPress", scope: E2E, industry: "tech", about: "Queue management software for businesses" },
  { id: "black-kite", name: "Black Kite Technologies", url: "https://blackkitetechnologies.com/", platform: "WordPress", scope: E2E, industry: "tech", about: "Web, mobile app and software development company" },
  { id: "techsnitch", name: "TechSnitch", url: "https://www.techsnitch.co/", platform: "WordPress", scope: E2E, industry: "tech", about: "Enterprise ServiceNow and AI services" },
  { id: "intra-it", name: "Intra IT Solutions", url: "https://intraitsol.com/", platform: "WordPress", scope: E2E, industry: "tech", about: "IT solutions company" },

  // Fashion & lifestyle
  { id: "sarayuweaves", name: "Sarayuweaves", url: "https://sarayuweaves.com/", platform: "Shopify", scope: E2E, industry: "fashion", about: "Handwoven textiles", featured: true },
  { id: "dharaa-by-smriti", name: "Dharaa by Smriti", url: "https://dharaabysmriti.com/", platform: "Shopify", scope: E2E, industry: "fashion", about: "Designer fashion label" },
  { id: "nyk-clothing", name: "NYK Clothing", url: "https://nykclothing.com/", platform: "Shopify", scope: "Design and feature upgrade", industry: "fashion", about: "Clothing brand" },
  { id: "kalamkari", name: "Kalamkari Textile", url: "https://kalamkari.in/", platform: "WooCommerce", scope: E2E, industry: "fashion", about: "Traditional Kalamkari textiles" },
  { id: "aadvik-crystals", name: "Aadvik Crystals", url: "https://www.aadvikcrystals.com/", platform: "Shopify", scope: E2E, industry: "fashion", about: "Natural crystals, crystal jewellery and decor" },

  // Construction, real estate & interiors
  { id: "tripod-global", name: "Tripod Global", url: "https://tripodapac.com/", platform: "WordPress", scope: E2E, industry: "spaces", about: "Retail store design and fit-out across India, UAE and Saudi Arabia", featured: true },
  { id: "toqri", name: "Toqri", url: "https://toqri.com/", platform: "WooCommerce", scope: E2E, industry: "spaces", about: "Furniture store with a custom product configurator", featured: true },
  { id: "sanctuaire-exotique", name: "Sanctuaire Exotique", url: "https://sanctuaire-exotique.com/", platform: "WordPress", scope: E2E, industry: "spaces", about: "Interior design and build firm, UAE" },
  { id: "meed-metals", name: "Meed Metals", url: "https://meedmetals.com/", platform: "WordPress", scope: E2E, industry: "spaces", about: "Steel framing manufacturer, Canada" },
  { id: "thehomes", name: "TheHomes", url: "https://thehomes.group/", platform: "WordPress", scope: E2E, industry: "spaces", about: "Real estate brokerage, Gurgaon" },
  { id: "epitome-realtors", name: "Epitome Realtors", url: "https://epitomerealtors.com/", platform: "WordPress", scope: E2E, industry: "spaces", about: "Real estate" },

  // Healthcare & wellness
  { id: "birla-fertility", name: "Birla Fertility & IVF", url: "https://birlafertility.com/", platform: "WordPress", scope: "New features and fixes", industry: "health", about: "Fertility and IVF clinics", featured: true },
  { id: "bee9", name: "Bee9 Nutraceuticals", url: "https://bee9.co.in/", platform: "WooCommerce", scope: E2E, industry: "health", about: "Nutraceutical products store" },
  { id: "welcoming-mindfulness", name: "Welcoming Mindfulness", url: "https://welcomingmindfulness.com/", platform: "WordPress", scope: E2E, industry: "health", about: "Mindfulness and wellbeing" },

  // Education & training
  { id: "kefilwe-tsela", name: "Kefilwe Tsela", url: "https://kefilwetsela.co.za/", platform: "WordPress", scope: "Custom features", industry: "education", about: "Business and entrepreneurship academy, South Africa" },
  { id: "paula-frassinetti", name: "Paula Frassinetti", url: "https://esepf.onyx-sites.io/", platform: "WordPress", scope: FIGMA, industry: "education", about: "School of education" },
  { id: "collegio-nosa", name: "Collegio Nosa", url: "https://colegiodapaz.onyx-sites.io/", platform: "WordPress", scope: FIGMA, industry: "education", about: "School website" },
  { id: "kidopazl", name: "Kidopazl", url: "https://worksheet.kidopazl.com/", platform: "WordPress", scope: E2E, industry: "education", about: "Worksheets and learning resources for kids" },

  // Non-profit & civic
  { id: "rana-canada", name: "RANA Canada", url: "https://ranacanada.ca/", platform: "WordPress", scope: E2E, industry: "community", about: "Rajasthani Indo-Canadian community association" },
  { id: "mass-for-awareness", name: "Mass For Awareness", url: "https://massforawareness.com/", platform: "WordPress", scope: FIGMA, industry: "community", about: "Non-profit for regenerative agriculture and conservation" },
  { id: "vote-for-bihar", name: "Vote For Bihar", url: "https://voteforbihar.com/", platform: "WordPress", scope: FIGMA, industry: "community", about: "Civic campaign website" },

  // Agencies, events & studios
  { id: "nebula-agency", name: "Nebula Agency", url: "https://www.nebula-agency.com/", platform: "WordPress", scope: E2E, industry: "agencies", about: "Web3 marketing agency" },
  { id: "pioneer-events", name: "Pioneer Events", url: "https://pioneerevents.in/", platform: "WordPress", scope: E2E, industry: "agencies", about: "Wedding and corporate event planners" },
  { id: "replay-tattoo", name: "Replay Tattoo Studio", url: "https://replaytattoostudio.com/", platform: "WordPress", scope: E2E, industry: "agencies", about: "Tattoo studio" },
];

export const isStore = (p: PortfolioItem) => p.platform !== "WordPress";
export const domainOf = (url: string) => url.replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/$/, "");
export const byIndustry = (id: IndustryId) => portfolio.filter((p) => p.industry === id);
export const industryOf = (id: IndustryId) => industries.find((i) => i.id === id)!;
export const featuredWork = () => portfolio.filter((p) => p.featured);
export const workCountries = ["India", "Canada", "UAE", "South Africa"];
