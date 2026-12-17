import Link from "next/link";
import type { Metadata } from "next";
import { CaseMockup } from "@/components/Mockups";
import FeaturedWork from "@/components/FeaturedWork";
import WorkExplorer from "@/components/WorkExplorer";
import { FinalCta, Head, PageHero } from "@/components/Sections";
import { cases } from "@/lib/content";

/** Case-study write-ups appear here once real ones are added (sample entries stay hidden). */
const realCases = cases.filter((c) => !c.sample);
import { industries, industryOf, isStore, portfolio, workCountries } from "@/lib/portfolio";
import { pageMeta, portfolioSchema } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { mediaOf } from "@/lib/work-media";

export const metadata: Metadata = pageMeta({
  title: "Portfolio: Websites & Online Stores by Industry",
  description: `${portfolio.length} live websites and online stores for tech, fashion, real estate, healthcare and education brands, built on WordPress, Shopify and WooCommerce.`,
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <JsonLd data={portfolioSchema(portfolio.map((p) => ({ name: p.name, url: p.url, about: p.about, platform: p.platform, industry: industryOf(p.industry).name, image: mediaOf(p.id)?.concept ? undefined : mediaOf(p.id)?.shot })))} />
      <PageHero
        crumbs={[{ name: "Work", path: "/work" }]}
        kicker="Work"
        title="Websites and stores for every kind of business"
        sub={`${portfolio.length} live projects across ${industries.length} industries, from SaaS companies and fashion labels to fertility clinics and community groups.`}
        aside={
          <div className="facts">
            <div className="fact"><small>Live projects</small><b>{portfolio.length}</b></div>
            <div className="fact"><small>Industries</small><b>{industries.length}</b></div>
            <div className="fact"><small>Online stores</small><b>{portfolio.filter(isStore).length}</b></div>
            <div className="fact"><small>Clients in</small><b style={{ fontSize: 17 }}>{workCountries.join(", ")}</b></div>
          </div>
        }
      >
        <div className="industry-chips">
          {industries.map((i) => <a key={i.id} href={`#ind-${i.id}`}>{i.name}</a>)}
        </div>
      </PageHero>

      <section className="sec light-sec" data-theme="light">
        <div className="c">
          <Head kicker="Featured" title="A few projects we're proud of" sub="Click any project to visit the live website." />
          <FeaturedWork />
          <Head kicker="By industry" title="Every project, grouped by industry" sub="Each industry has different buyers and different goals. Here's what we've built in each." />
          <WorkExplorer />
        </div>
      </section>

      {realCases.length > 0 && (
      <section className="sec light-sec" data-theme="light" id="case-studies" style={{ paddingTop: 0 }}>
        <div className="c">
          <Head kicker="Case studies" title="How we approach a project" sub="The challenge, what we did and what changed afterwards." />
          <div className="work-grid" data-anim="stagger">
            {realCases.map((c) => (
              <Link key={c.slug} href={`/work/${c.slug}`} className={`wcard ${c.theme === "dark" ? "" : c.theme}`} data-cursor="View">
                <CaseMockup kind={c.mock} />
                <div className="ci">
                  <div className="ctags">{c.services.slice(0, 2).map((t) => <span key={t}>{t}</span>)}<span>{c.country}</span></div>
                  <h3>{c.title}</h3>
                  <div className="cres">{c.results.map((r) => <div key={r.label}><b>{r.value}</b><span>{r.label}</span></div>)}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      )}
      <FinalCta kind="contact" title="Don't see your industry? We'd love to learn it." sub="Every project starts with understanding your buyers. Tell us about your business and we'll reply within 4 working hours." />
    </>
  );
}
