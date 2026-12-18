import Link from "next/link";
import type { Metadata } from "next";
import ToolCard from "@/components/ToolCard";
import JsonLd from "@/components/JsonLd";
import { FinalCta, PageHero } from "@/components/Sections";
import { toolCategories, tools } from "@/lib/tools";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Recommended Tools: Hosting, Store Platforms & Free SEO Tools",
  description: "The hosting, store platforms and free tools we use and recommend for small business websites and online stores, with honest notes on who each one suits.",
  path: "/tools",
});

const listSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Recommended tools for websites and online stores",
  url: `${site.url}/tools`,
  itemListElement: tools.filter((t) => !t.internal).map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, url: t.url })),
};

export default function ToolsPage() {
  return (
    <>
      <JsonLd data={listSchema} />
      <PageHero
        crumbs={[{ name: "Recommended tools", path: "/tools" }]}
        kicker="Recommended tools"
        title="The tools we use and recommend"
        sub="Hosting, store platforms and free tools we trust on client projects, with honest notes on who each one is right for."
      />
      <section className="sec light-sec" data-theme="light" style={{ paddingTop: "clamp(48px, 6vw, 80px)" }}>
        <div className="c">
          <aside className="disclosure" aria-label="Affiliate disclosure">
            <p><b>How we make money from this page:</b> some links are affiliate or referral links. If you buy through them, we may earn a reward at no extra cost to you, and some give you a discount. It never changes what we recommend, and we only list tools we use on real projects. Affiliate links are labelled.</p>
          </aside>
          <nav className="tool-jump" aria-label="Tool categories">
            {toolCategories.map((c) => <a key={c.id} href={`#${c.id}`}>{c.title}</a>)}
          </nav>
          {toolCategories.map((c) => {
            const list = tools.filter((t) => t.category === c.id).sort((a, b) => Number(!!b.pick) - Number(!!a.pick));
            if (!list.length) return null;
            return (
              <section key={c.id} id={c.id} className="tool-sec" aria-labelledby={`${c.id}-h`}>
                <div className="tool-sec-head">
                  <h2 id={`${c.id}-h`}>{c.title}</h2>
                  <p className="sub">{c.sub}</p>
                </div>
                <div className="tool-grid">{list.map((t) => <ToolCard key={t.id} t={t} />)}</div>
              </section>
            );
          })}
          <p className="pnote" style={{ marginTop: 40 }}>
            Not sure what you need? <Link href="/contact" style={{ color: "var(--volt)", textDecoration: "underline" }}>Ask us</Link> and we&apos;ll tell you honestly, even if the answer is a free tool.
          </p>
        </div>
      </section>
      <FinalCta kind="contact" title="Want us to set it all up?" sub="Hosting, domain, email, Search Console and analytics, configured properly from day one." />
    </>
  );
}
