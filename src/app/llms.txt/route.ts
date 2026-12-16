import { site } from "@/lib/site";
import { services } from "@/lib/services";
import { posts } from "@/lib/posts";
import { locations } from "@/lib/content";
import { industryOf, portfolio } from "@/lib/portfolio";

export const dynamic = "force-static";

/** llms.txt: a plain summary of the site for AI tools (see llmstxt.org). */
export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `ByteVitals serves clients in ${site.markets.join(", ")} and works as a white-label partner for agencies. Contact: ${site.email}.`,
    "",
    "## Services",
    ...services.map((s) => `- [${s.name}](${site.url}/services/${s.slug}): ${s.card}`),
    `- [White-label services for agencies](${site.url}/white-label): Shopify, WordPress, SEO and content delivered under your agency's brand.`,
    "",
    "## Key pages",
    `- [Pricing](${site.url}/pricing)`,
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
