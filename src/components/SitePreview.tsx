import Image from "next/image";
import { domainOf, industryOf, type PortfolioItem } from "@/lib/portfolio";

/** Browser-frame preview for a portfolio project. Uses a real screenshot when one is provided. */
export default function SitePreview({ p, sizes = "(max-width: 720px) 100vw, 50vw" }: { p: PortfolioItem; sizes?: string }) {
  const ind = industryOf(p.industry);
  return (
    <div className={`sp ${ind.theme}`}>
      <div className="sp-browser" aria-hidden={p.image ? undefined : true}>
        <div className="sp-bar"><i /><i /><i /><span>{domainOf(p.url)}</span></div>
        <div className="sp-body">
          {p.image ? (
            <Image src={p.image} alt={`${p.name} website`} fill sizes={sizes} style={{ objectFit: "cover", objectPosition: "top" }} />
          ) : (
            <>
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
            </>
          )}
        </div>
      </div>
    </div>
  );
}
