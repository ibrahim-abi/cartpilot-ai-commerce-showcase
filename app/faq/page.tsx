import { FAQAccordion } from "@/components/faq-accordion";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { faqs } from "@/lib/site-data";

export const metadata = {
  title: "FAQ",
  description: "Frequently asked questions about CartPilot AI and using the site as an AI commerce product showcase.",
};

export default function FAQPage() {
  return (
    <>
      <div className="container">
        <PageHero
          eyebrow="FAQ"
          title="Answers to the questions buyers often ask before they hire or book a demo."
          description="The FAQ is written to reduce friction in proposals and product conversations by clarifying scope, platforms, implementation, and positioning."
          secondaryHref="/contact"
          secondaryLabel="Ask About Your Use Case"
          highlights={[
            "Answers common client questions early",
            "Clarifies scope and platform compatibility",
            "Makes the site feel more complete and trustworthy",
          ]}
        />
      </div>
      <section className="container section two-column">
        <div>
          <FAQAccordion items={faqs} />
        </div>
        <aside className="deliverable-card">
          <p className="eyebrow">Why This Page Matters</p>
          <h3>It helps the showcase feel more complete.</h3>
          <p>
            Buyers often judge quality through small details. A strong FAQ page adds confidence, answers obvious
            objections early, and makes the product look more considered.
          </p>
        </aside>
      </section>

      <section className="container section">
        <SectionHeading
          eyebrow="Need More Detail?"
          title="The FAQ supports sales conversations, onboarding, and client trust."
          description="A dedicated FAQ page helps the website feel complete and makes it easier for visitors to understand scope, delivery, and platform compatibility."
        />
        <div className="workflow-grid">
          <article>
            <h3>Sales support</h3>
            <p>Answer early objections before a buyer needs to ask them directly.</p>
          </article>
          <article>
            <h3>Project clarity</h3>
            <p>Explain what is included in the product story and how it can be expanded later.</p>
          </article>
          <article>
            <h3>Platform trust</h3>
            <p>Show visitors that the solution is built with real e-commerce use cases in mind.</p>
          </article>
        </div>
      </section>
    </>
  );
}
