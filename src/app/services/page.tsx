import Link from "next/link";
import type { Metadata } from "next";
import Icon from "@/components/Icon";
import { FinalCta, HeroButtons, PageHero } from "@/components/Sections";
import { services } from "@/lib/services";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Services: Shopify, Web Development, SEO & Content",
  description: "Shopify and WooCommerce development, store management, web development, SEO and AI search, content writing, design and AI automation from one team.",
  path: "/services",
});

const groups = [
  { name: "E-commerce", items: ["E-commerce"] },
  { name: "Websites", items: ["Web"] },
  { name: "Growth", items: ["Growth"] },
  { name: "Design and AI", items: ["Creative", "AI"] },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Services", path: "/services" }]}
        kicker="Services"
        title="Everything your online business needs, from one team"
        sub="Build your store or website, keep it running every month, and grow traffic from Google and AI answers. Pick one service or combine them."
      >
        <HeroButtons secondary={{ href: "/pricing", label: "See pricing" }} />
      </PageHero>
      <section className="sec light-sec" data-theme="light">
        <div className="c">
          {groups.map((g) => (
            <div key={g.name}>
              <h2 className="group-h">{g.name}</h2>
              <div className="svc-list" data-anim="stagger">
                {services.filter((s) => (g.items as string[]).includes(s.group)).map((s) => (
                  <Link key={s.slug} href={`/services/${s.slug}`} className="svc-row">
                    <span className="ic"><Icon name={s.icon} /></span>
                    <span><h3>{s.name}</h3><p>{s.card}</p></span>
                    <span className="go"><Icon name="arrow" /></span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <FinalCta />
    </>
  );
}
