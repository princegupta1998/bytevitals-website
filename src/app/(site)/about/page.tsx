import Link from "next/link";
import type { Metadata } from "next";
import Icon from "@/components/Icon";
import { FinalCta, Head, HeroButtons, Kicker, PageHero } from "@/components/Sections";
import { departments, processSteps } from "@/lib/content";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "About ByteVitals: Web, E-commerce & SEO Company",
  description: "ByteVitals is a web development, e-commerce and SEO company with six specialist departments, working with brands and agencies in India, the USA, UK and UAE.",
  path: "/about",
});

const values = [
  { title: "Clarity over jargon", text: "Plain-language updates, clear scopes and honest timelines. You always know what's happening." },
  { title: "Results you can measure", text: "Speed scores, rankings, traffic, leads and sales. Every monthly report shows real numbers." },
  { title: "Long-term partners", text: "Most of our work continues after launch, so we build things that are easy to maintain and grow." },
  { title: "Craft in the details", text: "Fast code, clean design and well-edited content, checked before it reaches you." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "About", path: "/about" }]} kicker="Our company" title="We keep online businesses healthy and growing" sub={`ByteVitals is a team of developers, SEO specialists, writers and designers. We build websites and stores, run them every month, and grow them with SEO and content, for clients in ${site.markets.join(", ")}.`}>
        <HeroButtons primary={{ href: "/contact", label: "Work with us" }} secondary={{ href: "/careers", label: "Careers" }} />
      </PageHero>

      <section className="statement sheet" data-theme="light" style={{ background: "var(--bone)" }}>
        <div className="c">
          <Kicker>Our story</Kicker>
          <p className="scrub" data-anim="words">
            The name says what we do. Byte is the technology: code, data and the tools behind every site. Vitals are the signs of a healthy business:
            traffic, leads and sales. Our job is to connect the two and keep them strong, month after month.
          </p>
        </div>
      </section>

      <section className="sec light-sec" data-theme="light" style={{ paddingTop: 0 }}>
        <div className="c">
          <Head kicker="Departments" title="Built like a company, not a one-person shop" sub="Each department is led by a specialist, coordinated by your account manager." />
          <div className="depts" data-anim="stagger">
            {departments.map((d) => (
              <div className="dept" key={d.title}><div className="ic"><Icon name={d.icon} /></div><h3>{d.title}</h3><p>{d.text}</p><small>{d.lead}</small></div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec light-sec" data-theme="light" style={{ paddingTop: 0 }}>
        <div className="c">
          <Head kicker="What we believe" title="How we work with every client" />
          <div className="grid2" data-anim="stagger">
            {values.map((v) => <div className="tile" key={v.title}><h3>{v.title}</h3><p>{v.text}</p></div>)}
          </div>
          <ol className="numsteps five" style={{ marginTop: 56 }} data-anim="stagger">
            {processSteps.map((p) => <li key={p.title}><h3>{p.title}</h3><p>{p.text}</p></li>)}
          </ol>
          <div className="am" style={{ marginTop: 40 }}>
            <p><b>Working from India, serving the world.</b> Our head office is in {site.address.locality}, {site.address.region}, with clients and partners across the USA, UK and UAE.</p>
            <Link href="/locations/india" className="btn b-light"><span className="fill" />Where we work</Link>
          </div>
        </div>
      </section>
      <FinalCta kind="contact" title="Let's build something that lasts" sub="Tell us about your business. We'll reply within 4 working hours." />
    </>
  );
}
