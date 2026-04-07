import Link from "next/link";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  highlights?: string[];
};

const defaultHighlights = [
  "Clear page overview",
  "Professional responsive layout",
  "Built to support real client conversations",
];

export function PageHero({
  eyebrow,
  title,
  description,
  primaryHref = "/contact",
  primaryLabel = "Get Proposal",
  secondaryHref = "/features",
  secondaryLabel = "View Features",
  highlights = defaultHighlights,
}: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="page-hero-main">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="page-hero-copy">{description}</p>
        <div className="hero-actions">
          <Link href={primaryHref} className="button button-primary">
            {primaryLabel}
          </Link>
          <Link href={secondaryHref} className="button button-secondary">
            {secondaryLabel}
          </Link>
        </div>
      </div>

      <aside className="page-hero-side">
        <p className="eyebrow">Quick Overview</p>
        <div className="page-hero-points">
          {highlights.map((item, index) => (
            <article key={item} className="page-hero-point">
              <span>{`0${index + 1}`}</span>
              <p>{item}</p>
            </article>
          ))}
        </div>
      </aside>
    </section>
  );
}
