import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CTASection } from "@/components/cta-section";
import { FAQAccordion } from "@/components/faq-accordion";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { detailEntries, getDetailEntry } from "@/lib/site-data";

type DetailPageProps = {
  params: Promise<{ slug: string }>;
};

const detailVisuals: Record<string, string> = {
  "ai-analytics": "/illustrations/analytics-command.svg",
  "ai-product-recommendations": "/illustrations/recommendation-engine.svg",
  "ai-customer-support": "/illustrations/support-copilot.svg",
  "ai-marketing-automation": "/illustrations/product-showcase.svg",
  "platform-integrations": "/illustrations/integration-hub.svg",
};

export async function generateStaticParams() {
  return detailEntries.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: DetailPageProps) {
  const { slug } = await params;
  const entry = getDetailEntry(slug);

  if (!entry) {
    return {};
  }

  return {
    title: entry.name,
    description: entry.overview,
  };
}

export default async function DetailPage({ params }: DetailPageProps) {
  const { slug } = await params;
  const entry = getDetailEntry(slug);

  if (!entry) {
    notFound();
  }

  const visual = detailVisuals[entry.slug] ?? "/illustrations/product-showcase.svg";

  return (
    <>
      <div className="container">
        <PageHero
          eyebrow="Solution Detail"
          title={entry.name}
          description={entry.tagline}
          secondaryHref="/features"
          secondaryLabel="All Features"
          highlights={[
            "Explains the problem this module solves",
            "Shows workflow, deliverables, and outcomes",
            "Helps buyers understand one feature in depth",
          ]}
        />
      </div>

      <section className="container section detail-hero-layout">
        <div>
          <SectionHeading eyebrow="Overview" title="Why this solution matters." description={entry.overview} />
          <div className="detail-summary-card">
            <p className="eyebrow">Expected Outcomes</p>
            <ul>
              {entry.outcomes.map((outcome) => (
                <li key={outcome}>{outcome}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="showcase-visual-card">
          <Image src={visual} alt={`${entry.name} illustration`} width={1200} height={900} className="showcase-image" />
        </div>
      </section>

      <section className="container section detail-grid">
        <article className="detail-card">
          <h3>Pain points</h3>
          <ul>
            {entry.painPoints.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
        <article className="detail-card">
          <h3>Solution design</h3>
          <ul>
            {entry.solution.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
        <article className="detail-card">
          <h3>Key modules</h3>
          <ul>
            {entry.modules.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </section>

      <section className="container section two-column">
        <div className="trust-card">
          <p className="eyebrow">Workflow Concept</p>
          <h3>How the product flow is explained to the buyer.</h3>
          <ul>
            {entry.workflow.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="trust-card alt">
          <p className="eyebrow">Supported Platforms</p>
          <h3>Compatible environments for this solution story.</h3>
          <div className="inline-platforms">
            {entry.supportedPlatforms.map((platform) => (
              <span key={platform}>{platform}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="container section two-column">
        <div className="deliverable-card">
          <p className="eyebrow">Deliverables</p>
          <h3>What a client could expect to see in this module.</h3>
          <ul>
            {entry.deliverables.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="deliverable-card alt-surface">
          <p className="eyebrow">Use Cases</p>
          <h3>Where this feature story is most valuable.</h3>
          <ul>
            {entry.useCases.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container section">
        <SectionHeading
          eyebrow="Analytics Impact"
          title="What this solution adds to the broader product story."
          description="These points help the detail page connect back to business outcomes, not just UI modules."
        />
        <div className="workflow-grid">
          {entry.analyticsImpact.map((item) => (
            <article key={item}>
              <h3>{entry.name}</h3>
              <p>{item}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container section">
        <SectionHeading eyebrow="Explore More" title="Other AI commerce solution pages in the product." />
        <div className="workflow-grid">
          {detailEntries
            .filter((item) => item.slug !== entry.slug)
            .map((item) => (
              <article key={item.slug}>
                <h3>{item.name}</h3>
                <p>{item.tagline}</p>
                <Link href={`/details/${item.slug}`} className="text-link">
                  View detail page
                </Link>
              </article>
            ))}
        </div>
      </section>

      <section className="container section">
        <SectionHeading eyebrow="FAQs" title={`Questions about ${entry.name}.`} />
        <FAQAccordion items={entry.faqs} />
      </section>

      <div className="container section">
        <CTASection
          title={`Use ${entry.name} as a stronger product story in client demos.`}
          description="This page now explains the problem, workflow, deliverables, and outcomes instead of staying shallow."
          primaryLabel="Get Proposal"
          secondaryLabel="See Full Features"
        />
      </div>
    </>
  );
}
