import AnalyticsChoice from "./AnalyticsChoice";
import Link from "next/link";
import { nav, site, whatsappLink } from "@/lib/site";
import { locations } from "@/lib/content";
import { ExpressiveLogo, Wordmark } from "./Logo";

export default function Footer() {
  const wa = whatsappLink();
  const year = new Date().getFullYear();
  return (
    <footer>
      <div className="c">
        <div className="foot">
          <div>
            <Link href="/" className="logo" aria-label="ByteVitals home"><Wordmark /></Link>
            <p style={{ maxWidth: 280 }}>Websites, stores, SEO and content for growing brands and agencies worldwide.</p>
          </div>
          <div>
            <h2 className="foot-h">Services</h2>
            <ul>{nav.services.slice(0, 7).map((s) => <li key={s.href}><Link href={s.href}>{s.label}</Link></li>)}</ul>
          </div>
          <div>
            <h2 className="foot-h">For agencies</h2>
            <ul>
              <li><Link href="/white-label">White-label services</Link></li>
              <li><Link href="/white-label#dedicated">Dedicated team</Link></li>
              <li><Link href="/services/website-maintenance">Website maintenance</Link></li>
              <li><Link href="/pricing">Pricing</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="foot-h">Company</h2>
            <ul>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/work">Work</Link></li>
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="/careers">Careers</Link></li>
              <li><Link href="/free-audit">Free audit</Link></li>
              <li><Link href="/tools">Recommended tools</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="foot-h">Contact</h2>
            <ul>
              <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
              {wa && <li><a href={wa} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>}
              {site.social.linkedin && <li><a href={site.social.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>}
              {site.social.instagram && <li><a href={site.social.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>}
              <li><Link href="/contact">Contact page</Link></li>
            </ul>
          </div>
        </div>
        <div className="big-wm" data-anim="wordmark" aria-hidden="true">
          <ExpressiveLogo className="bv bv-foot" pixels="#3D4BFF" />
        </div>
        <div className="offices">
          {locations.map((l) => (
            <Link key={l.slug} href={`/locations/${l.slug}`}>
              <b>{l.name}</b>
              <span>{l.slug === "india" ? "Head office" : "Clients and partners"}</span>
            </Link>
          ))}
        </div>
        <div className="legal">
          <span>© {year} {site.legalName}. All rights reserved.</span>
          <div style={{ flexWrap: "wrap" }}><AnalyticsChoice /><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/sitemap.xml" prefetch={false}>Sitemap</Link></div>
        </div>
      </div>
    </footer>
  );
}
