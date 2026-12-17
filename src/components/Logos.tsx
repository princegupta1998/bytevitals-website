import Image from "next/image";
import { mediaOf } from "@/lib/work-media";
import { techLogos, type TechLogo } from "@/lib/tech-logos";
import type { PortfolioItem } from "@/lib/portfolio";

/** A client's logo on a tile; light logos get a dark tile so they stay visible. */
export function ClientLogo({ p, size = "md" }: { p: PortfolioItem; size?: "sm" | "md" | "lg" }) {
  const m = mediaOf(p.id);
  if (!m?.logo || !m.lw || !m.lh) {
    return <span className={`lt lt-${size} lt-text`} aria-hidden="true">{p.name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2)}</span>;
  }
  return (
    <span className={`lt lt-${size}${m.tone === "dark" ? " lt-dark" : ""}`}>
      <Image src={m.logo} width={m.lw} height={m.lh} alt={`${p.name} logo`} sizes="160px" />
    </span>
  );
}

/** One technology mark as an inline SVG in its brand colour (or white on dark backgrounds). */
export function TechMark({ t, mono = false, size = 22 }: { t: TechLogo; mono?: boolean; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} role="img" aria-label={t.title} style={{ flex: "none" }}>
      <path d={t.path} fill={mono ? "currentColor" : t.hex === "#000000" ? "#05061A" : t.hex} />
    </svg>
  );
}

/** Pick technology logos by slug, in the order given. */
export const pickTech = (slugs: string[]) => slugs.map((s) => techLogos.find((t) => t.slug === s)).filter((t): t is TechLogo => !!t);
