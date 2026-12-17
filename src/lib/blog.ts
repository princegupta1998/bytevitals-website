import type { PortableTextBlock } from "next-sanity";
import { sanityFetch } from "@/sanity/client";
import type { SanityImage } from "@/sanity/image";
import { posts as localPosts, type Block } from "./posts";
import { site } from "./site";

/**
 * Blog data layer. Posts come from Sanity (the CMS). Built-in posts from
 * lib/posts.ts are shown too, unless a Sanity post has the same slug, so the
 * blog is never empty while you migrate. Without Sanity configured, only the
 * built-in posts are used.
 */

export type BlogAuthor = { name: string; slug?: string; role?: string; bio?: string; image?: SanityImage | null; linkedin?: string };
export type BlogCategory = { title: string; slug: string; description?: string };
export type Heading = { id: string; text: string };

export type BlogPost = {
  source: "sanity" | "local";
  slug: string;
  title: string;
  description: string;
  category: BlogCategory;
  date: string;
  updated?: string;
  readMins: number;
  author: BlogAuthor;
  related: string[];
  cover?: SanityImage | null;
  /** Static cover image (built-in posts). */
  coverUrl?: string;
  coverAlt?: string;
  summary?: string[];
  faqs?: { q: string; a: string }[];
  seoTitle?: string;
  seoDescription?: string;
  ogImage?: SanityImage | null;
  noindex?: boolean;
};

export type BlogPostFull = BlogPost & {
  headings: Heading[];
  body: { kind: "local"; blocks: Block[] } | { kind: "pt"; value: PortableTextBlock[] };
};

export const slugify = (s: string) =>
  s.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);

const WPM = 220;
const minsFor = (words: number) => Math.max(1, Math.round(words / WPM));
const defaultAuthor: BlogAuthor = { name: `${site.name} Team`, role: "Development, SEO and content team" };

/* ---------------- built-in posts ---------------- */

function fromLocal(p: (typeof localPosts)[number]): BlogPostFull {
  const blocks = p.body;
  const headings = blocks.filter((b): b is Extract<Block, { t: "h2" }> => b.t === "h2").map((b) => ({ id: slugify(b.text), text: b.text }));
  return {
    source: "local",
    slug: p.slug,
    title: p.title,
    description: p.description,
    category: { title: p.category, slug: slugify(p.category) },
    date: p.date,
    updated: p.updated,
    readMins: p.readMins,
    author: p.author.startsWith(site.name) ? defaultAuthor : { name: p.author },
    related: p.related,
    faqs: p.faqs,
    seoTitle: p.seoTitle,
    seoDescription: p.seoDescription,
    coverUrl: p.cover,
    coverAlt: p.coverAlt,
    headings,
    body: { kind: "local", blocks },
  };
}

/* ---------------- Sanity ---------------- */

const imageProjection = `{..., asset->{_id, url, metadata{dimensions, lqip}}}`;
const listProjection = `
  "slug": slug.current,
  title,
  "description": excerpt,
  "date": publishedAt,
  "updated": updatedAt,
  "category": category->{title, "slug": slug.current, description},
  "author": author->{name, "slug": slug.current, role, bio, linkedin, "image": image${imageProjection}},
  "related": coalesce(relatedServices, []),
  "cover": coverImage${imageProjection},
  summary,
  "faqs": faqs[]{q, a},
  "seoTitle": seo.metaTitle,
  "seoDescription": seo.metaDescription,
  "ogImage": seo.ogImage${imageProjection},
  "noindex": coalesce(seo.noindex, false),
  "words": length(string::split(pt::text(body), " "))
`;
const published = `_type == "post" && defined(slug.current) && defined(publishedAt) && publishedAt <= now()`;
const LIST_QUERY = `*[${published}] | order(publishedAt desc) { ${listProjection} }`;
const POST_QUERY = `*[${published} && slug.current == $slug][0] {
  ${listProjection},
  "body": body[]{
    ...,
    _type == "image" => ${imageProjection}
  }
}`;

