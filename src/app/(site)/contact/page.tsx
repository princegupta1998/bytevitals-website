import Link from "next/link";
import type { Metadata } from "next";
import Icon from "@/components/Icon";
import LeadForm from "@/components/LeadForm";
import { PageHero } from "@/components/Sections";
import { bookingLink, site, whatsappLink } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Contact us for a website or online store quote",
  description: "Talk to ByteVitals about a new website, Shopify or WooCommerce store, SEO or content. Tell us what you need and we reply within 4 working hours.",
  path: "/contact",
});

export default function ContactPage() {
  const wa = whatsappLink();
  const book = bookingLink();
  return (
    <>
      <PageHero crumbs={[{ name: "Contact", path: "/contact" }]} kicker="Contact" title="Let's talk about your project" sub={`Tell us what you need and a real person will reply within ${site.replyTime}.`}>
        <p className="store-link"><a href="#enquiry">Go to the enquiry form</a> · No website required</p>
      </PageHero>
      <section className="sec light-sec" data-theme="light">
        <div className="c contact-grid">
          <div className="channels">
            <a className="channel" href={`mailto:${site.email}`}><span className="ic"><Icon name="mail" /></span><span><b>Email</b><span>{site.email}</span></span></a>
            {wa && <a className="channel" href={wa} target="_blank" rel="noopener noreferrer"><span className="ic"><Icon name="wa" /></span><span><b>WhatsApp</b><span>Chat with your account manager</span></span></a>}
            {book !== "/contact" && <a className="channel" href={book} target="_blank" rel="noopener noreferrer"><span className="ic"><Icon name="calendar" /></span><span><b>Book a call</b><span>Pick a 20-minute slot</span></span></a>}
            <Link className="channel" href="/free-audit"><span className="ic"><Icon name="search" /></span><span><b>Free audit</b><span>Get a video audit of your site in 48 hours</span></span></Link>
            <Link className="channel" href="/white-label"><span className="ic"><Icon name="globe" /></span><span><b>Agency partnership</b><span>White-label delivery under your brand</span></span></Link>
            <p className="pnote">Working hours: Monday to Saturday, 10:00 to 19:00 IST (UK mornings overlap daily). Calls for US clients are scheduled in your morning.</p>
          </div>
          <div id="enquiry" tabIndex={-1}><LeadForm kind="contact" /></div>
        </div>
      </section>
    </>
  );
}
