import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { FinalCta, PageHero } from "@/components/Sections";
import PostBody from "@/components/blog/PostBody";
import PostCard from "@/components/blog/PostCard";
import SanityImg from "@/components/blog/SanityImg";
import { formatDate, getPost, getPosts, type BlogPostFull } from "@/lib/blog";
import { serviceBySlug } from "@/lib/services";
import { articleSchema, faqSchema, ogImageUrl, pageMeta } from "@/lib/seo";
import { hasImage, urlFor } from "@/sanity/image";

// New posts published in the CMS are rendered on first visit, then cached.
export const dynamicParams = true;

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}

/** Social image: the SEO image, else the cover, else a generated branded card. */
function shareImage(p: BlogPostFull) {
  const img = hasImage(p.ogImage) ? p.ogImage : hasImage(p.cover) ? p.cover : null;
  if (img) return { url: urlFor(img).width(1200).height(630).fit("crop").url(), width: 1200, height: 630, alt: p.title };
  if (p.coverUrl) return { url: p.coverUrl, width: 1600, height: 900, alt: p.coverAlt || p.title };
  return { url: ogImageUrl({ title: p.title, kicker: p.category.title }), width: 1200, height: 630, alt: p.title };
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = await getPost(slug);
  if (!p) return {};
  const image = shareImage(p);
  const m = pageMeta({
    title: p.seoTitle || p.title,
    description: p.seoDescription || p.description,
    path: `/blog/${p.slug}`,
    type: "article",
    noindex: p.noindex,
    image,
  });
  return {
    ...m,
    authors: [{ name: p.author.name, url: p.author.linkedin }],
    openGraph: {
      ...m.openGraph,
      type: "article",
      publishedTime: p.date,
      modifiedTime: p.updated || p.date,
      section: p.category.title,
      authors: [p.author.name],
    },
  };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const p = await getPost(slug);
  if (!p) notFound();

  const all = await getPosts();
  const others = all.filter((x) => x.slug !== p.slug && !x.noindex);
  const more = [...others.filter((x) => x.category.slug === p.category.slug), ...others.filter((x) => x.category.slug !== p.category.slug)].slice(0, 3);
  const related = p.related.map(serviceBySlug).filter((s): s is NonNullable<typeof s> => !!s);
  const image = shareImage(p);
  const showToc = p.headings.length >= 3;

  const schema: object[] = [
    articleSchema({
      title: p.title,
      description: p.seoDescription || p.description,
      path: `/blog/${p.slug}`,
      date: p.date,
      updated: p.updated,
      author: p.author,
      image: image.url,
      section: p.category.title,
    }),
  ];
  if (p.faqs?.length) schema.push(faqSchema(p.faqs));

  return (
    <>
      <JsonLd data={schema} />
      <PageHero
        crumbs={[{ name: "Blog", path: "/blog" }, { name: p.category.title, path: `/blog/category/${p.category.slug}` }, { name: p.title, path: `/blog/${p.slug}` }]}
        kicker={p.category.title}
        title={p.title}
        sub={p.description}
      >
        <div className="meta-row">
          <span>By {p.author.name}{p.author.role ? `, ${p.author.role}` : ""}</span>
          <span>Published <time dateTime={p.date}>{formatDate(p.date)}</time></span>
          {p.updated && p.updated.slice(0, 10) !== p.date.slice(0, 10) && <span>Updated <time dateTime={p.updated}>{formatDate(p.updated)}</time></span>}
          <span>{p.readMins} min read</span>
        </div>
      </PageHero>

      <section className="sec light-sec post-sec" data-theme="light">
        <div className="c article">
          <article className="prose">
            {hasImage(p.cover) && (
              <figure className="post-cover">
                <SanityImg image={p.cover} alt={p.cover.alt} aspect={16 / 9} priority sizes="(max-width: 900px) 100vw, 760px" />
              </figure>
            )}

            {!hasImage(p.cover) && p.coverUrl && (
              <figure className="post-cover">
                <Image src={p.coverUrl} width={1600} height={900} alt={p.coverAlt || ""} priority sizes="(max-width: 900px) 100vw, 760px" />
              </figure>
            )}

            {p.summary && p.summary.length > 0 && (
              <section className="takeaways" aria-labelledby="takeaways-h">
                <h2 id="takeaways-h">Key takeaways</h2>
                <ul>{p.summary.map((s) => <li key={s}>{s}</li>)}</ul>
              </section>
            )}

            {showToc && (
              <details className="toc toc-mobile">
                <summary>On this page</summary>
                <ol>{p.headings.map((h) => <li key={h.id}><a href={`#${h.id}`}>{h.text}</a></li>)}</ol>
              </details>
            )}

            <PostBody post={p} />

            {p.faqs && p.faqs.length > 0 && (
              <>
                <h2 id="faq">Frequently asked questions</h2>
                <Faq items={p.faqs} firstOpen={false} />
              </>
            )}

            <div className="author-box">
              {hasImage(p.author.image) ? (
                <SanityImg image={p.author.image} alt={p.author.name} aspect={1} sizes="64px" className="author-img" />
              ) : (
                <div className="author-img author-initial" aria-hidden="true">{p.author.name.charAt(0)}</div>
              )}
              <div>
                <p className="author-name">Written by {p.author.name}</p>
                {p.author.role && <p className="author-role">{p.author.role}</p>}
                <p className="author-bio">{p.author.bio || "The ByteVitals team builds and runs Shopify, WooCommerce and WordPress websites and handles SEO and content for businesses in India, the USA, the UK and the UAE."}</p>
                {p.author.linkedin && <a href={p.author.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn<span className="sr-only"> (opens in a new tab)</span></a>}
              </div>
            </div>
          </article>

          <aside className="aside" aria-label="On this page and related services">
            {showToc && (
              <nav className="toc toc-desktop" aria-label="On this page">
                <p>On this page</p>
                <ol>{p.headings.map((h) => <li key={h.id}><a href={`#${h.id}`}>{h.text}</a></li>)}</ol>
              </nav>
            )}
            {related.slice(0, 2).map((s) => (
              <div className="tile" key={s.slug}>
                <h2 className="tile-h">{s.name}</h2>
                <p>{s.card}</p>
                <Link href={`/services/${s.slug}`} className="btn b-dark" style={{ height: 44, fontSize: 14 }}><span className="fill" />Explore {s.name}</Link>
              </div>
            ))}
            <div className="tile" style={{ background: "var(--void)", color: "#fff", borderColor: "var(--void)" }}>
              <h2 className="tile-h">Free website audit</h2>
              <p style={{ color: "#C5C8E6" }}>Speed, SEO and AI visibility, reviewed in 48 hours.</p>
              <Link href="/free-audit" className="btn b-volt" style={{ height: 44, fontSize: 14 }}><span className="fill" />Request audit</Link>
            </div>
          </aside>
        </div>
      </section>

      {more.length > 0 && (
        <section className="sec light-sec" data-theme="light" style={{ paddingTop: 0 }}>
          <div className="c">
            <h2 style={{ fontSize: 28, marginBottom: 24 }}>Keep reading</h2>
            <div className="posts">
              {more.map((m, i) => <PostCard key={m.slug} post={m} index={i + 1} headingLevel="h3" />)}
            </div>
          </div>
        </section>
      )}
      <FinalCta />
    </>
  );
}
