import Link from "next/link";
import type { Metadata } from "next";
import { CaseMockup } from "@/components/Mockups";
import FeaturedWork from "@/components/FeaturedWork";
import WorkExplorer from "@/components/WorkExplorer";
import { FinalCta, Head, PageHero } from "@/components/Sections";
import { cases } from "@/lib/content";
import { industries, isStore, portfolio, workCountries } from "@/lib/portfolio";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Work & Portfolio: Websites and Online Stores by Industry",
  description: `${portfolio.length} live websites and online stores for technology, fashion, real estate, healthcare, education and non-profit brands in ${workCountries.join(", ")}, built on WordPress, Shopify and WooCommerce.`,
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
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

      <section className="sec light-sec" data-theme="light" id="case-studies" style={{ paddingTop: 0 }}>
        <div className="c">
          <Head kicker="Case studies" title="How we approach a project" sub="The challenge, what we did and what changed afterwards." />
          <div className="work-grid" data-anim="stagger">
            {cases.map((c) => (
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
          {cases.some((c) => c.sample) && <p className="pnote" style={{ marginTop: 28 }}>Case studies marked as samples are placeholders for layout and will be replaced with detailed write-ups of real client projects.</p>}
        </div>
      </section>
      <FinalCta kind="contact" title="Don't see your industry? We'd love to learn it." sub="Every project starts with understanding your buyers. Tell us about your business and we'll reply within 4 working hours." />
    </>
  );
}
