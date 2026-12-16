import type { Metadata } from "next";
import { Head, PageHero } from "@/components/Sections";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Careers at ByteVitals",
  description: "Join ByteVitals: roles in web development, Shopify, SEO, content writing and design. Work on projects for brands and agencies worldwide.",
  path: "/careers",
});

const roles = [
  { title: "Shopify / WordPress developer", type: "Full time, Engineering" },
  { title: "SEO specialist", type: "Full time, SEO & AI search" },
  { title: "Content writer (English)", type: "Full time or freelance, Content" },
  { title: "UI/UX designer", type: "Full time, Creative" },
];

export default function CareersPage() {
  const mail = (r: string) => `mailto:${site.email}?subject=${encodeURIComponent("Application: " + r)}`;
  return (
    <>
      <PageHero crumbs={[{ name: "Careers", path: "/careers" }]} kicker="Careers" title="Do your best work with a team that cares about craft" sub="We work on real projects for brands and agencies in India, the USA, UK and UAE. Clear processes, specialist teams and room to grow." />
      <section className="sec light-sec" data-theme="light">
        <div className="c">
          <Head kicker="Open roles" title="We're often looking for" sub={`Don't see your role? Email ${site.email} with your portfolio.`} />
          <div className="roles" data-anim="stagger">
            {roles.map((r) => (
              <div className="role" key={r.title}>
                <div><b>{r.title}</b><br /><span>{r.type}</span></div>
                <a className="btn b-dark" href={mail(r.title)}><span className="fill" />Apply by email</a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
