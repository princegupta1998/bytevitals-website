import Link from "next/link";
import type { Metadata } from "next";
import { FinalCta, PageHero } from "@/components/Sections";
import { sortedPosts } from "@/lib/posts";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Blog: Shopify, SEO, AI Search & Web Development Guides",
  description: "Practical guides on Shopify, WooCommerce, SEO, AI search optimization (GEO), website maintenance and growing an online business.",
  path: "/blog",
});

const fmt = (d: string) => new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export default function BlogPage() {
  const list = sortedPosts();
  return (
    <>
      <PageHero crumbs={[{ name: "Blog", path: "/blog" }]} kicker="Blog" title="Guides to build, run and grow your online business" sub="Plain-English advice on e-commerce, SEO, AI search and websites, from the team that does the work every day." />
      <section className="sec light-sec" data-theme="light">
        <div className="c">
          <div className="posts" data-anim="stagger">
            {list.map((p, i) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className={`post${i === 0 ? " feature" : ""}`}>
                <div className={`cover cover-${(i % 5) + 1}`}><div className="cover-px" /><span>{p.category}</span></div>
                <div className="pb">
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  <small><time dateTime={p.date}>{fmt(p.date)}</time> · {p.readMins} min read</small>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
