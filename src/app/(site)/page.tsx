import Link from "next/link";
import type { Metadata } from "next";
import Intro from "@/components/Intro";
import HeroOrb from "@/components/HeroOrb";
import Icon from "@/components/Icon";
import Faq from "@/components/Faq";
import Plans from "@/components/Plans";
import JsonLd from "@/components/JsonLd";
import SitePreview from "@/components/SitePreview";
import { ServiceVisual } from "@/components/Visuals";
import { FinalCta, Head, Kicker } from "@/components/Sections";
import { site } from "@/lib/site";
import { homeServices } from "@/lib/services";
import { departments, homeFaqs, models, processSteps } from "@/lib/content";
import { ClientLogo, TechMark, pickTech } from "@/components/Logos";
import { mediaOf } from "@/lib/work-media";
import { faqSchema, ogImage, pageMeta } from "@/lib/seo";
import { getPosts } from "@/lib/blog";
import PostCard from "@/components/blog/PostCard";
import { domainOf, industries, industryOf, portfolio } from "@/lib/portfolio";

const homeTech = pickTech(["shopify", "woocommerce", "wordpress", "elementor", "nextdotjs", "react", "figma", "googlesearchconsole", "googleanalytics", "semrush", "cloudflare", "zapier", "razorpay", "stripe"]);
const withLogos = portfolio.filter((p) => mediaOf(p.id)?.logo);
const homeWork = ["tripod-global", "birla-fertility", "toqri"].map((id) => portfolio.find((p) => p.id === id)!);

export const metadata: Metadata = {
  ...pageMeta({
    title: "Shopify, WordPress & SEO Agency | ByteVitals",
    description:
      "We build Shopify and WordPress sites, run your store every month, and grow traffic with SEO, AI search (AEO, GEO) and human-written content.",
    path: "/",
    image: ogImage,
  }),
  title: { absolute: "Shopify, WordPress & SEO Agency | ByteVitals" },
};

