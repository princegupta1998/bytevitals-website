import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FinalCta, PageHero } from "@/components/Sections";
import JsonLd from "@/components/JsonLd";
import PostCard from "@/components/blog/PostCard";
import CategoryNav from "@/components/blog/CategoryNav";
import { getCategories, getPosts } from "@/lib/blog";
import { blogSchema, pageMeta } from "@/lib/seo";

export async function generateStaticParams() {
  return (await getCategories()).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/category/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const cat = (await getCategories()).find((c) => c.slug === slug);
  if (!cat) return {};
  return pageMeta({
    title: `${cat.title} Guides`,
    description: cat.description || `Practical ${cat.title.toLowerCase()} guides from the ByteVitals team: ${cat.count} article${cat.count === 1 ? "" : "s"} on building, running and growing your online business.`,
    path: `/blog/category/${cat.slug}`,
    // Thin category pages (one post) stay out of Google until they grow.
    noindex: cat.count < 2,
  });
}

export default async function CategoryPage({ params }: PageProps<"/blog/category/[slug]">) {
  const { slug } = await params;
  const [all, categories] = await Promise.all([getPosts(), getCategories()]);
  const cat = categories.find((c) => c.slug === slug);
  if (!cat) notFound();
  const list = all.filter((p) => p.category.slug === slug);
  const crumbs = [{ name: "Blog", path: "/blog" }, { name: cat.title, path: `/blog/category/${cat.slug}` }];
  return (
    <>
      <JsonLd data={blogSchema(list, `/blog/category/${cat.slug}`, `${cat.title} guides`)} />
      <PageHero crumbs={crumbs} kicker="Blog category" title={`${cat.title} guides`} sub={cat.description || `Everything we've written about ${cat.title.toLowerCase()}.`} />
      <section className="sec light-sec" data-theme="light">
        <div className="c">
          <CategoryNav categories={categories} active={cat.slug} total={all.length} />
          <div className="posts" data-anim="stagger">
            {list.map((p, i) => <PostCard key={p.slug} post={p} index={i} />)}
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
