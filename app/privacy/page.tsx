import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";

export const metadata = {
  title: "Privacy Policy",
  description: "Privacy page for CartPilot AI covering data handling, integrations, analytics, and communication practices.",
};

const privacySections = [
  {
    title: "Information collected",
    description: "Contact details, project information, and business context submitted through the website or during project discussions.",
  },
  {
    title: "Platform and analytics data",
    description: "When a project includes integrations, store, campaign, customer, or operational data may be processed only for the agreed workflow or implementation purpose.",
  },
  {
    title: "Communication and support",
    description: "Messages, discovery notes, and support conversations may be stored to improve project delivery, updates, and future service continuity.",
  },
];

const privacyPractices = [
  "Information is used to respond to inquiries, deliver scoped work, and improve the quality of the project or product presentation.",
  "Connected platform data should only be accessed with client approval and only to the extent needed for the agreed implementation.",
  "Sensitive business or customer data should not be repurposed outside the approved solution, reporting, or support workflow.",
  "Clients can request updates, corrections, or deletion of stored contact and project information where appropriate.",
];

export default function PrivacyPage() {
  return (
    <>
      <div className="container">
        <PageHero
          eyebrow="Privacy"
          title="Privacy information for CartPilot AI and connected e-commerce project data."
          description="This page explains, at a high level, how contact information, website analytics, and project-related platform data may be handled when using the site or discussing a delivery engagement."
          primaryHref="/contact"
          primaryLabel="Contact Team"
          secondaryHref="/terms"
          secondaryLabel="View Terms"
          highlights={[
            "Explains how contact and project data may be handled",
            "Adds trust for website visitors and clients",
            "Covers analytics, integrations, and communication context",
          ]}
        />
      </div>

      <section className="container section">
        <SectionHeading
          eyebrow="Privacy Overview"
          title="A clearer privacy page makes the website feel more complete and trustworthy."
          description="Instead of a one-line placeholder, this page now explains the main privacy areas visitors and clients usually expect to see."
        />
        <div className="workflow-grid">
          {privacySections.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container section legal-copy">
        <h2>How information is typically handled</h2>
        <ul>
          {privacyPractices.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    </>
  );
}
