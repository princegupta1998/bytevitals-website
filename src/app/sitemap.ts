import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { services } from "@/lib/services";
import { cases, locations } from "@/lib/content";
import { getCategories, getPosts, isoDate } from "@/lib/blog";
import { portfolio } from "@/lib/portfolio";
import { mediaOf } from "@/lib/work-media";
import { urlFor, hasImage } from "@/sanity/image";

// Refreshed hourly (and on publish) so new posts are discovered quickly.
export const revalidate = 3600;

/** Last real content change to the main pages. Update this when you edit page copy. */
const PAGES_UPDATED = new Date("2026-12-16T00:00:00Z");

type Freq = MetadataRoute.Sitemap[number]["changeFrequency"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, categories] = await Promise.all([getPosts(), getCategories()]);
  const live = posts.filter((p) => !p.noindex);
  const latestPost = live[0] ? new Date(isoDate(live[0].updated || live[0].date)) : PAGES_UPDATED;
  const u = (path: string, priority: number, changeFrequency: Freq = "monthly", lastModified: Date = PAGES_UPDATED, images?: string[]) =>
    ({ url: `${site.url}${path}`, lastModified, changeFrequency, priority, ...(images?.length ? { images: images.map((i) => (i.startsWith("http") ? i : `${site.url}${i}`)) } : {}) });
  // Real project screenshots (not designed previews) for Google Images.
  const workShots = portfolio.map((p) => mediaOf(p.id)).filter((m) => m && !m.concept).map((m) => m!.shot);

  return [
    u("/", 1, "weekly"),
    u("/services", 0.9),
    ...services.map((s) => u(`/services/${s.slug}`, 0.9)),
    u("/white-label", 0.9),
    u("/pricing", 0.8),
    u("/free-audit", 0.8),
    u("/tools", 0.6),
    u("/work", 0.8, "monthly", PAGES_UPDATED, workShots),
    ...cases.filter((c) => !c.sample).map((c) => u(`/work/${c.slug}`, 0.7)),
    u("/blog", 0.8, "weekly", latestPost),
    ...categories.filter((c) => c.count >= 2).map((c) => u(`/blog/category/${c.slug}`, 0.5, "weekly", latestPost)),
    ...live.map((p) => u(`/blog/${p.slug}`, 0.7, "monthly", new Date(isoDate(p.updated || p.date)), [hasImage(p.cover) ? urlFor(p.cover).width(1600).url() : p.coverUrl].filter((x): x is string => !!x))),
    ...locations.map((l) => u(`/locations/${l.slug}`, 0.7)),
    u("/about", 0.6),
    u("/contact", 0.6),
    u("/careers", 0.4),
    u("/privacy", 0.2, "yearly"),
    u("/terms", 0.2, "yearly"),
  ];
}
