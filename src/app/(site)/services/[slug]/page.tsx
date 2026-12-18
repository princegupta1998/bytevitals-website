import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Icon from "@/components/Icon";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { FinalCta, Head, HeroButtons, Kicker, PageHero } from "@/components/Sections";
import { serviceBySlug, services } from "@/lib/services";
import { faqSchema, pageMeta, serviceSchema } from "@/lib/seo";
import { getPosts } from "@/lib/blog";
import PostCard from "@/components/blog/PostCard";
import SitePreview from "@/components/SitePreview";
import { ClientLogo } from "@/components/Logos";
import { portfolio, type PortfolioItem } from "@/lib/portfolio";
import { ToolLink } from "@/components/ToolCard";
import { toolById } from "@/lib/tools";
import { hostingPlan } from "@/lib/content";

/** Services where visitors also need hosting: show our plan and our recommended host. */
const HOSTING_NOTE = new Set(["web-development", "woocommerce-development", "website-maintenance"]);

/** Real builds shown on build services only (we don't claim SEO or content work for these clients). */
const BUILDS: Record<string, { title: string; ids: string[] }> = {
  "shopify-development": { title: "Recent Shopify stores", ids: ["sarayuweaves", "aadvik-crystals", "dharaa-by-smriti"] },
  "woocommerce-development": { title: "Recent WooCommerce stores", ids: ["toqri", "kalamkari", "bee9"] },
  "web-development": { title: "Recent websites", ids: ["tripod-global", "birla-fertility", "digisigns"] },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) return {};
  return pageMeta({ title: s.metaTitle, description: s.metaDescription, path: `/services/${s.slug}`, kicker: "Services" });
}

