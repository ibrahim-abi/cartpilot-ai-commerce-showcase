import Image from "next/image";
import Link from "next/link";

import { AnalyticsShowcase } from "@/components/analytics-showcase";
import { CTASection } from "@/components/cta-section";
import { FAQAccordion } from "@/components/faq-accordion";
import { HomeSlider } from "@/components/home-slider";
import { SectionHeading } from "@/components/section-heading";
import {
  faqs,
  features,
  homeSlides,
  launchDeliverables,
  platforms,
  processSteps,
  proofCards,
  showcaseCards,
  testimonials,
} from "@/lib/site-data";

const heroShowcasePoints = [
  {
    title: "Clear product message",
    description: "The first screen now explains what the platform does for online stores in direct language.",
  },
  {
    title: "Professional visuals",
    description: "Real workspace and operations imagery helps the product feel more grounded and more credible.",
  },
  {
    title: "Easy to understand",
    description: "Visitors can quickly see analytics, automation, recommendations, and operations as separate value areas.",
  },
];

const heroAudience = ["Shopify stores", "WooCommerce brands", "Magento teams", "Custom platforms"];

const heroBenefitList = [
  "Connect store data from major e-commerce platforms",
  "Understand sales, customers, campaigns, and operations faster",
  "Use AI for recommendations, support, and marketing automation",
  "Improve inventory planning and fulfillment visibility",
];

