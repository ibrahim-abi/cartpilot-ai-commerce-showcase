import Image from "next/image";
import Link from "next/link";

import { CTASection } from "@/components/cta-section";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { comparisonRows, features, platforms } from "@/lib/site-data";

export const metadata = {
  title: "Features",
  description: "Explore CartPilot AI features for analytics, recommendations, support, lifecycle automation, and integration workflows.",
};

const clientDeliverables = [
  "Homepage flow that explains the product visually",
  "Feature cards with modules and business outcomes",
  "Reusable detail pages for each AI use case",
  "Integration story that makes the product feel deployable",
];

export default function FeaturesPage() {
  return (
    <>
      <div className="container">
        <PageHero
          eyebrow="Product Information"
          title="Feature pages with enough depth to support demos, proposals, and client trust."
          description="This page is structured to explain the product like a real system: what each capability does, who it helps, and how it connects to platforms, data, and measurable outcomes."
          secondaryHref="/pricing"
          secondaryLabel="View Pricing"
          highlights={[
            "Breaks the platform into clear feature groups",
            "Shows who each capability is for",
            "Connects features to measurable business outcomes",
          ]}
        />
      </div>

      <section className="container section feature-hero-layout">
        <div className="showcase-visual-card">
          <Image
            src="/illustrations/analytics-command.svg"
            alt="Analytics visualization for the CartPilot AI feature page"
            width={1200}
            height={900}
            className="showcase-image"
          />
        </div>
        <div className="comparison-card">
          <p className="eyebrow">Why It Reads Better</p>
          <h3>This is more than a list of AI buzzwords.</h3>
          <div className="comparison-table">
            {comparisonRows.map((row) => (
              <div key={row.capability} className="comparison-row">
                <strong>{row.capability}</strong>
                <span>{row.standard}</span>
                <span>{row.ai}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container section">
        <SectionHeading
          eyebrow="Feature Modules"
          title="Core capabilities presented like a proper product suite."
          description="Each capability includes its audience, outcomes, modules, and path to a deeper detail page."
        />
        <div className="feature-grid">
          {features.map((feature) => (
            <article key={feature.slug} className="feature-card large">
              <p className="feature-audience">{feature.audience}</p>
              <h3>{feature.name}</h3>
              <p>{feature.summary}</p>
              <ul>
                {feature.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <div className="module-chips">
                {feature.modules.map((module) => (
                  <span key={module}>{module}</span>
                ))}
              </div>
              <p className="feature-outcome">{feature.outcome}</p>
              <Link href={`/details/${feature.slug}`} className="text-link">
                Read full solution detail
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="container section two-column">
        <div>
          <SectionHeading
            eyebrow="Architecture"
            title="The product logic is easy to explain to a buyer."
            description="Visual and copy structure work together here: platforms feed the data layer, the AI layer interprets it, and the output appears in dashboards and automation flows."
          />
          <div className="platform-grid compact">
            {platforms.map((platform) => (
              <article key={platform.name} className="platform-card">
                <h3>{platform.name}</h3>
                <p>{platform.description}</p>
              </article>
            ))}
          </div>
        </div>
        <div className="deliverable-card">
          <p className="eyebrow">Client Deliverables</p>
          <h3>What this feature architecture helps you sell.</h3>
          <ul>
            {clientDeliverables.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container section">
        <SectionHeading
          eyebrow="How Modules Connect"
          title="A simple product concept buyers can understand quickly."
          description="The site explains a clear sequence: integrate systems, read signals, apply AI logic, then surface outputs in dashboards and workflows."
        />
        <div className="workflow-grid">
          <article>
            <h3>1. Connect platforms</h3>
            <p>Storefronts, marketplaces, CRM tools, and support systems create one commerce signal layer.</p>
          </article>
          <article>
            <h3>2. Interpret demand</h3>
            <p>AI models analyze behavior, order patterns, segment quality, and operational friction.</p>
          </article>
          <article>
            <h3>3. Trigger product outputs</h3>
            <p>Dashboards, recommendations, support logic, and lifecycle actions appear as polished product modules.</p>
          </article>
        </div>
      </section>

      <div className="container section">
        <CTASection
          title="Turn the feature page into a stronger product explanation for client conversations."
          description="It now works as a proper information page, not just a placeholder section."
          primaryLabel="Get a Client Demo Link"
          secondaryLabel="See Pricing"
          secondaryHref="/pricing"
        />
      </div>
    </>
  );
}
