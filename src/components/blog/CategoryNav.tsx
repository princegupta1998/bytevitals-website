import Link from "next/link";
import type { BlogCategory } from "@/lib/blog";

/** Category links at the top of the blog. */
export default function CategoryNav({ categories, active, total }: { categories: (BlogCategory & { count: number })[]; active?: string; total: number }) {
  if (categories.length < 2) return null;
  return (
    <nav className="cat-nav" aria-label="Blog categories">
      <Link href="/blog" aria-current={!active ? "page" : undefined}>All <b>{total}</b></Link>
      {categories.map((c) => (
        <Link key={c.slug} href={`/blog/category/${c.slug}`} aria-current={active === c.slug ? "page" : undefined}>{c.title} <b>{c.count}</b></Link>
      ))}
    </nav>
  );
}
