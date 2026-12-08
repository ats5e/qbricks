// The one story the site tells, in one place. Wording follows
// Context/website-overhaul-dec-2026/STRATEGY.md; change it there first.

/** The single call to action, worded the same way everywhere. */
export const CTA = { label: "Request a demo", href: "/contact" } as const;

/** The one secondary action. Omitted on /product itself. */
export const SECONDARY_CTA = { label: "See how it works", href: "/product" } as const;

/** Closing block, the same on every page. */
export const CLOSING = {
  heading: "Test it on your own data",
  line: "Do not take our word for it. Pick one real data job, such as a nightly load from a core system. We will run it and show you the compute bill before and after. You decide what happens next.",
} as const;

/** What QBricks is, for metadata and structured data (plain text, no word mark). 160 characters or fewer. */
export const ONE_LINE =
  "QBricks significantly reduces compute costs for banks. It runs data pipelines on EOS, its own engine, so the compute bill for the work you move is capped and fixed.";

export const WORKS_WITH = "Works with Microsoft Fabric, Snowflake or your own database.";

/** How it works: four steps, named the same way on every page. */
export const STEPS = [
  {
    name: "Connect",
    text: "QBricks connects to your core systems, such as core banking and payments. After the first load it moves only what has changed.",
  },
  {
    name: "Check",
    text: "Every record is checked against rules you agreed in advance. Anything that fails is stopped and shown to a person.",
  },
  {
    name: "Build",
    text: "QBricks builds the pipelines, the jobs that move and shape your data, from those rules, not by hand. Each one produces a data product: a clean, approved data set.",
  },
  {
    name: "Deliver",
    text: "The data arrives where your teams already work, ready for models, agents and reports.",
  },
] as const;
