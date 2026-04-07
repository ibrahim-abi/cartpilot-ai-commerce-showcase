import { ContactForm } from "@/components/contact-form";
import { SectionHeading } from "@/components/section-heading";
import { PageHero } from "@/components/page-hero";

export const metadata = {
  title: "Contact",
  description: "Request a proposal or demo for the CartPilot AI product showcase website.",
};

const checkpoints = [
  "Review the product angle you want to sell: analytics, recommendations, support, or a full platform pitch",
  "Choose whether the site should read like a SaaS brand, a white-label product, or a premium service offer",
  "Map the pages, visuals, and delivery depth needed for proposals, portfolios, or live demos",
];

const prepItems = [
  "Your brand name or preferred placeholder",
  "The main client type you want to attract",
  "Any screenshots, references, or feature ideas you already have",
];

const requestTypes = [
  {
    title: "Full product website",
    description: "A complete multi-page AI commerce website for demos, client presentations, or white-label delivery.",
  },
  {
    title: "Single feature showcase",
    description: "A focused product page for analytics, recommendations, customer support, or another AI workflow.",
  },
  {
    title: "Proposal-ready redesign",
    description: "An improved version of an existing AI or SaaS site so it looks more professional and easier to understand.",
  },
];

export default function ContactPage() {
  return (
    <>
      <div className="container">
        <PageHero
          eyebrow="Contact"
          title="Start with a product showcase that looks stronger in front of buyers."
          description="Use this page to turn your AI commerce idea into a polished website you can share in client chats, proposals, and demos."
          secondaryHref="/details/ai-analytics"
          secondaryLabel="See Analytics Detail"
          highlights={[
            "Great for new product showcases",
            "Useful for redesign and proposal work",
            "Supports custom AI commerce project requests",
          ]}
        />
      </div>

      <section className="container section contact-layout">
        <ContactForm />
        <aside className="contact-sidebar">
          <p className="eyebrow">What We Cover</p>
          <h3>Your first working session includes:</h3>
          <ul>
            {checkpoints.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="sidebar-note">
            <strong>Helpful before we start</strong>
            <ul>
              {prepItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </aside>
      </section>

      <section className="container section">
        <SectionHeading
          eyebrow="Common Requests"
          title="What people usually ask for on this page."
          description="These request types help visitors understand that the contact page is for real project discussions, not just a generic form."
        />
        <div className="workflow-grid">
          {requestTypes.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
