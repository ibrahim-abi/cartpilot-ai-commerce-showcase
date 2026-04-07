import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";

export const metadata = {
  title: "Terms",
  description: "Terms page for CartPilot AI covering scope, project delivery, usage, and support expectations.",
};

const termsSections = [
  {
    title: "Project scope",
    description: "Work is delivered according to the agreed website, product showcase, or feature scope defined before implementation begins.",
  },
  {
    title: "Client responsibilities",
    description: "Clients are expected to provide brand direction, feedback, access credentials, and content or approvals needed to complete the agreed work.",
  },
  {
    title: "Usage and ownership",
    description: "Final usage rights, white-label rights, and ownership should follow the agreed proposal, contract, or marketplace order terms.",
  },
];

const supportTerms = [
  "Change requests outside the approved scope may require a revised quote, timeline adjustment, or separate milestone.",
  "Support, revisions, and post-delivery updates should be limited to the package or agreement selected by the client.",
  "Platform integrations, third-party services, and live production deployments may depend on client-owned systems and permissions.",
  "The website and product story should not be used to misrepresent unsupported functionality or promised business outcomes.",
];

export default function TermsPage() {
  return (
    <>
      <div className="container">
        <PageHero
          eyebrow="Terms"
          title="General terms for CartPilot AI website projects, demos, and delivery work."
          description="This page outlines the general expectations around scope, responsibilities, usage, and support when the site is used as part of a service, proposal, or product showcase engagement."
          primaryHref="/pricing"
          primaryLabel="View Pricing"
          secondaryHref="/privacy"
          secondaryLabel="View Privacy"
          highlights={[
            "Defines the working relationship clearly",
            "Sets expectations around scope and revisions",
            "Supports more professional client-facing delivery",
          ]}
        />
      </div>

      <section className="container section">
        <SectionHeading
          eyebrow="Terms Overview"
          title="The terms page should explain the working relationship, not just exist as filler."
          description="These core sections make the page more credible for real client use while still remaining flexible for your final legal review."
        />
        <div className="workflow-grid">
          {termsSections.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container section legal-copy">
        <h2>Project and usage conditions</h2>
        <ul>
          {supportTerms.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    </>
  );
}
