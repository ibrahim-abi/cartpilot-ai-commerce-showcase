export type NavItem = {
  label: string;
  href: string;
};

export type Slide = {
  eyebrow: string;
  title: string;
  description: string;
  stats: string[];
  bullets: string[];
  image: string;
  alt: string;
  caption: string;
};

export type Platform = {
  name: string;
  description: string;
};

export type Feature = {
  slug: string;
  name: string;
  summary: string;
  outcome: string;
  audience: string;
  bullets: string[];
  modules: string[];
};

export type DetailEntry = {
  slug: string;
  name: string;
  tagline: string;
  overview: string;
  painPoints: string[];
  solution: string[];
  modules: string[];
  supportedPlatforms: string[];
  analyticsImpact: string[];
  outcomes: string[];
  workflow: string[];
  deliverables: string[];
  useCases: string[];
  faqs: { question: string; answer: string }[];
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  result: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type ShowcaseCard = {
  title: string;
  description: string;
  bullets: string[];
};

export type WorkStep = {
  step: string;
  title: string;
  description: string;
  result: string;
};

export type ProofCard = {
  title: string;
  value: string;
  note: string;
};

export const brand = {
  name: "CartPilot AI",
  shortName: "CartPilot",
  tagline: "AI Commerce Intelligence",
  supporting: "A polished product showcase for AI-powered e-commerce delivery.",
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Features", href: "/features" },
  { label: "Solutions", href: "/solutions" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

export const homeSlides: Slide[] = [
  {
    eyebrow: "Store Analytics",
    title: "See sales, customers, and campaigns in one clear AI dashboard.",
    description:
      "The platform brings storefront, customer, and campaign data together so store owners can understand performance without jumping between disconnected tools.",
    stats: ["Sales analytics", "Customer insights", "Campaign reporting"],
    bullets: ["Revenue and order tracking", "Customer behavior visibility", "Action prompts for store growth"],
    image: "/photos/laptop-office.jpg",
    alt: "Professional laptop workspace representing analytics and store management",
    caption: "Clear reporting helps e-commerce teams understand what is working and what needs attention.",
  },
  {
    eyebrow: "AI Automation",
    title: "Use AI for recommendations, support, and smarter customer journeys.",
    description:
      "The product can recommend items, assist customers, and trigger marketing flows based on real store behavior instead of generic automation rules.",
    stats: ["Recommendations", "Support replies", "Marketing triggers"],
    bullets: ["Product suggestions for shoppers", "Automated customer support help", "Lifecycle actions based on user behavior"],
    image: "/photos/strategy-workspace.jpg",
    alt: "Workspace photo representing AI planning and automation strategy",
    caption: "AI automation becomes easier to trust when the workflow is explained clearly.",
  },
  {
    eyebrow: "Operations + Inventory",
    title: "Plan stock, fulfillment, and growth with better operational visibility.",
    description:
      "AI should not only help marketing. It should also support product demand planning, fulfillment visibility, and smarter inventory decisions across connected platforms.",
    stats: ["Inventory planning", "Demand visibility", "Operational signals"],
    bullets: ["Stock and warehouse visibility", "Demand pattern tracking", "Cross-platform operational insight"],
    image: "/photos/warehouse-goods.jpg",
    alt: "Warehouse shelves with packaged goods representing fulfillment and inventory planning",
    caption: "Operational visibility makes the product relevant for e-commerce teams beyond marketing alone.",
  },
];

export const platforms: Platform[] = [
  {
    name: "Shopify",
    description: "Fast AI rollout for merchandising, lifecycle campaigns, support flows, and performance reporting.",
  },
  {
    name: "WooCommerce",
    description: "Flexible setup for content-rich stores that need stronger product discovery and conversion intelligence.",
  },
  {
    name: "Magento",
    description: "Enterprise commerce support for large catalogs, segmentation logic, and operational analytics.",
  },
  {
    name: "Amazon",
    description: "Marketplace visibility for listing performance, pricing shifts, and fulfillment-related customer friction.",
  },
  {
    name: "Custom / Headless",
    description: "Composable integrations for storefront APIs, CRM systems, warehouse data, and internal reporting tools.",
  },
];

export const features: Feature[] = [
  {
    slug: "ai-analytics",
    name: "AI Analytics",
    summary: "A premium insight layer that turns sales, customer, and campaign data into decisions.",
    outcome: "Help buyers understand performance, risk, and opportunity faster.",
    audience: "Founders, e-commerce managers, analysts",
    bullets: ["Sales dashboards", "Cohort tracking", "Forecasting", "Decision prompts"],
    modules: ["Revenue overview", "Customer behavior", "SKU forecasting", "Attribution tracking"],
  },
  {
    slug: "ai-product-recommendations",
    name: "AI Product Recommendations",
    summary: "Recommendation systems that improve discovery, bundles, cross-sells, and merchandising quality.",
    outcome: "Increase relevance and order value through smarter product presentation.",
    audience: "Merchandising teams, growth teams",
    bullets: ["Smart bundles", "Behavior-aware ranking", "Cross-sells", "Dynamic placements"],
    modules: ["Recommendation logic", "Placement rules", "Catalog scoring", "Offer analytics"],
  },
  {
    slug: "ai-customer-support",
    name: "AI Customer Support",
    summary: "Support workflows that resolve routine questions fast while keeping sensitive cases human-led.",
    outcome: "Reduce support load while improving buyer confidence.",
    audience: "CX teams, operations teams",
    bullets: ["Order-aware chatbot", "Policy guidance", "Escalation handoff", "Service analytics"],
    modules: ["Order lookup", "Intent routing", "Resolution flows", "Support reporting"],
  },
  {
    slug: "ai-marketing-automation",
    name: "AI Marketing Automation",
    summary: "Lifecycle journeys powered by customer intent, segment quality, and commercial timing.",
    outcome: "Create campaigns that feel timely, relevant, and measurable.",
    audience: "CRM teams, growth marketers",
    bullets: ["Segment logic", "Campaign timing", "Offer personalization", "Flow reporting"],
    modules: ["Audience scoring", "Trigger automation", "Creative guidance", "ROI tracking"],
  },
  {
    slug: "platform-integrations",
    name: "Platform Integrations",
    summary: "Connector architecture that lets the product sit on top of existing commerce systems.",
    outcome: "Position the product as practical to deploy and easy to expand.",
    audience: "Technical leads, agencies, solution teams",
    bullets: ["Connector library", "Data syncs", "Event routing", "Governance"],
    modules: ["Storefront adapters", "Marketplace feeds", "CRM connections", "Data normalization"],
  },
];

export const proofCards: ProofCard[] = [
  {
    title: "Performance analytics",
    value: "Analyze",
    note: "Track sales, customer behavior, and campaign performance in one place.",
  },
  {
    title: "Product recommendations",
    value: "Recommend",
    note: "Use AI to suggest better products, bundles, and next-best offers.",
  },
  {
    title: "Customer support",
    value: "Automate",
    note: "Answer common questions faster and guide customers through orders and returns.",
  },
  {
    title: "Inventory and operations",
    value: "Forecast",
    note: "Use AI insight to improve planning, stock visibility, and operational decisions.",
  },
];

export const showcaseCards: ShowcaseCard[] = [
  {
    title: "Client-facing product demo",
    description: "The homepage explains the product visually so a buyer can understand it without reading walls of text.",
    bullets: ["Hero + slider imagery", "Analytics-style visuals", "Outcome-focused positioning"],
  },
  {
    title: "Portfolio-ready detail",
    description: "Each major feature has its own deep-dive page with use cases, deliverables, and workflow explanation.",
    bullets: ["Pain points", "Modules and integrations", "Outcome and FAQ coverage"],
  },
  {
    title: "Freelance-friendly positioning",
    description: "The language is strong enough for proposals and demos while still feeling like a real SaaS product.",
    bullets: ["Premium brand tone", "Clear packages", "Trust-building sections"],
  },
];

export const processSteps: WorkStep[] = [
  {
    step: "01",
    title: "Connect commerce signals",
    description: "Orders, products, customers, campaigns, support tickets, and inventory move into a shared operating layer.",
    result: "The product starts with better context, not isolated automation.",
  },
  {
    step: "02",
    title: "Apply AI reasoning",
    description: "The system interprets patterns, priority segments, likely churn, product demand, and next-best actions.",
    result: "Insights become explainable and useful for real operators.",
  },
  {
    step: "03",
    title: "Push visual outputs",
    description: "Dashboards, recommendation panels, campaign prompts, and support logic are presented through polished product interfaces.",
    result: "Clients see a believable product, not just backend claims.",
  },
  {
    step: "04",
    title: "Trigger execution",
    description: "Teams use the outputs to update campaigns, merchandising, service responses, and inventory planning.",
    result: "The website shows the full path from data to commercial action.",
  },
];

export const launchDeliverables = [
  "Homepage that sells the product concept clearly",
  "Feature page with architecture and workflow detail",
  "Reusable deep-dive pages for each AI module",
  "Pricing and contact sections that support proposals and demos",
];

export const detailEntries: DetailEntry[] = [
  {
    slug: "ai-analytics",
    name: "AI Analytics",
    tagline: "A command center for revenue, customer insight, demand forecasting, and decision support.",
    overview:
      "The analytics layer is positioned as the product's operating room. It combines commerce data, campaign performance, and customer behavior into dashboards that explain what is changing and what the business should do next.",
    painPoints: [
      "Teams waste time stitching reports together from multiple dashboards.",
      "Most reports show lagging metrics without explaining behavior or urgency.",
      "Forecasting campaigns, inventory, or customer risk becomes too manual as stores grow.",
    ],
    solution: [
      "Create a unified commerce view across storefronts, marketplaces, and performance channels.",
      "Use AI summaries and alerts to explain anomalies, growth spikes, and declining segments.",
      "Layer recommended actions beside charts so the product feels operational, not passive.",
    ],
    modules: ["Revenue dashboard", "Segment intelligence", "Campaign attribution", "Forecast alerts", "Executive summaries"],
    supportedPlatforms: ["Shopify", "WooCommerce", "Magento", "Amazon", "Custom APIs"],
    analyticsImpact: [
      "Highlights categories driving profit versus only top-line revenue.",
      "Surfaces customer groups at risk of churn or reduced order frequency.",
      "Improves planning confidence around inventory and promotion timing.",
    ],
    outcomes: ["Better reporting clarity", "Faster decisions", "Stronger forecasting", "More impressive product demos"],
    workflow: [
      "Sync transactions, campaign data, and customer records.",
      "Normalize entities like products, orders, cohorts, and channels.",
      "Generate AI insight summaries tied to movement in the dashboard.",
      "Present actions for operators, founders, or client stakeholders.",
    ],
    deliverables: ["Analytics homepage panels", "Forecast widgets", "Segment risk cards", "Insight summaries"],
    useCases: ["Store performance review", "Campaign post-analysis", "Inventory planning", "Client monthly reporting"],
    faqs: [
      {
        question: "Can this combine multiple stores into one dashboard?",
        answer: "Yes. The concept is built for multi-store, multi-channel, and multi-platform reporting.",
      },
      {
        question: "Is this only a reporting layer?",
        answer: "No. The page positioning makes it clear that analytics also drives recommendations, campaigns, and service actions.",
      },
    ],
  },
  {
    slug: "ai-product-recommendations",
    name: "AI Product Recommendations",
    tagline: "Personalized product logic for storefront discovery, bundles, and higher-value baskets.",
    overview:
      "This feature page turns recommendation logic into something visual and premium. Buyers can see how the product would improve collection pages, product pages, cart moments, and lifecycle marketing.",
    painPoints: [
      "Static best-seller blocks fail to adapt to shopper context or business goals.",
      "Manual merchandising cannot keep up with changing inventory and campaigns.",
      "Upsells are often generic and disconnected from margin or demand signals.",
    ],
    solution: [
      "Use behavior, product affinity, and purchase history to rank relevant items.",
      "Support dynamic bundles and placement rules for PDPs, collections, cart, and email.",
      "Connect recommendation logic to analytics so teams can measure revenue impact clearly.",
    ],
    modules: ["Bundle engine", "Cross-sell logic", "Collection ranking", "Placement analytics", "Offer testing"],
    supportedPlatforms: ["Shopify", "WooCommerce", "Magento", "Headless storefronts"],
    analyticsImpact: [
      "Measures attach rate and AOV uplift by module placement.",
      "Shows which product combinations create repeat buying behavior.",
      "Helps teams refine merchandising based on revenue quality, not guesswork.",
    ],
    outcomes: ["Higher AOV", "Smarter merchandising", "Stronger storefront experience", "Clearer recommendation proof"],
    workflow: [
      "Read catalog structure, product attributes, and shopper behavior.",
      "Score item relationships and opportunity zones across the journey.",
      "Render recommendation modules in high-visibility storefront moments.",
      "Measure placement performance and refine ranking logic.",
    ],
    deliverables: ["Recommendation cards", "Bundle blocks", "Placement metrics", "Collection ranking demos"],
    useCases: ["Homepage collections", "Product detail pages", "Cart upsells", "Email product suggestions"],
    faqs: [
      {
        question: "Can the logic consider inventory or margin goals?",
        answer: "Yes. The product concept supports recommendation rules that balance relevance with business priorities.",
      },
      {
        question: "Does it require years of customer data?",
        answer: "No. The recommendation story can start with product relationships and grow more personalized over time.",
      },
    ],
  },
  {
    slug: "ai-customer-support",
    name: "AI Customer Support",
    tagline: "Order-aware support flows that answer faster while protecting high-value conversations.",
    overview:
      "Support automation is presented here as a product experience, not just a chatbot. The page shows how the assistant reads context, resolves simple requests, and escalates cleanly when humans should step in.",
    painPoints: [
      "Support teams get buried in repetitive order, shipping, and return questions.",
      "Slow responses create uncertainty that hurts trust and repeat purchases.",
      "Escalations often lose order context and waste customer patience.",
    ],
    solution: [
      "Train support flows on policies, product data, order state, and escalation rules.",
      "Resolve repetitive requests instantly while keeping edge cases human-led.",
      "Feed support outcomes back into analytics and retention workflows.",
    ],
    modules: ["Chat interface", "Policy layer", "Order lookup", "Escalation rules", "Service insight panel"],
    supportedPlatforms: ["Shopify", "WooCommerce", "Magento", "Helpdesk tools"],
    analyticsImpact: [
      "Tracks deflection rate, resolution speed, and issue type.",
      "Links support friction to specific products, shipping problems, or policy confusion.",
      "Shows where service automation improves retention or conversion confidence.",
    ],
    outcomes: ["Lower support burden", "Faster replies", "More premium customer service", "Better post-purchase experience"],
    workflow: [
      "Pull customer, order, and policy data into the assistant layer.",
      "Detect intent and separate routine questions from sensitive cases.",
      "Respond with order-aware guidance or hand off with a full summary.",
      "Measure service trends and improvement opportunities.",
    ],
    deliverables: ["Support flow visuals", "Escalation state cards", "Resolution analytics", "Policy-aware response examples"],
    useCases: ["Shipping status", "Returns guidance", "Product questions", "VIP customer escalation"],
    faqs: [
      {
        question: "Can the assistant reference real order information?",
        answer: "Yes. The concept assumes integration with order and account data where permissions allow it.",
      },
      {
        question: "Will it remove human support entirely?",
        answer: "No. The product positioning makes human escalation part of the experience, not an afterthought.",
      },
    ],
  },
  {
    slug: "ai-marketing-automation",
    name: "AI Marketing Automation",
    tagline: "Lifecycle campaigns that react to customer intent, timing, and revenue opportunity.",
    overview:
      "This solution page helps clients understand how the product could power campaign decisions, offer strategy, customer segmentation, and automated follow-up without looking like generic email software.",
    painPoints: [
      "Lifecycle flows become stale and generic after their initial setup.",
      "Segments are too broad to support premium personalization.",
      "Campaign teams struggle to connect timing, customer value, and commerce behavior.",
    ],
    solution: [
      "Build segments from behavior, order timing, affinity, and churn signals.",
      "Trigger automations from real product and customer events rather than static schedules.",
      "Connect creative recommendations, send timing, and performance analytics in one flow.",
    ],
    modules: ["Audience scoring", "Trigger logic", "Creative guidance", "Offer rules", "Lifecycle reporting"],
    supportedPlatforms: ["Shopify", "WooCommerce", "CRM tools", "Email and SMS platforms"],
    analyticsImpact: [
      "Shows lift by trigger, segment, and campaign type.",
      "Identifies oversaturated audiences and weak-performing promotions.",
      "Connects messaging performance to repeat purchase outcomes.",
    ],
    outcomes: ["Better lifecycle timing", "Higher repeat orders", "Smarter promotional control", "More credible AI marketing demos"],
    workflow: [
      "Read customer behavior and purchase sequences.",
      "Score segments by value, urgency, and likely intent.",
      "Recommend messages, offers, and timing per segment.",
      "Track lift and optimize the flow based on outcomes.",
    ],
    deliverables: ["Campaign flow maps", "Segment cards", "Offer recommendations", "Lifecycle reporting views"],
    useCases: ["Abandoned cart", "Post-purchase upsell", "Win-back flows", "VIP lifecycle journeys"],
    faqs: [
      {
        question: "Can it work with a brand's current CRM tool?",
        answer: "Yes. The concept is intentionally integration-friendly so buyers do not feel they need to replace their stack.",
      },
      {
        question: "Does AI generate all of the marketing content?",
        answer: "It can support creative direction and variants, but approval and brand control still stay with the team.",
      },
    ],
  },
  {
    slug: "platform-integrations",
    name: "Platform Integrations",
    tagline: "The integration layer that makes the product feel practical, scalable, and believable.",
    overview:
      "Strong product showcases do not hide implementation. This page visualizes the connector model so buyers understand how the product can sit on top of existing commerce systems and grow over time.",
    painPoints: [
      "Commerce data is spread across storefronts, marketplaces, CRMs, support tools, and reporting platforms.",
      "Potential buyers worry that AI means risky migrations or large implementation projects.",
      "Disconnected systems reduce the quality of analytics and automation outcomes.",
    ],
    solution: [
      "Use modular connectors to ingest the data sources that matter first.",
      "Normalize entities like products, orders, customers, and channels into one layer.",
      "Add sync monitoring and phased delivery so implementation feels controlled and professional.",
    ],
    modules: ["Connector grid", "Data normalization", "Sync monitoring", "Governance layer", "Expansion roadmap"],
    supportedPlatforms: ["Shopify", "WooCommerce", "Magento", "Amazon", "CRMs", "ERPs", "Headless APIs"],
    analyticsImpact: [
      "Improves data quality behind recommendation, support, and lifecycle features.",
      "Shows buyers why clean integration matters to AI output accuracy.",
      "Creates trust by explaining how the product expands across systems.",
    ],
    outcomes: ["Better implementation trust", "Cleaner data", "Scalable product story", "Easier client buy-in"],
    workflow: [
      "Connect one or more storefronts and business systems.",
      "Map common entities into a normalized AI-ready structure.",
      "Monitor sync freshness and fallback behavior.",
      "Expand into new platforms without redesigning the product story.",
    ],
    deliverables: ["Connector visuals", "Platform map", "Rollout phases", "Sync health examples"],
    useCases: ["Single-store rollout", "Multi-brand operations", "Marketplace visibility", "White-label deployment planning"],
    faqs: [
      {
        question: "Do buyers need to replace their current tools?",
        answer: "No. The page makes it clear that the product integrates with existing systems first.",
      },
      {
        question: "Can rollout start small and expand later?",
        answer: "Yes. The concept supports phased launch from one platform or one workflow into a broader deployment.",
      },
    ],
  },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "The product looked mature from the first scroll. Clients could instantly see the analytics value, the integration story, and how the workflows translated into real commerce outcomes.",
    name: "Aamir Khan",
    role: "Marketplace Client, Retail Automation Project",
    result: "Used as a product demo for a multi-store pitch",
  },
  {
    quote:
      "What made this stand out was the detail. It did not feel like a generic AI landing page. Each module had enough depth to support a serious sales conversation.",
    name: "Sofia Ibrahim",
    role: "E-commerce Consultant",
    result: "Helped package the offer as a premium service",
  },
  {
    quote:
      "The visual storytelling helped us sell the product faster. Buyers understood the concept, the flow, and the deliverables before the first meeting even started.",
    name: "Daniel Morris",
    role: "Upwork Buyer, Commerce Modernization",
    result: "Improved proposal confidence and clarity",
  },
];

export const faqs: FaqItem[] = [
  {
    question: "Is this product showcase only for Shopify brands?",
    answer: "No. The platform story is multi-platform and includes Shopify, WooCommerce, Magento, Amazon, and custom integrations.",
  },
  {
    question: "Can this website be used as a portfolio link for clients?",
    answer: "Yes. The content and structure are intentionally strong enough to act as a product showcase in proposals, portfolios, and discovery calls.",
  },
  {
    question: "Does the site explain how the product works or only list features?",
    answer: "It does both. The homepage and feature pages include concept flow, deliverables, workflow logic, and detailed module explanations.",
  },
  {
    question: "Can the solution pages be expanded later?",
    answer: "Yes. The detail route is reusable, so new AI modules or client-specific use cases can be added without redesigning the whole site.",
  },
  {
    question: "Is the product positioned like a SaaS platform or a service delivery offer?",
    answer: "It is structured to support both. The brand reads like a product, while the pricing and contact flow still work well for freelance or agency sales.",
  },
  {
    question: "Will buyers understand the implementation side?",
    answer: "Yes. Integration visuals, workflow sections, and rollout language make the technical story clear without making the site too complex.",
  },
];

export const pricingTiers = [
  {
    name: "Demo Package",
    price: "$450",
    cadence: "",
    description: "A showcase-ready product presentation for a focused AI commerce use case.",
    features: ["Homepage + one solution flow", "Visual analytics section", "Proposal-ready positioning", "Fast customization path"],
  },
  {
    name: "Client Launch",
    price: "$1,250",
    cadence: "",
    description: "A fuller product website for freelancers, consultants, or agencies selling AI e-commerce delivery.",
    features: ["Multi-page website", "Feature + detail pages", "Pricing and contact flow", "Platform integration story"],
  },
  {
    name: "White-label Build",
    price: "Custom",
    cadence: "",
    description: "A tailored version for agencies or founders who want the product story adapted to their own brand and niche.",
    features: ["Brand customization", "Expanded modules", "Custom copy direction", "Additional client-facing pages"],
  },
];

export const comparisonRows = [
  {
    capability: "Presentation quality",
    standard: "Generic AI buzzwords and placeholder copy",
    ai: "Detailed product storytelling with real visual structure",
  },
  {
    capability: "Workflow clarity",
    standard: "Loose promises without implementation logic",
    ai: "Clear concept flow from data to decisions to automation",
  },
  {
    capability: "Client trust",
    standard: "Minimal detail on modules or rollout",
    ai: "Deep-dive pages with integrations, use cases, and deliverables",
  },
  {
    capability: "Sales usability",
    standard: "Hard to use in proposals or demos",
    ai: "Strong enough to share as a portfolio-ready product link",
  },
];

export const detailNav = detailEntries.map((entry) => ({
  label: entry.name,
  href: `/details/${entry.slug}`,
}));

export function getDetailEntry(slug: string) {
  return detailEntries.find((entry) => entry.slug === slug);
}
