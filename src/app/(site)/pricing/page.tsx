import Link from "next/link";
import type { Metadata } from "next";
import Faq from "@/components/Faq";
import Plans from "@/components/Plans";
import JsonLd from "@/components/JsonLd";
import { FinalCta, Head, Kicker, PageHero } from "@/components/Sections";
import { hostingPlan, models, plans, pricingFaqs } from "@/lib/content";
import { services } from "@/lib/services";
import { faqSchema, offerCatalogSchema, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Pricing: Website, Shopify, SEO & Monthly Plans",
  description: "Clear prices: websites from ₹10,000, Shopify stores from ₹15,000 and care plans from ₹2,999 a month and hosting from ₹1,500 a year. Fixed quotes, no hidden fees.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <>
      <JsonLd data={[faqSchema(pricingFaqs), offerCatalogSchema([...plans, hostingPlan])]} />
      <PageHero crumbs={[{ name: "Pricing", path: "/pricing" }]} kicker="Pricing" title="Clear prices. No surprises." sub="Fixed quotes for projects and simple monthly plans for ongoing work. Prices shown in USD and INR." />
      <section className="sec light-sec" data-theme="light">
        <div className="c">
          <Head kicker="Engagement models" title="Ways to work with us" />
          <div className="models" data-anim="stagger">
            {models.map((m) => <div className="model" key={m.title}><small className={m.once ? "once" : undefined}>{m.tag}</small><h3>{m.title}</h3><p>{m.text}</p></div>)}
          </div>
          <Plans />
        </div>
      </section>
      <section className="sec light-sec" data-theme="light" style={{ paddingTop: 0 }}>
        <div className="c">
          <Head kicker="Projects" title="Project starting prices" sub="Every project gets a fixed quote after a short discovery call." />
          <div className="table-wrap" data-anim="fade">
            <table className="ptable">
              <thead><tr><th>Service</th><th>From (USD)</th><th>From (INR)</th><th>Notes</th></tr></thead>
              <tbody>
                {services.map((s) => (
                  <tr key={s.slug}><td><Link href={`/services/${s.slug}`}>{s.name}</Link></td><td>{s.price.usd}</td><td>{s.price.inr}</td><td>{s.price.note}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="sec light-sec" data-theme="light" style={{ paddingTop: 0 }}>
        <div className="c faq-c">
          <div><Kicker>FAQ</Kicker><h2 data-anim="lines">Pricing questions</h2></div>
          <Faq items={pricingFaqs} />
        </div>
      </section>
      <FinalCta kind="contact" title="Get a fixed quote for your project" sub="Tell us what you need. You'll get a clear quote with no hidden fees." />
    </>
  );
}
