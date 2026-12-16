import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { services } from "@/lib/services";
import { cases, locations } from "@/lib/content";
import { posts } from "@/lib/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const u = (path: string, priority: number, changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "monthly", lastModified: Date = now) => ({ url: `${site.url}${path}`, lastModified, changeFrequency, priority });
  return [
    u("/", 1, "weekly"),
    u("/services", 0.9),
    ...services.map((s) => u(`/services/${s.slug}`, 0.9)),
    u("/white-label", 0.9),
    u("/pricing", 0.8),
    u("/free-audit", 0.8),
    u("/work", 0.7),
    ...cases.filter((c) => !c.sample).map((c) => u(`/work/${c.slug}`, 0.7)),
    u("/blog", 0.7, "weekly"),
    ...posts.map((p) => u(`/blog/${p.slug}`, 0.7, "monthly", new Date(p.updated || p.date))),
    ...locations.map((l) => u(`/locations/${l.slug}`, 0.7)),
    u("/about", 0.6),
    u("/contact", 0.6),
    u("/careers", 0.4),
    u("/privacy", 0.2, "yearly"),
    u("/terms", 0.2, "yearly"),
  ];
}
