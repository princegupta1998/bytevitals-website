import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import Icon from "./Icon";
import JsonLd from "./JsonLd";
import LeadForm from "./LeadForm";
import { breadcrumbSchema } from "@/lib/seo";

export function Kicker({ children, light }: { children: ReactNode; light?: boolean }) {
  return <span className="kicker" style={light ? { color: "#fff" } : undefined}>{children}</span>;
}

export function Head({ kicker, title, sub, as: H = "h2" }: { kicker?: string; title: string; sub?: string; as?: "h1" | "h2" }) {
  return (
    <div className="head">
      <div>
        {kicker && <Kicker>{kicker}</Kicker>}
        <H data-anim="lines">{title}</H>
      </div>
      {sub && <p className="sub">{sub}</p>}
    </div>
  );
}

export type Crumb = { name: string; path: string };

export function PageHero({
  crumbs, kicker, title, sub, children, aside,
}: { crumbs: Crumb[]; kicker?: string; title: string; sub?: string; children?: ReactNode; aside?: ReactNode }) {
  const all = [{ name: "Home", path: "/" }, ...crumbs];
  return (
    <section className="phero" data-anim="hero">
      <JsonLd data={breadcrumbSchema(all)} />
      <div className="c">
        <nav aria-label="Breadcrumb">
          <ol className="crumbs">
            {all.map((c, i) => (
              <li key={`${i}-${c.name}`}>{i < all.length - 1 ? <Link href={c.path}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}</li>
            ))}
          </ol>
        </nav>
        <div className={aside ? "phero-grid" : undefined}>
          <div>
            {kicker && <Kicker>{kicker}</Kicker>}
            <h1 data-hero-title data-hero-el>{title}</h1>
            {sub && <p className="sub" data-hero-el data-hero-fade>{sub}</p>}
            {children && <div data-hero-el data-hero-fade>{children}</div>}
          </div>
          {aside && <div data-hero-el data-hero-fade>{aside}</div>}
        </div>
      </div>
    </section>
  );
}

export function HeroButtons({ primary = { href: "/free-audit", label: "Get a free audit" }, secondary }: { primary?: { href: string; label: string }; secondary?: { href: string; label: string } }) {
  return (
    <div className="hero-cta">
      <Link href={primary.href} className="btn b-volt magnetic"><span className="fill" />{primary.label}<Icon name="arrow" /></Link>
      {secondary && <Link href={secondary.href} className="btn b-line"><span className="fill" />{secondary.label}</Link>}
    </div>
  );
}

export function FinalCta({ title = "Let's check your website's vitals", sub, kind = "audit", compact = false }: { title?: string; sub?: string; kind?: "audit" | "contact"; compact?: boolean }) {
  return (
    <section className={`final sheet${compact ? " compact" : ""}`} id="contact-form">
      <div className="c final-c">
        <div>
          <Kicker>{kind === "audit" ? "Free audit" : "Contact"}</Kicker>
          <h2 data-anim="lines">{title}</h2>
          <p className="sub">{sub || `Send your URL. Within ${site.auditTime} you get a short video and report showing what to fix first.`}</p>
          <ul className="checks">
            <li><Icon name="tick" />Speed and mobile experience</li>
            <li><Icon name="tick" />SEO issues and quick wins</li>
            <li><Icon name="tick" />How AI tools see your brand</li>
            <li><Icon name="tick" />Store setup and conversion gaps</li>
          </ul>
        </div>
        <LeadForm kind={kind} />
      </div>
    </section>
  );
}
