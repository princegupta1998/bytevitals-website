import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseMockup } from "@/components/Mockups";
import { FinalCta, Kicker, PageHero } from "@/components/Sections";
import { caseBySlug, cases } from "@/lib/content";
import { services } from "@/lib/services";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = caseBySlug(slug);
  if (!c) return {};
  return pageMeta({ title: `${c.client}: ${c.title}`, description: `${c.summary} Results: ${c.results.map((r) => `${r.value} ${r.label}`).join(", ")}.`, path: `/work/${c.slug}`, noindex: c.sample });
}

export default async function CasePage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const c = caseBySlug(slug);
  if (!c) notFound();
  const svcLinks = c.services.map((n) => services.find((s) => s.name === n)).filter(Boolean);
  return (
    <>
      <PageHero crumbs={[{ name: "Work", path: "/work" }, { name: c.client, path: `/work/${c.slug}` }]} kicker={`${c.industry}, ${c.country}`} title={c.title} sub={c.summary}>
        {c.sample && <span className="sample-banner">Sample project for layout. Replace with a real case study.</span>}
        <div className="results-row">{c.results.map((r) => <div key={r.label}><b>{r.value}</b><span>{r.label}</span></div>)}</div>
      </PageHero>
      <section className="sec light-sec" data-theme="light">
        <div className="c">
          <div className={`case-show wcard ${c.theme === "dark" ? "" : c.theme}`} data-anim="fade"><CaseMockup kind={c.mock} /></div>
          <div className="case-body" style={{ marginTop: 72 }}>
            <div><Kicker>The challenge</Kicker><h2 data-anim="lines">What wasn&apos;t working</h2><p>{c.challenge}</p></div>
            <div><Kicker>What we did</Kicker><h2 data-anim="lines">Our approach</h2><ol>{c.approach.map((a) => <li key={a}>{a}</li>)}</ol></div>
          </div>
          <div className="pricebox" style={{ marginTop: 72 }} data-anim="fade">
            <div><span className="from">The outcome</span><p style={{ color: "#DADDF4", fontSize: 19, maxWidth: "60ch", marginTop: 8 }}>{c.outcome}</p></div>
          </div>
          <div className="bestfor" style={{ marginTop: 28 }}>
            <span style={{ background: "none", border: 0, paddingLeft: 0, fontWeight: 600 }}>Services used:</span>
            {svcLinks.map((s) => s && <Link key={s.slug} href={`/services/${s.slug}`}>{s.name}</Link>)}
          </div>
        </div>
      </section>
      <FinalCta kind="contact" title="Let's plan your project" sub="Share your goals and we'll suggest the right mix of services, with a fixed quote." />
    </>
  );
}
