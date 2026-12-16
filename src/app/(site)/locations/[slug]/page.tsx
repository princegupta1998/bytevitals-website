import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Icon from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import { FinalCta, Head, HeroButtons, PageHero } from "@/components/Sections";
import { locationBySlug, locations } from "@/lib/content";
import { services } from "@/lib/services";
import { pageMeta, serviceSchema } from "@/lib/seo";

const COUNTRY: Record<string, string> = { india: "India", usa: "United States", uk: "United Kingdom", uae: "United Arab Emirates" };

export const dynamicParams = false;
export function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: PageProps<"/locations/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const l = locationBySlug(slug);
  if (!l) return {};
  return pageMeta({ title: l.metaTitle, description: l.metaDescription, path: `/locations/${l.slug}`, kicker: l.name });
}

export default async function LocationPage({ params }: PageProps<"/locations/[slug]">) {
  const { slug } = await params;
  const l = locationBySlug(slug);
  if (!l) notFound();
  return (
    <>
      <JsonLd data={serviceSchema({ name: `Web development and SEO in ${l.name}`, description: l.metaDescription, path: `/locations/${l.slug}`, areaServed: [COUNTRY[l.slug] || l.name] })} />
      <PageHero
        crumbs={[{ name: `Locations: ${l.name}`, path: `/locations/${l.slug}` }]}
        kicker={l.name}
        title={l.h1}
        sub={l.intro}
        aside={
          <div className="facts">
            <div className="fact"><small>Working hours</small><b style={{ fontSize: 17 }}>{l.hours}</b></div>
            <div className="fact"><small>Billing</small><b style={{ fontSize: 17 }}>{l.billing}</b></div>
          </div>
        }
      >
        <HeroButtons secondary={{ href: "/contact", label: "Contact us" }} />
      </PageHero>
      <section className="sec light-sec" data-theme="light">
        <div className="c">
          <Head kicker={`Why clients in ${l.name} choose us`} title={`Built around how ${l.name === "USA" || l.name === "UK" || l.name === "UAE" ? "you" : "Indian businesses"} work`} />
          <div className="grid3" data-anim="stagger">
            {l.points.map((p) => <div className="tile" key={p.title}><div className="ic"><Icon name="tick" /></div><h3>{p.title}</h3><p>{p.text}</p></div>)}
          </div>
        </div>
      </section>
      <section className="sec light-sec" data-theme="light" style={{ paddingTop: 0 }}>
        <div className="c">
          <Head kicker="Services" title={`Services for ${l.name} clients`} />
          <div className="related" data-anim="stagger">
            {services.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="rel"><b>{s.name}</b><span>{s.card}</span><i>From {l.currency === "inr" ? s.price.inr : s.price.usd}</i></Link>
            ))}
          </div>
          <div className="bestfor" style={{ marginTop: 32 }}>
            <span style={{ background: "none", border: 0, paddingLeft: 0, fontWeight: 600 }}>Other locations:</span>
            {locations.filter((x) => x.slug !== l.slug).map((x) => <Link key={x.slug} href={`/locations/${x.slug}`}>{x.name}</Link>)}
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
