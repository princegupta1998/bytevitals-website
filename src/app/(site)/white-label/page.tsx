import Link from "next/link";
import type { Metadata } from "next";
import Icon from "@/components/Icon";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { FinalCta, Head, HeroButtons, Kicker, PageHero } from "@/components/Sections";
import { agencyFaqs } from "@/lib/content";
import { faqSchema, pageMeta, serviceSchema } from "@/lib/seo";
import { domainOf, portfolio } from "@/lib/portfolio";
import { ClientLogo } from "@/components/Logos";

/** Projects delivered for clients outside India, plus agency work. */
const intl = ["tripod-global", "meed-metals", "rana-canada", "sanctuaire-exotique", "kefilwe-tsela", "nebula-agency"].map((id) => portfolio.find((p) => p.id === id)!);

export const metadata: Metadata = pageMeta({
  title: "White-Label Web Development & SEO for Agencies",
  description: "White-label Shopify, WordPress, SEO and content for agencies in the USA, UK, Australia and UAE. NDA first, your branding, daily updates.",
  path: "/white-label",
});

const offers = [
  { icon: "cart", title: "White-label Shopify", text: "Store builds, theme customization, migrations and ongoing store management delivered under your brand." },
  { icon: "code", title: "White-label WordPress", text: "Elementor and custom WordPress builds, WooCommerce stores, landing pages and maintenance." },
  { icon: "search", title: "White-label SEO", text: "Audits, on-page optimization, content, link building and branded monthly reports for your clients." },
  { icon: "pen", title: "White-label content", text: "Human-written blog posts, website copy and product descriptions, edited and ready to publish." },
  { icon: "shield", title: "Care and maintenance", text: "Updates, backups, monitoring and small edits for your clients' websites, every month." },
  { icon: "ai", title: "Custom development", text: "Next.js builds, integrations, automations and custom features for complex client projects." },
];

const promises = [
  { icon: "shield", title: "NDA before we start", text: "Signed before any work. We never contact your clients, and your client list stays private." },
  { icon: "brand", title: "Your brand on everything", text: "Reports, documents, staging links and handovers carry your agency's branding." },
  { icon: "clock", title: "Built around your time zone", text: "4 to 5 hours of daily overlap with UK hours. For US partners: calls in your morning and a written update waiting when your day starts." },
  { icon: "tick", title: "Quality checked", text: "Every delivery passes an internal QA checklist before it reaches you." },
];

export default function WhiteLabelPage() {
  return (
    <>
      <JsonLd data={[serviceSchema({ name: "White-label web development and SEO", description: "White-label Shopify, WordPress, SEO and content services for agencies.", path: "/white-label" }), faqSchema(agencyFaqs)]} />
      <PageHero crumbs={[{ name: "For agencies", path: "/white-label" }]} kicker="White label for agencies" title="Your delivery team in India, under your brand" sub="Take on more clients without hiring. We build, optimize and write for your clients while you keep the relationship and the credit.">
        <HeroButtons primary={{ href: "/contact?service=White-label%20partnership", label: "Start with a trial task" }} secondary={{ href: "/contact?service=White-label%20partnership&topic=rate-card", label: "Get our agency rate card" }} />
      </PageHero>

      <section className="sec light-sec" data-theme="light">
        <div className="c">
          <Head kicker="What we deliver" title="White-label services agencies use most" sub="One partner for development, SEO and content, so you don't manage three freelancers." />
          <div className="grid3" data-anim="stagger">
            {offers.map((o) => <div className="tile" key={o.title}><div className="ic"><Icon name={o.icon} /></div><h3>{o.title}</h3><p>{o.text}</p></div>)}
          </div>
        </div>
      </section>

      <section className="agency sec sheet">
        <div className="c">
          <Kicker light>How we protect your agency</Kicker>
          <h2 data-anim="lines" style={{ marginBottom: 40 }}>Built for agencies, not end clients</h2>
          <div className="ag-list" data-anim="stagger" style={{ gridTemplateColumns: "repeat(4,1fr)" }}>
            {promises.map((p) => <div key={p.title}><b>{p.title}</b><p>{p.text}</p></div>)}
          </div>
        </div>
      </section>

      <section className="sec light-sec" data-theme="light">
        <div className="c">
          <Head kicker="Delivered abroad" title="Already shipping for clients outside India" sub="Live projects for businesses in Canada, the UAE, Saudi Arabia and South Africa, plus agency work. Open any of them." />
          <ul className="intl" data-anim="stagger">
            {intl.map((p) => (
              <li key={p.id}>
                <a href={p.url} target="_blank" rel="noopener noreferrer">
                  <ClientLogo p={p} size="md" />
                  <b>{p.name}</b>
                  <span>{p.about}</span>
                  <em>{domainOf(p.url)}<Icon name="arrow" /></em>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="pnote" style={{ marginTop: 24 }}>Want references? We can put you in touch with past clients after the intro call. <Link href="/work">See all our work</Link>.</p>
        </div>
      </section>

      <section className="sec sheet light-sec" id="models" data-theme="light">
        <div className="c">
          <Head kicker="Engagement models" title="Flexible ways to work together" />
          <div className="grid3" data-anim="stagger">
            <div className="tile"><h3>Per project</h3><p>Fixed price for builds with a clear scope. Ideal for occasional overflow work.</p></div>
            <div className="tile"><h3>Monthly hour bank</h3><p>A set number of hours each month for a steady flow of smaller tasks, maintenance and SEO.</p></div>
            <div className="tile" id="dedicated"><h3>Dedicated resource</h3><p>A developer, SEO specialist or writer working only on your projects, for 80 or 160 hours a month.</p></div>
          </div>
          <ol className="numsteps" style={{ marginTop: 56 }} data-anim="stagger">
            <li><h3>Intro call</h3><p>We learn your services, clients and processes.</p></li>
            <li><h3>NDA and trial</h3><p>We sign an NDA and complete a small paid trial task.</p></li>
            <li><h3>Agree a model</h3><p>Per project, hour bank or dedicated resource.</p></li>
            <li><h3>Deliver</h3><p>Daily updates, QA on every delivery, monthly review.</p></li>
          </ol>
        </div>
      </section>

      <section className="sec light-sec" data-theme="light" style={{ paddingTop: 0 }}>
        <div className="c faq-c">
          <div><Kicker>FAQ</Kicker><h2 data-anim="lines">Agency partner questions</h2>
            <p className="sub" style={{ marginTop: 16 }}>Read our guide: <Link href="/blog/white-label-web-development-for-agencies" style={{ color: "var(--volt)", fontWeight: 600 }}>how agencies scale with white-label partners</Link>.</p>
          </div>
          <Faq items={agencyFaqs} />
        </div>
      </section>
      <FinalCta kind="contact" title="Start with a small paid trial task" sub="Tell us about your agency and the work you need. We'll reply within 4 working hours." />
    </>
  );
}
