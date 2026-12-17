import Image from "next/image";
import type { CSSProperties } from "react";
import { domainOf, industryOf, type PortfolioItem } from "@/lib/portfolio";
import { mediaOf } from "@/lib/work-media";

/**
 * Project preview: the real website in a browser frame. On hover (or keyboard focus of the
 * surrounding link) the screenshot scrolls through the whole page. Optionally shows the
 * mobile version in a phone. Falls back to an illustrated preview when there's no image.
 */
export default function SitePreview({
  p,
  sizes = "(max-width: 720px) 100vw, 50vw",
  phone = false,
  priority = false,
}: {
  p: PortfolioItem;
  sizes?: string;
  phone?: boolean;
  priority?: boolean;
}) {
  const ind = industryOf(p.industry);
  const m = mediaOf(p.id);

  if (m) {
    // Scroll speed scales with page length: about 1.4s per screen.
    const style = { "--dur": `${Math.min(9, Math.max(3, (m.h / m.w) * 1.4)).toFixed(1)}s` } as CSSProperties;
    const showPhone = phone && m.mobile && m.mw && m.mh;
    return (
      <div className={`sp sp-real ${ind.theme}${showPhone ? " has-phone" : ""}`} style={style}>
        <div className="sp-browser">
          <div className="sp-bar" aria-hidden="true"><i /><i /><i /><span>{domainOf(p.url)}</span></div>
          <div className="sp-view">
            <Image className="sp-shot" src={m.shot} width={m.w} height={m.h} sizes={sizes} priority={priority} alt={`${p.name} website, desktop view`} />
          </div>
        </div>
        {showPhone && (
          <div className="sp-phone">
            <div className="sp-phone-screen">
              <Image src={m.mobile!} width={m.mw!} height={m.mh!} sizes="(max-width: 720px) 30vw, 180px" alt={`${p.name} website on a phone`} />
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`sp ${ind.theme}`}>
      <div className="sp-browser" aria-hidden="true">
        <div className="sp-bar"><i /><i /><i /><span>{domainOf(p.url)}</span></div>
        <div className="sp-body">
          <div className="sp-nav"><b>{p.name}</b><span /><span /><span /></div>
          <div className="sp-hero">
            <div>
              <em>{p.about}</em>
              <div className="sp-l" /><div className="sp-l s" />
              <span className="sp-btn" />
            </div>
            <div className="sp-art" />
          </div>
          <div className="sp-row"><i /><i /><i /></div>
        </div>
      </div>
    </div>
  );
}
