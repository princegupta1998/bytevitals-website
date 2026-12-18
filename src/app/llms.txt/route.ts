import { site } from "@/lib/site";
import { services } from "@/lib/services";
import { getPosts } from "@/lib/blog";
import { locations } from "@/lib/content";
import { industryOf, portfolio } from "@/lib/portfolio";

// Rebuilt hourly (and on publish) so new blog posts appear for AI tools.
export const revalidate = 3600;

/** llms.txt: a plain summary of the site for AI tools (see llmstxt.org). */
export async function GET() {
  const posts = (await getPosts()).filter((p) => !p.noindex);
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `Full text of every guide: ${site.url}/llms-full.txt`,
    "",
    `ByteVitals serves clients in ${site.markets.join(", ")} and works as a white-label partner for agencies. Contact: ${site.email}.`,
    "",
    "## Services",
    ...services.map((s) => `- [${s.name}](${site.url}/services/${s.slug}): ${s.card}`),
    `- [White-label services for agencies](${site.url}/white-label): Shopify, WordPress, SEO and content delivered under your agency's brand.`,
    "",
    "## Key pages",
    `- [Pricing](${site.url}/pricing): monthly plans, project prices and website hosting (₹1,500 a year for one small site)`,
    `- [Recommended tools](${site.url}/tools): hosting, store platforms and free tools we recommend`,
    `- [Free website audit](${site.url}/free-audit)`,
    `- [About](${site.url}/about)`,
    `- [Contact](${site.url}/contact)`,
    ...locations.map((l) => `- [${l.name}](${site.url}/locations/${l.slug})`),
    "",
    "## Selected work",
    ...portfolio.map((p) => `- ${p.name}, ${p.about} (${industryOf(p.industry).name}, ${p.platform}): ${p.url}`),
    "",
    "## Guides",
    ...posts.map((p) => `- [${p.title}](${site.url}/blog/${p.slug}): ${p.description}`),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
