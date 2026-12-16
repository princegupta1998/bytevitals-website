import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { FinalCta, PageHero } from "@/components/Sections";
import { postBySlug, posts, sortedPosts, type Block } from "@/lib/posts";
import { serviceBySlug } from "@/lib/services";
import { articleSchema, faqSchema, pageMeta } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) return {};
  const m = pageMeta({ title: p.title, description: p.description, path: `/blog/${p.slug}`, type: "article" });
  return { ...m, openGraph: { ...m.openGraph, type: "article", publishedTime: p.date, modifiedTime: p.updated || p.date } };
}

const fmt = (d: string) => new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

function Render({ b }: { b: Block }) {
  switch (b.t) {
    case "p": return <p>{b.text}</p>;
    case "h2": return <h2>{b.text}</h2>;
    case "h3": return <h3>{b.text}</h3>;
    case "ul": return <ul>{b.items.map((i) => <li key={i}>{i}</li>)}</ul>;
    case "ol": return <ol>{b.items.map((i) => <li key={i}>{i}</li>)}</ol>;
    case "note": return <p className="note">{b.text}</p>;
    case "table":
      return (
        <div className="table-wrap">
          <table>
            <thead><tr>{b.head.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
            <tbody>{b.rows.map((r, i) => <tr key={i}>{r.map((c, j) => (j === 0 ? <th key={j} scope="row" style={{ background: "var(--bone)", color: "var(--void)" }}>{c}</th> : <td key={j}>{c}</td>))}</tr>)}</tbody>
          </table>
        </div>
      );
  }
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) notFound();
  const related = p.related.map(serviceBySlug).filter((s): s is NonNullable<typeof s> => !!s);
  const more = sortedPosts().filter((x) => x.slug !== p.slug).slice(0, 3);
  const schema: object[] = [articleSchema({ title: p.title, description: p.description, path: `/blog/${p.slug}`, date: p.date, updated: p.updated, author: p.author })];
  if (p.faqs) schema.push(faqSchema(p.faqs));
  return (
    <>
      <JsonLd data={schema} />
      <PageHero crumbs={[{ name: "Blog", path: "/blog" }, { name: p.category, path: `/blog/${p.slug}` }]} kicker={p.category} title={p.title} sub={p.description}>
        <div className="meta-row"><span>By {p.author}</span><time dateTime={p.date}>{fmt(p.date)}</time><span>{p.readMins} min read</span></div>
      </PageHero>
      <section className="sec light-sec" data-theme="light">
        <div className="c article">
          <article className="prose">
            {p.body.map((b, i) => <Render key={i} b={b} />)}
            {p.faqs && (
              <>
                <h2>Frequently asked questions</h2>
                <Faq items={p.faqs} firstOpen={false} />
              </>
            )}
          </article>
          <aside className="aside" aria-label="Related">
            {related.map((s) => (
              <div className="tile" key={s.slug}>
                <h3>{s.name}</h3>
                <p>{s.card}</p>
                <Link href={`/services/${s.slug}`} className="btn b-dark" style={{ height: 44, fontSize: 14 }}><span className="fill" />Learn more</Link>
              </div>
            ))}
            <div className="tile" style={{ background: "var(--void)", color: "#fff", borderColor: "var(--void)" }}>
              <h3>Free website audit</h3>
              <p style={{ color: "var(--fog)" }}>Speed, SEO and AI visibility, reviewed in 48 hours.</p>
              <Link href="/free-audit" className="btn b-volt" style={{ height: 44, fontSize: 14 }}><span className="fill" />Request audit</Link>
            </div>
          </aside>
        </div>
      </section>
      <section className="sec light-sec" data-theme="light" style={{ paddingTop: 0 }}>
        <div className="c">
          <h2 style={{ fontSize: 28, marginBottom: 24 }}>More guides</h2>
          <div className="related">
            {more.map((m) => <Link key={m.slug} href={`/blog/${m.slug}`} className="rel"><b>{m.title}</b><span>{m.description}</span><i>Read guide</i></Link>)}
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
