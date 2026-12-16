import type { Metadata } from "next";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import LeadForm from "@/components/LeadForm";
import { Head, PageHero } from "@/components/Sections";
import { faqSchema, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Free Website, SEO & AI Visibility Audit",
  description: "Get a free video audit of your website or online store in 48 hours: speed, mobile experience, SEO issues, AI search visibility and conversion gaps.",
  path: "/free-audit",
});

const faqs = [
  { q: "Is the audit really free?", a: "Yes. There's no cost and no obligation. If you'd like help fixing what we find, we'll send a separate quote." },
  { q: "What do I receive?", a: "A short screen-recorded video walking through your site, plus a written list of issues ranked by impact." },
  { q: "Which websites can you audit?", a: "Any public website or online store, including Shopify, WooCommerce, WordPress, Wix and custom-built sites." },
];

export default function AuditPage() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <PageHero
        crumbs={[{ name: "Free audit", path: "/free-audit" }]}
        kicker="Free audit"
        title="Find out what's holding your website back"
        sub="Send your URL. Within 48 hours you get a short video and report showing what to fix first, at no cost."
        aside={<LeadForm kind="audit" compact />}
      />
      <section className="sec light-sec" data-theme="light">
        <div className="c">
          <Head kicker="What we check" title="A complete health check for your website" />
          <div className="grid3" data-anim="stagger">
            <div className="tile"><h3>Speed and mobile</h3><p>Load time, Core Web Vitals and how the site feels on a phone.</p></div>
            <div className="tile"><h3>SEO</h3><p>Indexing, titles, structure, technical errors and quick ranking wins.</p></div>
            <div className="tile"><h3>AI visibility</h3><p>How ChatGPT, Gemini and Perplexity describe your brand today.</p></div>
            <div className="tile"><h3>Conversion</h3><p>Calls to action, forms, product pages and checkout friction.</p></div>
            <div className="tile"><h3>Security</h3><p>Outdated software, SSL and common security risks.</p></div>
            <div className="tile"><h3>Content</h3><p>Gaps in pages and articles your buyers are searching for.</p></div>
          </div>
        </div>
      </section>
      <section className="sec light-sec" data-theme="light" style={{ paddingTop: 0 }}>
        <div className="c faq-c"><div><h2 data-anim="lines">Audit questions</h2></div><Faq items={faqs} /></div>
      </section>
    </>
  );
}