export default async function Home() {
  const latest = (await getPosts()).filter((p) => !p.noindex).slice(0, 3);
  return (
    <>
      <JsonLd data={faqSchema(homeFaqs)} />
      <Intro />

      {/* HERO */}
      <section className="hero" data-anim="hero" data-wait-intro>
        <HeroOrb />
        <div className="c hero-c">
          <div>
            <h1 className="hero-title" data-hero-title data-hero-el>
              Websites, stores and SEO that <span className="soft">keep your business growing.</span>
            </h1>
            <p className="sub" data-hero-el data-hero-fade>
              We build Shopify and WordPress sites, run your store every month, and bring buyers from Google and AI answers.
              One team, one account manager, clear monthly reports.
            </p>
            <div className="hero-cta" data-hero-el data-hero-fade>
              <Link href="/free-audit" className="btn b-volt magnetic"><span className="fill" />Get a free audit<Icon name="arrow" /></Link>
              <Link href="/work" className="btn b-line"><span className="fill" />See our work</Link>
            </div>
            <p className="store-link" data-hero-el data-hero-fade>
              Selling through Instagram DMs? <Link href="/contact?topic=first-store#enquiry">Get a quote for your first online store</Link>
            </p>
            <div className="assure" data-hero-el data-hero-fade>
              <span><Icon name="tick" />Reply within {site.replyTime}</span>
              <span><Icon name="tick" />{site.markets.join(", ")}</span>
              <span><Icon name="tick" />No long lock-in</span>
            </div>
          </div>
          <div className="chips" aria-hidden="true">
            <div className="chip c1" data-hero-el><small>Live projects</small><b>{portfolio.length}+</b><em>sites and stores</em></div>
            <div className="chip c2" data-hero-el><small>Built on</small><b>Shopify &amp; WordPress</b><em>built and maintained</em></div>
            <div className="chip c3" data-hero-el><span className="dot" /><div><small>AI visibility</small><b>Tracked every month</b></div></div>
          </div>
        </div>
        <div className="proof">
          <div className="c proof-c">
            {site.stats.map((s) => (
              <div className="stat" key={s.label}>
                <b data-count={s.value} data-suffix={s.suffix}>{s.value}{s.suffix}</b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="platforms">
        <p className="plat-label">Platforms and tools we work with every day</p>
        <div className="plat-track" aria-hidden="true">
          {[...homeTech, ...homeTech].map((t, i) => <span key={i}><TechMark t={t} mono size={22} />{t.title}</span>)}
        </div>
        <p className="sr-only">{homeTech.map((t) => t.title).join(", ")}</p>
      </div>

      {/* STATEMENT */}
      <section className="statement sheet" data-theme="light" style={{ background: "var(--bone)" }}>
        <div className="c">
          <Kicker>Why ByteVitals</Kicker>
          <p className="scrub" data-anim="words">
            Most businesses juggle a developer, an SEO freelancer and a writer who never talk to each other. We bring all three into one team,
            so your website, store and marketing finally work together.
          </p>
        </div>
      </section>

      {/* CLIENTS */}
      <section className="clients" data-theme="light" aria-label="Brands we've built for">
        <p>Brands we&apos;ve built websites and stores for</p>
        <div className="clients-track" aria-hidden="true">
          {[...withLogos, ...withLogos].map((p, i) => <ClientLogo key={i} p={p} size="lg" />)}
        </div>
        <p className="sr-only">{portfolio.map((p) => p.name).join(", ")}</p>
      </section>

      {/* SERVICES */}
      <section className="sec" id="services" data-theme="light" style={{ background: "var(--bone)" }}>
        <div className="c">
          <Head kicker="Services" title="Everything your online business needs, under one roof" sub="Take a single project, or let us run it every month. Every service has its own specialist team." />
          <div className="svc-grid" data-anim="stagger">
            {homeServices.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="svc">
                <div className="vis"><ServiceVisual kind={s.visual} /></div>
                <div className="body">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <ul>{s.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                  <div className="more">Explore {s.title}<i><Icon name="arrow" /></i></div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* AI SEARCH */}
      <section className="ai sheet" id="ai" data-anim="ai" data-question="Which brand makes good handmade silver jewellery in India?">
        <div className="ai-pin">
          <div className="c ai-c">
            <div>
              <Kicker>SEO &amp; AI search</Kicker>
              <h2>Customers ask AI what to buy. <span>Make sure it names you.</span></h2>
              <p className="sub">We optimize your site for Google and for AI tools like ChatGPT, Gemini and Perplexity, then report rankings and AI mentions every month.</p>
              <div className="steps">
                <div className="step"><b>SEO</b><em>Search Engine Optimization</em><p>Rank on Google for the searches your buyers make.</p></div>
                <div className="step"><b>AEO</b><em>Answer Engine Optimization</em><p>Be the direct answer in AI Overviews, snippets and voice search.</p></div>
                <div className="step"><b>GEO</b><em>Generative Engine Optimization</em><p>Get cited and recommended by ChatGPT, Gemini and Perplexity.</p></div>
              </div>
              <Link href="/services/seo-ai-search" className="btn b-light" style={{ marginTop: 28 }}><span className="fill" />Explore SEO &amp; AI search<Icon name="arrow" /></Link>
            </div>
            <div>
              <div className="chat" aria-label="Example AI answer that mentions a client brand">
                <div className="chat-top"><i /><i /><i /><span style={{ marginLeft: 6 }}>AI assistant</span></div>
                <div className="q"><span data-q /><span className="caret" /></div>
                <div className="ans">
                  <div className="ai-dot" aria-hidden="true" />
                  <div>
                    <p data-ans>For handmade silver jewellery with fast delivery across India, <span className="cite">Your Brand</span> is a strong choice. It&apos;s known for 925 silver pieces, honest pricing and thousands of happy reviews.</p>
                    <div className="srcs"><span>yourbrand.com</span><span>Review site</span><span>Gift guide</span></div>
                  </div>
                </div>
              </div>
              <div className="report"><b>Monthly report:</b> your brand appeared in 18 of 25 tracked AI answers. (Example)</div>
            </div>
          </div>
        </div>
      </section>

      {/* WORK: real, live client projects */}
      <section className="work sec" id="work">
        <div className="c">
          <Head kicker="Selected work" title="Live sites we've designed, built and run" sub="Real client projects across retail design, healthcare and e-commerce. Open any of them and look around." />
          <div className="stack" data-anim="stack">
            {homeWork.map((p) => (
              <a key={p.id} href={p.url} target="_blank" rel="noopener noreferrer" className="case" data-cursor="Visit">
                <div className="ci">
                  <div className="ctags"><ClientLogo p={p} size="md" /><span>{p.platform}</span><span>{industryOf(p.industry).name}</span></div>
                  <div><h3>{p.name}</h3><p>{p.about}.</p></div>
                  <div className="cres cres-text"><div><b>{p.scope}</b><span>What we did</span></div><div><b>{domainOf(p.url)}</b><span>Live site, opens in a new tab</span></div></div>
                </div>
                <SitePreview p={p} phone sizes="(max-width: 1100px) 100vw, 60vw" />
              </a>
            ))}
          </div>
          <div className="work-foot">
            <span>{portfolio.length} live projects across {industries.length} industries.</span>
            <Link href="/work" className="btn b-light"><span className="fill" />View all {portfolio.length} projects<Icon name="arrow" /></Link>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="process sheet" data-theme="light" style={{ background: "var(--bone)" }}>
        <div className="proc-pin" data-anim="hscroll">
          <div className="c"><Head kicker="How we work" title="A clear process from first call to monthly growth" sub="You always know what's happening, who's doing it, and what comes next." /></div>
          <div className="track">
            {processSteps.map((p, i) => (
              <div className="pc" key={p.title}>
                <div className="n">Step {i + 1}</div>
                <div><h3>{p.title}</h3><p>{p.text}</p></div>
                <div className="out">{p.out}</div>
              </div>
            ))}
          </div>
          <div className="pbar"><div><i /></div></div>
        </div>
      </section>

      {/* COMPANY */}
      <section className="sec" id="company" data-theme="light" style={{ paddingTop: 20, background: "var(--bone)" }}>
        <div className="c">
          <Head kicker="Our company" title="Built like a company, not a one-person shop" sub="Six departments, each led by a specialist. Your project moves between experts, not between freelancers." />
          <div className="depts" data-anim="stagger">
            {departments.map((d) => (
              <div className="dept" key={d.title}>
                <div className="ic"><Icon name={d.icon} /></div>
                <h3>{d.title}</h3><p>{d.text}</p><small>{d.lead}</small>
              </div>
            ))}
          </div>
          <div className="am">
            <p><b>One account manager for every client.</b> They coordinate the departments, send your monthly report and are your single point of contact.</p>
            <Link href="/about" className="btn b-light"><span className="fill" />About the company</Link>
          </div>
        </div>
      </section>

      {/* AGENCIES */}
      <section className="agency sec sheet" id="agencies">
        <div className="c ag-c">
          <div>
            <Kicker light>White label for agencies</Kicker>
            <h2 data-anim="lines">Your delivery team in India, under your brand</h2>
            <p className="sub">Agencies in the USA, UK, Australia and UAE use us to deliver Shopify builds, WordPress work, SEO and content for their clients. You keep the client relationship, we do the work.</p>
            <Link href="/white-label" className="btn b-dark magnetic"><span className="fill" />Become a partner<Icon name="arrow" /></Link>
            <div className="ag-svcs"><span>White-label Shopify</span><span>White-label WordPress</span><span>White-label SEO</span><span>White-label content</span><span>Dedicated developer</span></div>
          </div>
          <div className="ag-list" data-anim="stagger">
            <div><b>NDA before we start</b><p>We never contact your clients.</p></div>
            <div><b>Your branding</b><p>Reports, files and handovers carry your logo.</p></div>
            <div><b>Works with your time zone</b><p>UK mornings overlap daily. US partners get calls in your morning and an update before your day starts.</p></div>
            <div><b>Paid trial task</b><p>Judge our quality before you commit.</p></div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="sec sheet" id="pricing" data-theme="light" style={{ background: "var(--bone)" }}>
        <div className="c">
          <Head kicker="Pricing" title="Ways to work with us" sub="Start with one project, or let us run things month after month." />
          <div className="models" data-anim="stagger">
            {models.map((m) => (
              <div className="model" key={m.title}><small className={m.once ? "once" : undefined}>{m.tag}</small><h3>{m.title}</h3><p>{m.text}</p></div>
            ))}
          </div>
          <Plans />
        </div>
      </section>

      {/* LATEST GUIDES */}
      {latest.length > 0 && (
        <section className="sec" data-theme="light" style={{ background: "var(--bone)", paddingTop: 0 }}>
          <div className="c">
            <Head kicker="Guides" title="Learn from the team that does the work" sub="Plain-English guides on Shopify, SEO, AI search and running a website." />
            <div className="posts" data-anim="stagger">
              {latest.map((p, i) => <PostCard key={p.slug} post={p} index={i} headingLevel="h3" />)}
            </div>
            <div style={{ marginTop: 28 }}><Link href="/blog" className="btn b-dark"><span className="fill" />All guides<Icon name="arrow" /></Link></div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="sec" data-theme="light" style={{ paddingTop: 0, background: "var(--bone)" }}>
        <div className="c faq-c">
          <div>
            <Kicker>FAQ</Kicker>
            <h2 data-anim="lines">Common questions</h2>
            <div className="contact-card">
              <b>Still have a question?</b>
              <p>Talk to a real person. We reply within {site.replyTime}.</p>
              <Link href="/contact" className="btn b-dark"><span className="fill" />Contact us</Link>
            </div>
          </div>
          <Faq items={homeFaqs} />
        </div>
      </section>

      <FinalCta />
    </>
  );
}
