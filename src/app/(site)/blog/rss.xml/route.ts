import { site } from "@/lib/site";
import { getPosts, isoDate } from "@/lib/blog";

// RSS feed for readers, newsletters and aggregators.
export const revalidate = 3600;

const x = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function GET() {
  const list = (await getPosts()).filter((p) => !p.noindex).slice(0, 50);
  const items = list
    .map((p) => `    <item>
      <title>${x(p.title)}</title>
      <link>${site.url}/blog/${p.slug}</link>
      <guid isPermaLink="true">${site.url}/blog/${p.slug}</guid>
      <pubDate>${new Date(isoDate(p.date)).toUTCString()}</pubDate>
      <category>${x(p.category.title)}</category>
      <dc:creator>${x(p.author.name)}</dc:creator>
      <description>${x(p.description)}</description>
    </item>`)
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${x(site.name)} Blog</title>
    <link>${site.url}/blog</link>
    <description>Guides on Shopify, WooCommerce, SEO, AI search and growing an online business.</description>
    <language>en</language>
    <atom:link href="${site.url}/blog/rss.xml" rel="self" type="application/rss+xml" />
    ${list[0] ? `<lastBuildDate>${new Date(isoDate(list[0].updated || list[0].date)).toUTCString()}</lastBuildDate>` : ""}
${items}
  </channel>
</rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
