import type { Metadata } from "next";
import { FinalCta, PageHero } from "@/components/Sections";
import JsonLd from "@/components/JsonLd";
import PostCard from "@/components/blog/PostCard";
import CategoryNav from "@/components/blog/CategoryNav";
import { getCategories, getPosts } from "@/lib/blog";
import { blogSchema, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Blog: Shopify, SEO & AI Search Guides",
  description: "Practical guides on Shopify, WooCommerce, SEO, AI search optimization (GEO), website maintenance and growing an online business, from the ByteVitals team.",
  path: "/blog",
});

export default async function BlogPage() {
  const [list, categories] = await Promise.all([getPosts(), getCategories()]);
  const visible = list.filter((p) => !p.noindex);
  return (
    <>
      <JsonLd data={blogSchema(visible)} />
      <PageHero crumbs={[{ name: "Blog", path: "/blog" }]} kicker="Blog" title="Guides to build, run and grow your online business" sub="Plain-English advice on e-commerce, SEO, AI search and websites, from the team that does the work every day." />
      <section className="sec light-sec" data-theme="light">
        <div className="c">
          <CategoryNav categories={categories} total={list.length} />
          {list.length ? (
            <div className="posts" data-anim="stagger">
              {list.map((p, i) => <PostCard key={p.slug} post={p} index={i} feature={i === 0} />)}
            </div>
          ) : (
            <p className="pnote">New guides are on the way. In the meantime, <a href="/free-audit">get a free website audit</a>.</p>
          )}
        </div>
      </section>
      <FinalCta />
    </>
  );
}