const audienceCards = [
  {
    title: "For store owners",
    description: "Use AI to understand revenue, customer behavior, product demand, and support performance without relying on disconnected reports.",
    image: "/photos/laptop-office.jpg",
  },
  {
    title: "For agencies and freelancers",
    description: "Present AI commerce services more professionally with a clear product story, feature explanation, and proposal-friendly structure.",
    image: "/photos/strategy-workspace.jpg",
  },
  {
    title: "For operations teams",
    description: "Track inventory, warehouse flow, and order-related signals so AI is useful for day-to-day commerce decisions too.",
    image: "/photos/warehouse-goods.jpg",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="hero-section container">
        <div className="hero-copy">
          <p className="eyebrow">AI Integration for E-commerce Platforms</p>
          <div className="hero-audience-row">
            {heroAudience.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          <h1>
            Use AI to grow, automate, and manage your <span className="hero-highlight">online store more intelligently.</span>
          </h1>
          <p className="hero-text">
            CartPilot AI is an AI-powered e-commerce platform concept for Shopify, WooCommerce, Magento, and custom
            stores. It helps businesses analyze performance, automate support and marketing, recommend products, and
            improve inventory decisions through one connected system.
          </p>
          <ul className="hero-purpose-list">
            {heroBenefitList.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="hero-actions">
            <Link href="/contact" className="button button-primary">
              Get Proposal Link
            </Link>
            <Link href="/features" className="button button-secondary">
              Explore Product Flow
            </Link>
          </div>
          <div className="hero-proof">
            <span>Product-style presentation</span>
            <span>Portfolio-ready detail pages</span>
            <span>Visual AI commerce storytelling</span>
          </div>
          <div className="hero-detail-grid">
            {heroShowcasePoints.map((item) => (
              <article key={item.title} className="hero-detail-card">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
        <HomeSlider slides={homeSlides} />
      </section>

      <section className="container section">
        <SectionHeading
          eyebrow="Purpose"
          title="What this platform actually helps an e-commerce business do."
          description="The goal of this website is simple: explain the AI product in plain language so buyers can understand the value quickly."
        />
        <div className="proof-grid">
          {proofCards.map((card) => (
            <article key={card.title} className="proof-card">
              <p>{card.title}</p>
              <strong>{card.value}</strong>
              <span>{card.note}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="container section">
        <SectionHeading
          eyebrow="Platform Coverage"
          title="Built around the real e-commerce stack, not a fake one-product demo."
          description="The product story covers storefronts, marketplaces, CRMs, support tools, and custom systems so buyers immediately understand where it fits."
        />
        <div className="platform-grid">
          {platforms.map((platform) => (
            <article key={platform.name} className="platform-card">
              <h3>{platform.name}</h3>
              <p>{platform.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container section">
        <SectionHeading
          eyebrow="Who It Helps"
          title="Built for teams that run, grow, or deliver e-commerce platforms."
          description="These image-led cards make it easier to understand who the product is for and why the platform matters."
        />
        <div className="audience-grid">
          {audienceCards.map((card) => (
            <article key={card.title} className="audience-card">
              <div className="audience-image-wrap">
                <Image src={card.image} alt={card.title} width={1200} height={800} className="audience-image" />
              </div>
              <div className="audience-copy">
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="container section concept-layout">
        <div>
          <SectionHeading
            eyebrow="Concept"
            title="How the product works, step by step."
            description="Instead of vague AI claims, this section explains how the commerce data layer, AI reasoning, dashboards, and automations connect."
          />
          <div className="process-grid">
            {processSteps.map((step) => (
              <article key={step.step} className="process-card">
                <span>{step.step}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <small>{step.result}</small>
              </article>
            ))}
          </div>
        </div>
        <aside className="deliverable-card">
          <p className="eyebrow">What Clients See</p>
          <h3>A product showcase that explains both the interface and the implementation idea.</h3>
          <ul>
            {launchDeliverables.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </aside>
      </section>

      <section className="container section showcase-layout">
        <div className="showcase-visual-card">
          <Image
            src="/illustrations/product-showcase.svg"
            alt="Showcase illustration for the CartPilot AI product website"
            width={1200}
            height={900}
            className="showcase-image"
          />
        </div>
        <div className="showcase-content">
          <SectionHeading
            eyebrow="Why This Sells Better"
            title="More detail, more proof, and better visuals than a generic AI landing page."
            description="The site is designed to help a buyer quickly understand the offer, trust the workflow, and imagine how the product would fit into a real commerce business."
          />
          <div className="showcase-card-grid">
            {showcaseCards.map((card) => (
              <article key={card.title} className="showcase-card">
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <ul>
                  {card.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container section">
        <SectionHeading
          eyebrow="Core Capabilities"
          title="Detailed feature blocks that look like a serious product, not just marketing copy."
          description="Each feature area has enough structure to support proposals, portfolio links, and deeper client conversations."
        />
        <div className="feature-grid">
          {features.map((feature) => (
            <article key={feature.slug} className="feature-card">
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
              <div className="feature-footer">
                <span>{feature.outcome}</span>
                <Link href={`/details/${feature.slug}`}>View detail</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="container section">
        <SectionHeading
          eyebrow="Analytics Visualization"
          title="A proper visual treatment for dashboards, insights, and decision support."
          description="This section makes the product feel real by showing metrics, movement, and AI-generated observations instead of abstract promises."
        />
        <AnalyticsShowcase />
      </section>

      <section className="container section">
        <SectionHeading
          eyebrow="Testimonials"
          title="Positioned to support real buyer conversations."
          align="center"
        />
        <div className="testimonial-grid">
          {testimonials.map((testimonial) => (
            <article key={testimonial.name} className="testimonial-card">
              <p>{testimonial.quote}</p>
              <strong>{testimonial.name}</strong>
              <span>{testimonial.role}</span>
              <em>{testimonial.result}</em>
            </article>
          ))}
        </div>
      </section>

      <section className="container section">
        <SectionHeading
          eyebrow="FAQs"
          title="Questions buyers may ask before they hire you or book a demo."
          description="These answers make the product feel more considered and reduce friction during sales conversations."
        />
        <FAQAccordion items={faqs} />
      </section>

      <div className="container section">
        <CTASection
          title="Use this product site to look more premium in proposals, demos, and portfolio links."
          description="The brand, visuals, and detail structure are all designed to support a stronger first impression with AI commerce clients."
          primaryLabel="Book a Client Demo"
          secondaryLabel="Review Pricing"
          secondaryHref="/pricing"
        />
      </div>
    </>
  );
}
