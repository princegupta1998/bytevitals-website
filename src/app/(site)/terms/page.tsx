import type { Metadata } from "next";
import { PageHero } from "@/components/Sections";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ title: "Terms of Use", description: "The terms that apply when you use the ByteVitals website, including content ownership, acceptable use, links to other sites and liability.", path: "/terms" });

export default function TermsPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Terms", path: "/terms" }]} title="Terms of use" sub="Last updated: 16 December 2026" />
      <section className="sec light-sec" data-theme="light">
        <div className="c legal-text">
          <p>These terms apply to your use of this website, operated by {site.legalName}. Client projects are governed by a separate written agreement or proposal, which takes priority over these terms.</p>
          <h2>Website content</h2>
          <p>The content on this site, including text, design, logos and graphics, belongs to ByteVitals unless stated otherwise. You may share links and quote short passages with attribution. Please don&apos;t copy the site or its content for commercial use without permission.</p>
          <h2>Information on this site</h2>
          <p>We aim to keep information accurate and current. Prices shown are starting points and may change; a written quote confirms the final price. Guides and articles are general information, not professional advice for your specific situation.</p>
          <h2>Results</h2>
          <p>Example results and case studies describe past projects. Results depend on many factors, and we do not guarantee specific rankings, traffic or sales.</p>
          <h2>Acceptable use</h2>
          <ul>
            <li>Don&apos;t attempt to disrupt, overload or gain unauthorized access to the site.</li>
            <li>Don&apos;t submit false information or spam through our forms.</li>
          </ul>
          <h2>Liability</h2>
          <p>The website is provided &quot;as is&quot;. To the extent allowed by law, we are not liable for losses arising from use of the website.</p>
          <h2>Governing law</h2>
          <p>These terms are governed by the laws of India, and courts in {site.address.region} have jurisdiction, unless a client agreement says otherwise.</p>
          <h2>Contact</h2>
          <p>Questions: <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
        </div>
      </section>
    </>
  );
}
