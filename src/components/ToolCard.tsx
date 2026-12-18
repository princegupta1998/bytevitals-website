import Link from "next/link";
import { techLogos } from "@/lib/tech-logos";
import { isAffiliate, toolHref, type Tool } from "@/lib/tools";
import { TechMark } from "./Logos";
import Icon from "./Icon";
import { Monogram } from "./Logo";

/** Mark for a tool: Simple Icons logo when available, otherwise the first letter. */
function Mark({ t }: { t: Tool }) {
  const logo = t.logo ? techLogos.find((l) => l.slug === t.logo) : undefined;
  if (t.internal) return <Monogram className="tc-mono" tile="#3D4BFF" />;
  return <span className="tc-mark" aria-hidden="true">{logo ? <TechMark t={logo} size={26} /> : t.name.charAt(0)}</span>;
}

/** The outbound link. Affiliate links are marked sponsored (Google) and open in a new tab. */
export function ToolLink({ t, className, children }: { t: Tool; className?: string; children: React.ReactNode }) {
  if (t.internal) return <Link href={toolHref(t)} className={className}>{children}</Link>;
  const rel = isAffiliate(t) ? "sponsored nofollow noopener" : "noopener noreferrer";
  return (
    <a href={toolHref(t)} target="_blank" rel={rel} className={className}>
      {children}<span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export default function ToolCard({ t, compact = false }: { t: Tool; compact?: boolean }) {
  const aff = isAffiliate(t);
  return (
    <article className={`tool-card${t.internal ? " own" : ""}${compact ? " compact" : ""}`}>
      <div className="tc-top">
        <Mark t={t} />
        <div>
          <h3>{t.name}</h3>
          <p className="tc-what">{t.what}</p>
        </div>
        {t.pick && !t.internal && <span className="tc-pick">Our pick</span>}
      </div>
      <p className="tc-why">{t.why}</p>
      {!compact && (
        <ul className="tc-good" aria-label="Good for">{t.goodFor.map((g) => <li key={g}>{g}</li>)}</ul>
      )}
      {t.notFor && <p className="tc-not"><b>Not ideal for:</b> {t.notFor}</p>}
      {(t.offer || t.coupon) && (
        <p className="tc-coupon">
          {t.offer && <><b>{t.offer.charAt(0).toUpperCase() + t.offer.slice(1)}</b> when you buy through our link{t.coupon ? "" : "."}</>}
          {t.coupon && <>{t.offer ? ", or with referral code " : "Referral code "}<b className="tc-code">{t.coupon}</b>.</>}
        </p>
      )}
      <div className="tc-foot">
        <ToolLink t={t} className={`btn ${t.internal ? "b-volt" : "b-dark"}`}><span className="fill" />{t.cta}<Icon name="arrow" /></ToolLink>
        {aff && <small>{t.coupon ? "Referral link" : "Affiliate link"}</small>}
      </div>
    </article>
  );
}
