import Image from "next/image";
import Link from "next/link";

import { CTASection } from "@/components/cta-section";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { detailEntries, platforms } from "@/lib/site-data";

export const metadata = {
  title: "Solutions",
  description: "Explore AI commerce solutions for analytics, recommendations, customer support, marketing automation, and platform integrations.",
};

const solutionBenefits = [
  "Each solution page explains the problem, the workflow, and the business outcome.",
  "The platform is presented in simple language for store owners and buyers.",
  "Every module supports major e-commerce platforms and future expansion.",
];

export default function SolutionsPage() {
  return (
    <>
      <div className="container">
        <PageHero
          eyebrow="Solutions"
          title="AI commerce solutions organized in a way buyers can understand quickly."
          description="This page groups the main modules of the platform so visitors can explore analytics, product recommendations, support automation, marketing flows, and integrations without getting lost."
          secondaryHref="/contact"
          secondaryLabel="Talk About Your Project"
          highlights={[
            "One page overview of all major solution areas",
            "Simple path into each detailed module page",
            "Helps buyers understand the full product scope faster",
          ]}
        />
      </div>

      <section className="container section feature-hero-layout">
        <div className="showcase-visual-card">
          <Image
            src="/photos/woman-typing.png"
            alt="Professional working image for the CartPilot AI solutions page"
            width={1400}
            height={900}
            className="showcase-image"
          />
        </div>
        <div className="deliverable-card">
          <p className="eyebrow">Why This Page Exists</p>
          <h3>It turns a list of features into a clear solutions overview.</h3>
          <ul>
            {solutionBenefits.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container section">
        <SectionHeading
          eyebrow="Solution Modules"
          title="Explore the core AI capabilities of the platform."
          description="Each card opens a dedicated detail page with pain points, workflow logic, deliverables, and expected business outcomes."
        />
        <div className="feature-grid">
          {detailEntries.map((entry) => (
            <article key={entry.slug} className="feature-card large">
              <p className="feature-audience">Solution module</p>
              <h3>{entry.name}</h3>
              <p>{entry.overview}</p>
              <ul>
                {entry.modules.slice(0, 4).map((module) => (
                  <li key={module}>{module}</li>
                ))}
              </ul>
              <div className="module-chips">
                {entry.supportedPlatforms.slice(0, 4).map((platform) => (
                  <span key={platform}>{platform}</span>
                ))}
              </div>
              <div className="feature-footer">
                <span>{entry.tagline}</span>
                <Link href={`/details/${entry.slug}`}>View solution</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="container section two-column">
        <div>
          <SectionHeading
            eyebrow="Platform Fit"
            title="These solutions are built to work across the platforms stores already use."
            description="That makes the product easier to explain and easier to position as a serious AI integration offer."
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
        <div className="trust-card">
          <p className="eyebrow">How Buyers Use This</p>
          <h3>The solutions section supports both product demos and service sales.</h3>
          <ul>
            <li>Store owners can understand where AI fits into their operations.</li>
            <li>Agencies can present individual modules as scoped service offers.</li>
            <li>Freelancers can share one page that explains the full product range clearly.</li>
          </ul>
        </div>
      </section>

      <div className="container section">
        <CTASection
          title="Need a custom solution page or industry-specific AI workflow?"
          description="The solutions structure is reusable, so more modules can be added without redesigning the whole site."
          primaryLabel="Request a Custom Flow"
          secondaryLabel="Explore Pricing"
          secondaryHref="/pricing"
        />
      </div>
    </>
  );
}
