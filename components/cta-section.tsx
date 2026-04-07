import Link from "next/link";

type CTASectionProps = {
  title: string;
  description: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export function CTASection({
  title,
  description,
  primaryLabel = "Get Proposal",
  primaryHref = "/contact",
  secondaryLabel = "Explore Features",
  secondaryHref = "/features",
}: CTASectionProps) {
  return (
    <section className="cta-band">
      <div>
        <p className="eyebrow">Next Step</p>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      <div className="cta-actions">
        <Link href={primaryHref} className="button button-primary">
          {primaryLabel}
        </Link>
        <Link href={secondaryHref} className="button button-secondary">
          {secondaryLabel}
        </Link>
      </div>
    </section>
  );
}
