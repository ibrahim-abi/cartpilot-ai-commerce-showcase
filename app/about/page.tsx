import Image from "next/image";

import { CTASection } from "@/components/cta-section";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { platforms } from "@/lib/site-data";

export const metadata = {
  title: "About",
  description: "Learn about CartPilot AI, the product vision, and why the site is structured as a serious AI commerce showcase.",
};

const principles = [
  {
    title: "Visual credibility matters",
    description: "If the website looks generic, the product feels generic. This brand is designed to feel more product-grade from the first scroll.",
  },
  {
    title: "Detail builds trust",
    description: "Each major capability is explained through workflows, deliverables, and platform coverage so buyers can understand the depth.",
  },
  {
    title: "Use it in sales conversations",
    description: "The site is strong enough to support proposals, portfolio links, discovery calls, and white-label client presentations.",
  },
];

const teamStats = [
  { label: "Core product stories", value: "5" },
  { label: "Platform pathways", value: "5+" },
  { label: "Visual modules", value: "20+" },
];

const deliveryModel = [
  "Discovery around the buyer's platform stack and commercial goals",
  "Selection of the first hero use case: analytics, recommendations, support, or lifecycle automation",
  "Delivery of a product flow that looks real enough to support demos and proposals",
  "Expansion into additional modules without redesigning the entire story",
];

export default function AboutPage() {
  return (
    <>
      <div className="container">
        <PageHero
          eyebrow="About CartPilot AI"
          title="A product showcase built to look stronger in client conversations."
          description="CartPilot AI presents an AI commerce solution with enough depth, structure, and visualization to feel like a real platform. The goal is to help you showcase what you can build, not just describe it."
          highlights={[
            "Explains the product story clearly",
            "Designed for proposals, demos, and portfolio links",
            "Supports multi-platform AI commerce positioning",
          ]}
        />
      </div>

      <section className="container section about-story-layout">
        <div>
          <SectionHeading
            eyebrow="Story"
            title="Designed for freelancers, agencies, and product builders who need better first impressions."
            description="Many AI websites feel thin because they lean on buzzwords instead of product logic. This one is intentionally built around believable modules, visual storytelling, and clear implementation thinking."
          />
          <p className="body-copy">
            That makes it useful in proposal links, portfolio pages, sales calls, and white-label demos. Buyers can
            quickly understand what the product does, how it works, which platforms it supports, and why it feels more
            serious than a template landing page.
          </p>
        </div>
        <div className="showcase-visual-card">
          <Image
            src="/illustrations/product-showcase.svg"
            alt="Product showcase composition for CartPilot AI"
            width={1200}
            height={900}
            className="showcase-image"
          />
        </div>
      </section>

      <section className="container section">
        <SectionHeading
          eyebrow="Positioning"
          title="The site behaves like a product, while still helping you sell a service."
          description="That balance is important for Fiverr and Upwork style sales. Buyers want to see something polished, but they also want clarity on what they would actually receive."
        />
        <div className="principles-grid">
          {principles.map((principle) => (
            <article key={principle.title} className="principle-card">
              <h3>{principle.title}</h3>
              <p>{principle.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container section two-column">
        <div className="about-panel">
          {teamStats.map((item) => (
            <article key={item.label}>
              <strong>{item.value}</strong>
              <p>{item.label}</p>
            </article>
          ))}
        </div>
        <div className="trust-card">
          <p className="eyebrow">Delivery Model</p>
          <h3>How the showcase can be presented to buyers.</h3>
          <ul>
            {deliveryModel.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container section two-column">
        <div className="trust-card alt">
          <p className="eyebrow">Platform Fit</p>
          <h3>The story works because the integration layer feels believable.</h3>
          <p>
            CartPilot AI is not positioned as a one-store gimmick. It explains how the product could work across
            owned stores, marketplaces, CRMs, support tools, and operational systems.
          </p>
          <div className="inline-platforms">
            {platforms.map((platform) => (
              <span key={platform.name}>{platform.name}</span>
            ))}
          </div>
        </div>
        <div className="showcase-visual-card">
          <Image
            src="/illustrations/integration-hub.svg"
            alt="Integration hub illustration showing connected commerce platforms"
            width={1200}
            height={900}
            className="showcase-image"
          />
        </div>
      </section>

      <div className="container section">
        <CTASection
          title="Turn this into the product link you send when a buyer asks what you have built."
          description="The structure, visuals, and detail are all set up to help the work look more premium and more complete."
          primaryLabel="Get a Proposal Page"
          secondaryLabel="Review Features"
        />
      </div>
    </>
  );
}
