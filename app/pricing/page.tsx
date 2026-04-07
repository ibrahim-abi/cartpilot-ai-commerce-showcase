import Link from "next/link";

import { CTASection } from "@/components/cta-section";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { pricingTiers } from "@/lib/site-data";

export const metadata = {
  title: "Pricing",
  description: "Explore CartPilot AI pricing tiers for product demos, client launch websites, and white-label builds.",
};

const pricingNotes = [
  "Good for freelancers who need a sharper product link for client outreach",
  "Suitable for agencies packaging AI commerce as a service or a white-label offer",
  "Flexible enough to position as either a productized service or a SaaS-style demo",
];

export default function PricingPage() {
  return (
    <>
      <div className="container">
        <PageHero
          eyebrow="Pricing"
          title="Packages that work for demos, proposals, and full client-facing product sites."
          description="The pricing page is written to support sales conversations, not just list numbers. Each package helps a buyer understand the level of detail and positioning they receive."
          secondaryHref="/contact"
          secondaryLabel="Talk About Your Project"
          highlights={[
            "Simple packages for different project sizes",
            "Useful for freelancers, agencies, and white-label work",
            "Explains what a buyer gets at each level",
          ]}
        />
      </div>

      <section className="container section pricing-grid">
        {pricingTiers.map((tier) => (
          <article key={tier.name} className="pricing-card">
            <p className="eyebrow">{tier.name}</p>
            <h2>
              {tier.price}
              <span>{tier.cadence}</span>
            </h2>
            <p>{tier.description}</p>
            <ul>
              {tier.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <Link href="/contact" className="button button-primary">
              Choose {tier.name}
            </Link>
          </article>
        ))}
      </section>

      <section className="container section">
        <SectionHeading
          eyebrow="What This Helps You Do"
          title="Use pricing to support positioning, not just transactions."
          description="A clearer package structure helps clients understand whether they are buying a demo website, a full showcase, or a custom white-label version."
        />
        <div className="workflow-grid">
          {pricingNotes.map((item) => (
            <article key={item}>
              <h3>Commercial fit</h3>
              <p>{item}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="container section">
        <CTASection
          title="Need the product story adapted to your own brand or niche?"
          description="The white-label path can adjust the copy, feature emphasis, design tone, and client workflow to fit your offer."
          primaryLabel="Request Custom Quote"
        />
      </div>
    </>
  );
}
