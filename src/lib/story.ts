// The one story the site tells, in one place. Wording follows
// Context/website-overhaul-dec-2026/STRATEGY.md; change it there first.

/** The single call to action, worded the same way everywhere. */
export const CTA = { label: "Request a demo", href: "/contact" } as const;

/** The one secondary action. Omitted on /product itself. */
export const SECONDARY_CTA = { label: "See how it works", href: "/product" } as const;

/** Closing block, the same on every page. */
export const CLOSING = {
  heading: "Test it on your own data",
  line: "Give us one real data job. We will run it and show you the compute bill before and after.",
} as const;

/** What QBricks is, for metadata and structured data (plain text, no word mark). */
export const ONE_LINE =
  "QBricks is a streaming data management platform. It turns the data in your systems of record into governed data products, ready for your AI teams in hours, not months, on far less compute.";

export const WORKS_WITH = "Works with Databricks, Microsoft Fabric, Snowflake or your own database.";

/** How it works: four steps, named the same way on every page. */
export const STEPS = [
  {
    name: "Connect",
    text: "QBricks connects to your systems of record, such as core banking and payments, and streams changes as they land.",
  },
  {
    name: "Check",
    text: "Every record is checked against rules you agreed in advance. Anything that fails is stopped and shown to a person.",
  },
  {
    name: "Build",
    text: "QBricks builds the pipelines automatically from those rules, not by hand, and produces data products: clean, approved data sets.",
  },
  {
    name: "Deliver",
    text: "The data arrives where your teams already work, ready for models, agents and reports.",
  },
] as const;
