/**
 * One-time import of the built-in guides (src/lib/posts.ts) into Sanity.
 *
 * Run from the project folder, after `npx sanity login`:
 *   npx sanity exec scripts/migrate-posts.ts --with-user-token
 *
 * Safe to run more than once: documents that already exist in Sanity are skipped,
 * so edits made in the CMS are never overwritten.
 */
import { randomBytes } from "node:crypto";
import { getCliClient } from "sanity/cli";
import { posts, type Block } from "../src/lib/posts";
import { services } from "../src/lib/services";

const client = getCliClient({ apiVersion: "2025-10-01" });
const key = () => randomBytes(6).toString("hex");
const slugify = (s: string) => s.toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

const span = (text: string) => ({ _type: "span", _key: key(), text, marks: [] as string[] });
const block = (text: string, style = "normal", listItem?: "bullet" | "number") => ({
  _type: "block",
  _key: key(),
  style,
  markDefs: [],
  children: [span(text)],
  ...(listItem ? { listItem, level: 1 } : {}),
});

function toPortableText(blocks: Block[]): Record<string, unknown>[] {
  return blocks.flatMap((b): Record<string, unknown>[] => {
    switch (b.t) {
      case "p": {
        if (!b.link) return [block(b.text)];
        const link = { _type: "link", _key: key(), href: b.link.href };
        return [{
          ...block(b.text),
          markDefs: [link],
          children: [span(b.text + " "), { ...span(b.link.label), marks: [link._key] }, span(".")],
        }];
      }
      case "h2": return [block(b.text, "h2")];
      case "h3": return [block(b.text, "h3")];
      case "ul": return b.items.map((i) => block(i, "normal", "bullet"));
      case "ol": return b.items.map((i) => block(i, "normal", "number"));
      case "note": return [{ _type: "callout", _key: key(), tone: "tip", text: b.text }];
      case "table": return [{ _type: "table", _key: key(), head: b.head, rows: b.rows.map((cells) => ({ _type: "row", _key: key(), cells })) }];
      case "tool": return [{ _type: "toolCard", _key: key(), tool: b.id }];
    }
  });
}

async function main() {
  const validServices = new Set(services.map((s) => s.slug));
  const authorId = "author-bytevitals-team";
  const tx = client.transaction();

  tx.createIfNotExists({
    _id: authorId,
    _type: "author",
    name: "ByteVitals Team",
    slug: { _type: "slug", current: "bytevitals-team" },
    role: "Development, SEO and content team",
    bio: "The ByteVitals team builds and runs Shopify, WooCommerce and WordPress websites and handles SEO and content for businesses in India, the USA, the UK and the UAE.",
  });

  const categories = [...new Set(posts.map((p) => p.category))];
  for (const title of categories) {
    tx.createIfNotExists({ _id: `category-${slugify(title)}`, _type: "category", title, slug: { _type: "slug", current: slugify(title) } });
  }

  for (const p of posts) {
    tx.createIfNotExists({
      _id: `post-${p.slug}`,
      _type: "post",
      title: p.title,
      slug: { _type: "slug", current: p.slug },
      excerpt: p.description,
      publishedAt: new Date(`${p.date}T09:00:00Z`).toISOString(),
      ...(p.updated ? { updatedAt: new Date(`${p.updated}T09:00:00Z`).toISOString() } : {}),
      category: { _type: "reference", _ref: `category-${slugify(p.category)}` },
      author: { _type: "reference", _ref: authorId },
      relatedServices: p.related.filter((s) => validServices.has(s)),
      body: toPortableText(p.body),
      ...(p.faqs?.length ? { faqs: p.faqs.map((f) => ({ _type: "faq", _key: key(), q: f.q, a: f.a })) } : {}),
    });
  }

  const res = await tx.commit();
  console.log(`Done. ${posts.length} posts, ${categories.length} categories and 1 author checked (${res.results.length} write operations; existing documents were left unchanged).`);
}

main().catch((e) => {
  console.error("Migration failed:", e.message);
  process.exit(1);
});
