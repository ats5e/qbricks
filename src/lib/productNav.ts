// The product pages, grouped for the menu, the footer and the index on How it works.
// Kept apart from the page content so the menu does not ship that content to the browser.
// Cost comes first: compute cost is the lead message (David, 7 Dec 2026). The menu shows the
// pages without `detail`; the agent and model detail pages are reached from their hub pages,
// the index on How it works and the footer.

export type NavLink = { label: string; href: string; summary: string; detail?: boolean };

export const PRODUCT_GROUPS: { title: string; links: NavLink[] }[] = [
  {
    title: "Lower compute cost",
    links: [
      { label: "How it works", href: "/product", summary: "Four steps from your core systems to data ready for AI." },
      { label: "Compute savings", href: "/product/compute-savings", summary: "What changes on your compute bill, and what we measured." },
      { label: "Bring your own cloud", href: "/product/bring-your-own-cloud", summary: "Your data stays in your account. You choose which work moves." },
    ],
  },
  {
    title: "Data you can trust",
    links: [
      { label: "CLEAR", href: "/product/clear", summary: "Five commitments behind every pipeline, data product and agent." },
      { label: "Streaming data", href: "/product/streaming-data", summary: "Corrections reach every result, and yesterday's position can be reproduced." },
    ],
  },
  {
    title: "AI on your data",
    links: [
      { label: "Agents", href: "/product/agents", summary: "AI agents that work on checked data. You decide what needs approval." },
      { label: "Agentic Crew", href: "/product/agentic-crew", summary: "A team of AI agents that keeps your data in order. A person decides.", detail: true },
      { label: "Custom agents", href: "/product/custom-agents", summary: "Design an agent workflow around your own process, with every run on record.", detail: true },
      { label: "Machine learning", href: "/product/machine-learning", summary: "Run machine learning on checked data, where it already is." },
      { label: "Built-in ML models", href: "/product/built-in-ml-models", summary: "Score a case in one query and send the uncertain ones for review.", detail: true },
      { label: "Bring your own model", href: "/product/bring-your-own-model", summary: "Test a new model beside the approved one, promote it, or roll back.", detail: true },
    ],
  },
];

/** The menu: the same groups without the detail pages. */
export const MENU_GROUPS = PRODUCT_GROUPS.map((group) => ({
  ...group,
  links: group.links.filter((link) => !link.detail),
}));
