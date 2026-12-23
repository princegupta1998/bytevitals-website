import type { Metadata } from "next";
import { PageHero } from "@/components/Sections";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ title: "Privacy Policy", description: "How ByteVitals collects, uses, stores and protects the personal information you share through this website, our forms and our services.", path: "/privacy" });

export default function PrivacyPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Privacy policy", path: "/privacy" }]} title="Privacy policy" sub="Last updated: 23 December 2026" />
      <section className="sec light-sec" data-theme="light">
        <div className="c legal-text">
          <p>This policy explains how {site.legalName} (&quot;ByteVitals&quot;, &quot;we&quot;) collects and uses personal information when you visit this website or contact us. We keep it short and plain.</p>
          <h2>Information we collect</h2>
          <ul>
            <li><b>Information you send us:</b> your name, email, website address, company type, budget and message when you use our forms or email us.</li>
            <li><b>Usage data:</b> anonymous, aggregated information about how the site is used (pages visited, device type, approximate country), collected through privacy-friendly analytics that do not use advertising cookies.</li>
            <li><b>Lead sources:</b> if you follow a tagged link, we may remember a recognized campaign label in this tab and include it in the enquiry email.</li>
            <li><b>Optional Google Analytics 4:</b> if you accept, Google uses analytics cookies and a browser identifier to help us understand visits, contact clicks and enquiries accepted by our email provider. We send page paths or sections, interaction types and broad campaign labels, without form contents, contact destinations or URL queries. We do not use this for advertising.</li>
            <li><b>Analytics choices:</b> when optional analytics is available, use Privacy settings in the footer to accept, decline or withdraw at any time. We remember your choice in this browser when storage is available. Withdrawal stops future collection and clears our accessible Google Analytics cookies. It does not erase data already sent. You can still use our forms if you decline.</li>
            <li><b>Preference cookie:</b> a cookie named <code>bv_cur</code> that remembers whether you prefer prices in USD, GBP or INR.</li>
          </ul>
          <h2>How we use it</h2>
          <ul>
            <li>To reply to your enquiry, prepare audits and quotes, and deliver services you request.</li>
            <li>To improve the website and understand which content is useful.</li>
            <li>We do not sell your personal information or share it for advertising.</li>
          </ul>
          <h2>Service providers</h2>
          <p>We use trusted providers to run the website and handle email, such as our hosting provider and email delivery service. They process data only on our instructions.</p>
          <h2>How long we keep it</h2>
          <p>Enquiries are kept for up to 24 months unless you become a client, in which case we keep records as required for contracts and tax.</p>
          <h2>Your rights</h2>
          <p>You can ask us to access, correct or delete your personal information, or to stop contacting you, at any time by emailing <a href={`mailto:${site.email}`}>{site.email}</a>. Depending on where you live, laws such as India&apos;s Digital Personal Data Protection Act or the UK and EU GDPR may give you additional rights.</p>
          <h2>Security</h2>
          <p>The site is served over HTTPS with security headers, and form submissions are validated and rate-limited. No method of transmission is completely secure, but we take reasonable steps to protect your information.</p>
          <h2>Contact</h2>
          <p>Questions about this policy: <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
        </div>
      </section>
    </>
  );
}
