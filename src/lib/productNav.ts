// The product pages, grouped for the menu, the footer and the index on How it works.
// Kept apart from the page content so the menu does not ship that content to the browser.

export type NavLink = { label: string; href: string; summary: string };

export const PRODUCT_GROUPS: { title: string; links: NavLink[] }[] = [
  {
    title: "The platform",
    links: [
      { label: "How it works", href: "/product", summary: "Four steps from your core systems to data ready for AI." },
      { label: "CLEAR", href: "/product/clear", summary: "Five commitments behind every pipeline, data product and agent." },
      { label: "Compute savings", href: "/product/compute-savings", summary: "What we measured, and what changes on your compute bill." },
      { label: "Streaming data", href: "/product/streaming-data", summary: "Corrections reach every result, and yesterday's position can be reproduced." },
      { label: "Bring your own cloud", href: "/product/bring-your-own-cloud", summary: "Your data stays in your account. You choose which work moves." },
    ],
  },
  {
    title: "Agents",
    links: [
      { label: "Agents", href: "/product/agents", summary: "Three ways to put agents on governed data." },
      { label: "Agentic Crew", href: "/product/agentic-crew", summary: "Stanley and the crew gather the evidence and wait for your decision." },
      { label: "Custom agents", href: "/product/custom-agents", summary: "Design an agent workflow around your own process, with every run on record." },
    ],
  },
  {
    title: "Machine learning",
    links: [
      { label: "Machine learning", href: "/product/machine-learning", summary: "Three ways to run machine learning on governed data." },
      { label: "Built-in ML models", href: "/product/built-in-ml-models", summary: "Score a case in one query and send the uncertain ones for review." },
      { label: "Bring your own model", href: "/product/bring-your-own-model", summary: "Test a new model beside the approved one, promote it, or roll back." },
    ],
  },
];