function hostingNote() {
  const host = toolById("hostinger");
  return (
    <aside className="host-note" aria-label="Hosting">
      <div>
        <b>Need hosting too?</b>
        <p>We can host one small website for {hostingPlan.inr}{hostingPlan.per.replace("/", " a ")}, set up by us. Prefer your own account? {host && <>Our pick is <ToolLink t={host} className="hn-link">Hostinger</ToolLink> (referral link: {host.offer}), and we&apos;ll set it up for you.</>}</p>
      </div>
      <Link href="/pricing#hosting" className="btn b-line"><span className="fill" />Hosting plan</Link>
    </aside>
  );
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) notFound();
  const related = s.related.map(serviceBySlug).filter((r): r is NonNullable<typeof r> => !!r);
  const builds = BUILDS[s.slug];
  const buildItems = (builds?.ids || []).map((id) => portfolio.find((x) => x.id === id)).filter((x): x is PortfolioItem => !!x);
  // Guides tagged with this service (topic cluster: service page <-> blog posts).
  const guides = (await getPosts()).filter((p) => !p.noindex && p.related.includes(s.slug)).slice(0, 3);

  return (
    <>
      <JsonLd data={[serviceSchema({ name: s.name, description: s.metaDescription, path: `/services/${s.slug}`, price: s.price }), faqSchema(s.faqs)]} />
      <PageHero
        crumbs={[{ name: "Services", path: "/services" }, { name: s.name, path: `/services/${s.slug}` }]}
        kicker={s.name}
        title={s.h1}
        sub={s.intro}
        aside={
          <div className="facts">
            <div className="fact"><small>Starting at</small><b>{s.price.usd} · {s.price.inr}</b></div>
            <div className="fact"><small>Best for</small><b style={{ fontSize: 17 }}>{s.bestFor[0]}</b></div>
            <div className="fact"><small>Reply time</small><b style={{ fontSize: 17 }}>Within 4 working hours</b></div>
          </div>
        }
      >
        <HeroButtons primary={{ href: `/contact?service=${encodeURIComponent(s.name)}`, label: "Get a quote" }} secondary={{ href: "/free-audit", label: "Free audit" }} />
      </PageHero>

      <section className="sec light-sec" data-theme="light">
        <div className="c">
          <Head kicker="What you get" title={`Why choose ByteVitals for ${s.name}`} />
          <div className="grid3" data-anim="stagger">
            {s.outcomes.map((o) => (
              <div className="tile" key={o.title}><div className="ic"><Icon name={s.icon} /></div><h3>{o.title}</h3><p>{o.text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec light-sec" data-theme="light" style={{ paddingTop: 0 }}>
        <div className="c split">
          <div className="sticky">
            <Kicker>What&apos;s included</Kicker>
            <h2 data-anim="lines">Everything handled, start to finish</h2>
            <p className="sub" style={{ marginTop: 16 }}>Clear scope, no surprises. Here&apos;s what&apos;s covered in a typical {s.name} project.</p>
            <div className="bestfor">{s.tags.map((t) => <span key={t}>{t}</span>)}</div>
          </div>
          <ul className="checklist inc-card" data-anim="stagger" aria-label={`Included in ${s.name}`}>
            {s.included.map((i) => <li key={i}>{i}</li>)}
          </ul>
        </div>
      </section>

      <section className="sec light-sec" data-theme="light" style={{ paddingTop: 0 }}>
        <div className="c">
          <Head kicker="Process" title="How it works" sub="A simple, transparent process with a preview link at every stage." />
          <ol className="numsteps" data-anim="stagger">
            {s.process.map((p) => <li key={p.title}><h3>{p.title}</h3><p>{p.text}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="sec light-sec" data-theme="light" style={{ paddingTop: 0 }}>
        <div className="c">
          <div className="pricebox" data-anim="fade">
            <div>
              <span className="from">Starting at</span>
              <div className="price"><span>{s.price.usd}</span></div>
              <p>{s.price.inr} for clients in India. {s.price.note}</p>
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href={`/contact?service=${encodeURIComponent(s.name)}`} className="btn b-volt"><span className="fill" />Get a fixed quote<Icon name="arrow" /></Link>
              <Link href="/pricing" className="btn b-line" style={{ color: "#fff" }}><span className="fill" />All pricing</Link>
            </div>
          </div>
          {HOSTING_NOTE.has(s.slug) && hostingNote()}
          <div className="bestfor" style={{ marginTop: 24 }}>
            <span style={{ background: "none", border: 0, paddingLeft: 0, fontWeight: 600 }}>Best for:</span>
            {s.bestFor.map((b) => <span key={b}>{b}</span>)}
          </div>
        </div>
      </section>

      <section className="sec light-sec" data-theme="light" style={{ paddingTop: 0 }}>
        <div className="c faq-c">
          <div><Kicker>FAQ</Kicker><h2 data-anim="lines">{s.name} questions</h2></div>
          <Faq items={s.faqs} />
        </div>
      </section>

      {buildItems.length > 0 && (
        <section className="sec light-sec" data-theme="light" style={{ paddingTop: 0 }}>
          <div className="c">
            <div className="builds-head">
              <h2 style={{ fontSize: 28 }}>{builds!.title}</h2>
              <Link href="/work" className="btn b-line"><span className="fill" />See all work<Icon name="arrow" /></Link>
            </div>
            <ul className="builds" data-anim="stagger">
              {buildItems.map((b) => (
                <li key={b.id}>
                  <a href={b.url} target="_blank" rel="noopener noreferrer" className="build-card" data-cursor="Visit">
                    <SitePreview p={b} phone sizes="(max-width: 720px) 100vw, 33vw" />
                    <span className="build-info"><ClientLogo p={b} size="sm" /><span><b>{b.name}</b><small>{b.about}</small></span></span>
                    <span className="sr-only"> (opens the live website in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {guides.length > 0 && (
        <section className="sec light-sec" data-theme="light" style={{ paddingTop: 0 }}>
          <div className="c">
            <h2 style={{ fontSize: 28, marginBottom: 24 }}>{s.name} guides</h2>
            <div className="posts">
              {guides.map((g, i) => <PostCard key={g.slug} post={g} index={i} headingLevel="h3" />)}
            </div>
          </div>
        </section>
      )}

      <section className="sec light-sec" data-theme="light" style={{ paddingTop: 0 }}>
        <div className="c">
          <h2 style={{ fontSize: 28, marginBottom: 24 }}>Related services</h2>
          <div className="related">
            {related.map((r) => (
              <Link key={r.slug} href={`/services/${r.slug}`} className="rel"><b>{r.name}</b><span>{r.card}</span><i>Learn more</i></Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCta kind="contact" title={`Let's talk about your ${s.name} project`} sub="Tell us what you need. You'll get a reply within 4 working hours and a fixed quote after a short call." />
    </>
  );
}
