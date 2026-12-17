import { featuredWork, industryOf } from "@/lib/portfolio";
import Icon from "./Icon";
import SitePreview from "./SitePreview";
import { ClientLogo } from "./Logos";

/** Bento grid of standout projects. */
export default function FeaturedWork() {
  const items = featuredWork();
  return (
    <ul className="fw" data-anim="stagger">
      {items.map((p, i) => (
        <li key={p.id} className={`fw-item fw-${i + 1}`}>
          <a href={p.url} target="_blank" rel="noopener noreferrer" className="fw-card" data-cursor="Visit">
            <SitePreview p={p} phone={i === 0} priority={i === 0} sizes={i === 0 ? "(max-width: 720px) 100vw, 60vw" : "(max-width: 720px) 100vw, 30vw"} />
            <div className="fw-info">
              <ClientLogo p={p} size="md" />
              <div className="fw-text">
                <small>{industryOf(p.industry).name}</small>
                <h3>{p.name}</h3>
                <p>{p.about}</p>
              </div>
              <span className="fw-go"><Icon name="arrow" /></span>
            </div>
            <span className="sr-only"> (opens the live website in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
