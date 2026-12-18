import Image from "next/image";
import { mediaOf } from "@/lib/work-media";
import { techLogos, type TechLogo } from "@/lib/tech-logos";
import type { PortfolioItem } from "@/lib/portfolio";

/** A client's logo on a tile; light logos get a dark tile so they stay visible. */
/**
 * Logo boxes per tile size. Logos are sized by visual area, not width, so a wide wordmark
 * and a compact icon look equally heavy (the standard way to balance a logo wall).
 */
const LOGO_BOX = {
  sm: { w: 44, h: 26, area: 330 },
  md: { w: 56, h: 32, area: 540 },
  lg: { w: 132, h: 54, area: 3000 },
} as const;

export function logoSize(lw: number, lh: number, size: keyof typeof LOGO_BOX) {
  const b = LOGO_BOX[size], ratio = lw / lh;
  let h = Math.min(b.h, Math.sqrt(b.area / ratio));
  let w = h * ratio;
  if (w > b.w) { w = b.w; h = w / ratio; }
  return { width: Math.round(w), height: Math.round(h) };
}

export function ClientLogo({ p, size = "md" }: { p: PortfolioItem; size?: "sm" | "md" | "lg" }) {
  const m = mediaOf(p.id);
  if (!m?.logo || !m.lw || !m.lh) {
    // No usable logo file: show the brand name (initials on small tiles).
    const label = size === "lg" ? p.name : p.name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2);
    return <span className={`lt lt-${size} lt-text${size === "lg" ? " lt-name" : ""}`} aria-hidden="true">{label}</span>;
  }
  return (
    <span className={`lt lt-${size}`}>
      <Image src={m.logo} width={m.lw} height={m.lh} alt={`${p.name} logo`} sizes="160px" style={logoSize(m.lw, m.lh, size)} />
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