type SanityListRow = Omit<BlogPost, "source" | "readMins" | "category" | "author"> & {
  category?: BlogCategory | null;
  author?: BlogAuthor | null;
  words?: number | null;
};
type SanityPostRow = SanityListRow & { body?: PortableTextBlock[] | null };

const fromSanity = (r: SanityListRow): BlogPost => ({
  source: "sanity",
  slug: r.slug,
  title: r.title,
  description: r.description || "",
  category: r.category?.slug ? r.category : { title: "Guides", slug: "guides" },
  date: r.date,
  updated: r.updated || undefined,
  readMins: minsFor(r.words || 0),
  author: r.author?.name ? r.author : defaultAuthor,
  related: r.related || [],
  cover: r.cover,
  summary: r.summary?.filter(Boolean),
  faqs: r.faqs?.filter((f) => f?.q && f?.a),
  seoTitle: r.seoTitle || undefined,
  seoDescription: r.seoDescription || undefined,
  ogImage: r.ogImage,
  noindex: !!r.noindex,
});

type PTSpan = { _type: string; text?: string };
export const ptText = (b: PortableTextBlock) => ((b.children as PTSpan[] | undefined) || []).map((c) => c.text || "").join("");

/** Unique heading ids, shared by the table of contents and the rendered headings. */
export function headingIds(blocks: PortableTextBlock[]): Map<string, string> {
  const ids = new Map<string, string>();
  const used = new Map<string, number>();
  for (const b of blocks) {
    if (b._type !== "block" || (b.style !== "h2" && b.style !== "h3")) continue;
    const base = slugify(ptText(b)) || "section";
    const n = used.get(base) || 0;
    used.set(base, n + 1);
    ids.set(b._key as string, n ? `${base}-${n + 1}` : base);
  }
  return ids;
}

/* ---------------- public API ---------------- */

const byDateDesc = (a: BlogPost, b: BlogPost) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0);

export async function getPosts(): Promise<BlogPost[]> {
  const rows = (await sanityFetch<SanityListRow[]>(LIST_QUERY)) || [];
  const cms = rows.filter((r) => r?.slug && r?.title).map(fromSanity);
  const taken = new Set(cms.map((p) => p.slug));
  const builtIn = localPosts.filter((p) => !taken.has(p.slug)).map(fromLocal);
  return [...cms, ...builtIn].sort(byDateDesc);
}

export async function getPost(slug: string): Promise<BlogPostFull | null> {
  const row = await sanityFetch<SanityPostRow | null>(POST_QUERY, { slug });
  if (row?.slug && row.title) {
    const value = (row.body || []).filter(Boolean);
    const ids = headingIds(value);
    const headings = value
      .filter((b) => b._type === "block" && b.style === "h2")
      .map((b) => ({ id: ids.get(b._key as string) || slugify(ptText(b)), text: ptText(b) }))
      .filter((h) => h.text);
    return { ...fromSanity(row), headings, body: { kind: "pt", value } };
  }
  const local = localPosts.find((p) => p.slug === slug);
  return local ? fromLocal(local) : null;
}

export async function getCategories(): Promise<(BlogCategory & { count: number })[]> {
  const all = await getPosts();
  const map = new Map<string, BlogCategory & { count: number }>();
  for (const p of all) {
    const c = map.get(p.category.slug);
    if (c) c.count++;
    else map.set(p.category.slug, { ...p.category, count: 1 });
  }
  return [...map.values()].sort((a, b) => b.count - a.count || a.title.localeCompare(b.title));
}

export const formatDate = (d: string, month: "short" | "long" = "long") =>
  new Date(d.length === 10 ? `${d}T00:00:00Z` : d).toLocaleDateString("en-GB", { day: "numeric", month, year: "numeric", timeZone: "UTC" });

export const isoDate = (d: string) => (d.length === 10 ? `${d}T00:00:00Z` : d);
