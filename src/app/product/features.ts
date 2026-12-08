// The eight product pages David asked for on 8 Dec 2026 ("QBricks new site pages").
// Substance and figures are his. Wording was changed only to follow the site rules:
// plain language, the cost canon in STRATEGY.md, and no claims beyond his draft.
// Text supports inline links written as [label](/path).

export type FeatureLink = { label: string; href: string };

export type FeatureBlock =
  | { kind: "pillars"; eyebrow: string; heading: string }
  | {
      kind: "steps";
      eyebrow: string;
      heading: string;
      lead?: string;
      steps: { title: string; text: string }[];
      note?: string;
    }
  | {
      kind: "points";
      items: { label: string; heading: string; text: string; links?: FeatureLink[] }[];
    }
  | {
      kind: "cards";
      eyebrow?: string;
      heading: string;
      lead?: string;
      items: { title: string; text: string }[];
    }
  | { kind: "compare"; eyebrow?: string; heading: string; rows: [string, string][] }
  | {
      kind: "stats";
      eyebrow: string;
      heading: string;
      lead: string;
      items: { label: string; value: string; unit: string; text: string }[];
      /** Short caveat shown under the figures. */
      caveat: string;
      /** The full test detail, folded away under the figures. */
      detail: { summary: string; paragraphs: string[] };
    }
  | {
      kind: "table";
      eyebrow: string;
      heading: string;
      head: [string, string, string];
      rows: [string, string, string][];
    }
  | { kind: "note"; text: string };

export type Feature = {
  slug: string;
  /** Short name: menu, footer, breadcrumb and index cards. */
  name: string;
  /** One line for index cards and menus. */
  summary: string;
  metaTitle: string;
  metaDescription: string;
  headline: string;
  lead: string;
  tags: string[];
  image: string;
  /** Text links under the hero button. */
  heroLinks?: FeatureLink[];
  blocks: FeatureBlock[];
  /** Slugs of the pages to offer next. */
  related: string[];
};

/** The five CLEAR commitments. Also shown in short form on the homepage. */
export const CLEAR_PILLARS: {
  letter: string;
  name: string;
  short: string;
  heading: string;
  text: string;
  links: FeatureLink[];
}[] = [
  {
    letter: "C",
    name: "Contracted",
    short: "The rules are agreed and published before any data moves.",
    heading: "The rules are agreed before any data moves.",
    text: "Your teams agree the rules for good data up front, in a written data contract. When a record fails a rule, a person can inspect it, correct it and release it, and its history is kept.",
    links: [{ label: "How records are checked", href: "/product#check" }],
  },
  {
    letter: "L",
    name: "Local",
    short: "Your environment, your cloud and your models.",
    heading: "Sovereign by design.",
    text: "QBricks runs inside your own environment. Your data stays in your own cloud, and your models and agents can run there too.",
    links: [
      { label: "Bring your own cloud", href: "/product/bring-your-own-cloud" },
      { label: "Bring your own model", href: "/product/bring-your-own-model" },
    ],
  },
  {
    letter: "E",
    name: "Efficient",
    short: "A capped compute bill for the work you move.",
    heading: "A capped compute bill.",
    text: "EOS, our engine, does the same work with far less computing power. The compute bill for the work you move is capped and fixed. Our fee is a gain share: a share of what you save.",
    links: [{ label: "Compute savings", href: "/product/compute-savings" }],
  },
  {
    letter: "A",
    name: "Auditable",
    short: "The evidence and the approval behind every decision.",
    heading: "Open a decision and see what is behind it.",
    text: "You can see where each number came from. Every transformation, agent action and exception is tracked. Open a decision and you see the evidence, the model version and the approval behind it.",
    links: [
      { label: "Agentic Crew", href: "/product/agentic-crew" },
      { label: "Custom agents", href: "/product/custom-agents" },
    ],
  },
  {
    letter: "R",
    name: "Real-time",
    short: "A corrected record updates everything that depends on it.",
    heading: "Always working on current data.",
    text: "Data updates as changes arrive, not overnight. When a source record is corrected, every figure that depends on it is updated.",
    links: [
      { label: "Streaming data", href: "/product/streaming-data" },
      { label: "Built-in ML models", href: "/product/built-in-ml-models" },
    ],
  },
];

const QUANTEXA_NOTE =
  "Illustrative example. Quantexa works out which records refer to the same person or company, and maps the links between them. [See the master data use case](/solutions#mdm).";

export const FEATURES: Feature[] = [
  {
    slug: "clear",
    name: "CLEAR",
    summary: "Five commitments behind every pipeline, data product and agent.",
    metaTitle: "CLEAR: five commitments behind your data",
    metaDescription:
      "CLEAR is five commitments behind every QBricks pipeline, data product and agent: contracted, local, efficient, auditable and real-time.",
    headline: "CLEAR: five commitments behind every pipeline, data product and agent.",
    lead: "Open any decision and see the evidence and the approval behind it. CLEAR data, powered by EOS, our engine, is the QBricks answer to the black box.",
    tags: ["Sovereign", "Capped compute", "Streaming data"],
    image: "/assets/brand/hero-product.webp",
    blocks: [
      { kind: "pillars", eyebrow: "The five commitments", heading: "What you get with every QBricks deployment." },
      {
        kind: "steps",
        eyebrow: "CLEAR in one case",
        heading: "What happens when the evidence changes.",
        lead: "A financial-crime investigator is looking at two customer records that appear to match.",
        steps: [
          {
            title: "The match is explained",
            text: "Quantexa links the two records. QBricks shows which details support the match, so the investigator sees why.",
          },
          {
            title: "Same person or related party",
            text: "Quantexa tells a related party from the same person. QBricks sends an unclear case to a reviewer.",
          },
          {
            title: "A source record is corrected",
            text: "The investigator can see which conclusion used that record, and what needs to be looked at again.",
          },
          {
            title: "The decision stays on record",
            text: "What the agent saw at the time, and who approved the decision, remain available afterwards.",
          },
        ],
        note: QUANTEXA_NOTE,
      },
      {
        kind: "compare",
        eyebrow: "Before and after",
        heading: "The black box and CLEAR.",
        rows: [
          ["The logic is buried in hand-built code", "Contracted: the rules are agreed and published"],
          ["Your data is processed in someone else's cloud", "Local: your environment, your cloud, your models"],
          ["A compute bill that moves with every workload", "Efficient: a capped compute bill for the work you move"],
          ["Decisions nobody can explain afterwards", "Auditable: the evidence and approval behind every decision"],
          ["Conclusions drawn from last night's data", "Real-time: a corrected record updates everything that depends on it"],
        ],
      },
    ],
    related: ["compute-savings", "bring-your-own-cloud", "streaming-data"],
  },
  {
    slug: "bring-your-own-cloud",
    name: "Bring your own cloud",
    summary: "Your data stays in your account. You choose which work moves.",
    metaTitle: "Bring your own cloud",
    metaDescription:
      "QBricks runs in the cloud you already use. Your data stays in your account, your teams keep their tools and you choose which work moves.",
    headline: "Keep your data, your controls and your tools. You choose what moves.",
    lead: "QBricks runs in the cloud you already use. Your data stays in your account, your teams keep the tools they know, and you decide which work moves to EOS, our engine.",
    tags: ["Sovereign"],
    image: "/assets/brand/hero-integrations.webp",
    blocks: [
      {
        kind: "points",
        items: [
          {
            label: "Ownership",
            heading: "Your data never leaves your account.",
            text: "There is no QBricks-hosted service in the middle and no copy on anyone else's systems. Your data is checked as it arrives and saved in open formats, in your own storage.",
          },
          {
            label: "Continuity",
            heading: "Your teams keep the tools they know.",
            text: "Analysts keep working in Microsoft Fabric, Snowflake or your own database. QBricks delivers checked, approved data back to them. Nothing has to be replaced.",
            links: [{ label: "How it fits your platform", href: "/integrations" }],
          },
          {
            label: "You choose what moves",
            heading: "Move the expensive work first.",
            text: "Start with the work that costs most to run and leave the rest where it is. The compute bill for the work you move is capped and fixed.",
            links: [{ label: "See the measured results", href: "/product/compute-savings" }],
          },
          {
            label: "Your controls",
            heading: "Set up inside your own cloud, under your own rules.",
            text: "You choose the region, hold the keys and own the audit trail. QBricks and its workloads are set up together from a single file, and follow the security policies you already enforce, so your security team reviews one installation in an environment they already run. Our aim is to have it running in hours, not months.",
          },
        ],
      },
    ],
    related: ["clear", "compute-savings", "bring-your-own-model"],
  },
  {
    slug: "compute-savings",
    name: "Compute savings",
    summary: "What we measured, and what changes on your compute bill.",
    metaTitle: "Compute savings: measured results",
    metaDescription:
      "Less computing power for the same work means a smaller bill. See three results from our own tests and what changes on your compute bill.",
    headline: "A smaller compute bill, and one you can forecast.",
    lead: "EOS, our engine, loaded 1 TB of raw CSV data every 50.6 seconds in our own timed test, on nine machines and a coordinator. That is the loading step alone. With every check included it was about 60 seconds. Less computing power for the same work means a smaller bill.",
    tags: ["Capped compute"],
    image: "/assets/brand/eos-bar.webp",
    heroLinks: [{ label: "Open the cost calculator", href: "/resources/cost-calculator" }],
    blocks: [
      {
        kind: "stats",
        eyebrow: "Measured results",
        heading: "Three kinds of work, three separate tests.",
        lead: "We timed EOS, our engine, on three kinds of work: loading data, building pipelines and answering questions. Each figure should be read separately. They are not added up into a single saving.",
        items: [
          {
            label: "Loading data",
            value: "50.6",
            unit: "seconds per TB",
            text: "12 TB of raw CSV files loaded in just over ten minutes, on nine machines and a coordinator. With every check included, about 60 seconds per TB.",
          },
          {
            label: "Building pipelines",
            value: "About 15",
            unit: "seconds",
            text: "A set of 22 complex queries, derived from a standard industry test, run on one machine.",
          },
          {
            label: "Answering questions",
            value: "144 to 210",
            unit: "seconds",
            text: "99 demanding analytical queries across 1 TB of data, on three machines and a coordinator.",
          },
        ],
        caveat: "These are our own test runs. They are not independently audited, and one check on the query test is still open.",
        detail: {
          summary: "How we measured",
          paragraphs: [
            "Loading data: nine machines, plus one to coordinate them, took in 12.082 TB of raw CSV files in 610.795 seconds. Including source checks and validation, the full run took 723.878 seconds. All eight table counts and the checked samples passed.",
            "Building pipelines: 22 queries derived from TPC-H, a standard industry test, at SF100 scale, on one machine. The best recorded run took 14.790 seconds. A series of five rounds had a median of 15.852 seconds.",
            "Answering questions: 99 analytical queries at 1 TB on three machines, plus one to coordinate them. After a warm-up, four complete passes took 209.54, 159.51, 148.86 and 144.11 seconds. All 396 executions completed.",
            "Results are unaudited and are not comparable to published TPC results. Query timings are the sum of query times as seen by the client. Seven of the 99 queries returned row counts that differ from the published reference counts, so independent validation of that run's correctness is still open.",
          ],
        },
      },
      {
        kind: "table",
        eyebrow: "End to end",
        heading: "Where the bill comes from, and what changes.",
        head: ["Stage", "What usually drives the bill", "What QBricks does"],
        rows: [
          ["Loading data", "Hours of cluster time to load and convert raw files", "Streams data in and keeps it in one format between steps"],
          ["Building pipelines", "Hand-built jobs, re-run in full every night", "Generates them from the agreed rules and updates only what has changed"],
          ["Answering questions", "Systems sized for the busiest hour of the year", "An engine that skips work it does not need to do"],
        ],
      },
      {
        kind: "cards",
        eyebrow: "The budget",
        heading: "What changes for the budget holder.",
        items: [
          {
            title: "One compute line you can forecast",
            text: "Compute for the work you move becomes one committed line item, capped and fixed, in place of a bill that moves with every workload.",
          },
          {
            title: "You choose what moves",
            text: "Start with the work that costs most to run. Everything else stays where it runs today.",
          },
          {
            title: "A hedge against rising compute prices",
            text: "AI demand is pushing the cost of compute up. The less of it you need, the less exposed you are.",
          },
          {
            title: "We are paid on the saving",
            text: "Our fee is a gain share: a share of what you save. If your compute bill does not fall, there is no gain to share.",
          },
        ],
      },
      { kind: "note", text: "Savings in the cost calculator are shown before the QBricks gain share. [Open the cost calculator](/resources/cost-calculator) to put a number on your own workload, or [see the full benchmarks](/eos#benchmarks)." },
    ],
    related: ["clear", "bring-your-own-cloud", "streaming-data"],
  },
  {
    slug: "agentic-crew",
    name: "Agentic Crew",
    summary: "Stanley and the crew gather the evidence and wait for your decision.",
    metaTitle: "The Agentic Crew, led by Stanley",
    metaDescription:
      "The QBricks Agentic Crew is a team of AI agents that keeps data governed. You see what each agent found and what it proposes.",
    headline: "A crew that gathers the evidence, proposes the action and waits for your decision.",
    lead: "The QBricks Agentic Crew is a team of AI agents, led by Stanley, that keeps your data in order. You see what each agent found and what it proposes before anything is decided.",
    tags: ["Sovereign", "Capped compute"],
    image: "/assets/brand/hero-agents.webp",
    heroLinks: [{ label: "Agents on QBricks", href: "/product/agents" }],
    blocks: [
      {
        kind: "steps",
        eyebrow: "One job, start to finish",
        heading: "What Stanley and the crew hand to a reviewer.",
        lead: "A single case, from the question to the decision on record.",
        steps: [
          { title: "The question", text: "Are these two customer records the same person?" },
          {
            title: "The evidence",
            text: "The crew gathers the Quantexa match, the details that support it and the ones that do not, from data that has already been checked.",
          },
          {
            title: "The proposed action",
            text: "Treat as the same person, record as a related party, or send to a reviewer because the case is unclear.",
          },
          {
            title: "The reviewer's decision",
            text: "The reviewer approves or changes the proposal. The decision is recorded with the evidence the agent saw at the time.",
          },
        ],
        note: QUANTEXA_NOTE,
      },
      {
        kind: "cards",
        eyebrow: "The crew",
        heading: "The specialists you get.",
        items: [
          { title: "Stanley, crew lead", text: "Assigns the work, checks the results and brings in a person when a decision needs one." },
          { title: "Source profiling", text: "Examines each new data source, so your analysts start with data that is already described and scored." },
          { title: "Contracts and quality rules", text: "Drafts the data contracts and the quality rules that every record is checked against." },
          { title: "Pipeline building", text: "Creates data pipelines from the agreed rules, replacing hand-written jobs." },
          { title: "Regulation mapping", text: "Maps regulatory requirements to the data they apply to." },
        ],
      },
      {
        kind: "points",
        items: [
          {
            label: "You set the autonomy",
            heading: "Choose what needs review and what may run unattended.",
            text: "You choose which actions need review and which verified actions may run unattended. Tighten the rules for a new process and relax them as confidence grows.",
          },
          {
            label: "Your own models",
            heading: "Run the crew on your own AI models.",
            text: "The crew can run on a model inside your own environment, so the questions asked and the answers given stay with you, and there are no per-use fees to a model provider. If you prefer an approved hosted model, use that and set a usage budget.",
            links: [{ label: "Bring your own model", href: "/product/bring-your-own-model" }],
          },
          {
            label: "Decision history",
            heading: "Open any decision and see what was behind it.",
            text: "Every agent action is recorded. Risk, Compliance and Internal Audit can open a decision and see the evidence, the model version and the approval behind it.",
            links: [{ label: "This is the Auditable commitment in CLEAR", href: "/product/clear" }],
          },
        ],
      },
    ],
    related: ["custom-agents", "clear", "bring-your-own-model"],
  },
  {
    slug: "streaming-data",
    name: "Streaming data",
    summary: "Corrections reach every result, and yesterday's position can be reproduced.",
    metaTitle: "Streaming data",
    metaDescription:
      "In QBricks, data updates as changes arrive. A correction reaches every figure that depends on it, and yesterday's position can still be reproduced.",
    headline: "A payment is reversed. The exposure updates. Yesterday's position is still there.",
    lead: "In QBricks, data updates as changes arrive, not overnight. The customer's exposure updates, and you can still reproduce the position the analyst saw yesterday.",
    tags: ["Streaming data"],
    image: "/assets/brand/hero-data-products.webp",
    blocks: [
      {
        kind: "points",
        items: [
          {
            label: "Late corrections",
            heading: "A correction reaches every figure that depends on it.",
            text: "When a source record is corrected or a payment is reversed, everything that depends on it is updated. The exposure, the score and the report all move together, with no waiting for the next full run.",
          },
          {
            label: "Looking back",
            heading: "Reproduce what the analyst saw.",
            text: "Yesterday's position is not overwritten. Ask for a position as it stood at a point in time and get the figures the analyst worked from. That is what a reviewer, an auditor or a regulator will ask for.",
          },
          {
            label: "Always current",
            heading: "Define a data set once. It stays current.",
            text: "You do not need to set up a separate streaming system for this. After the first load, QBricks brings in each change as it happens and checks it on arrival. Quality scores and history move with the data, so nothing reaches your teams unchecked.",
          },
          {
            label: "Less work, less compute",
            heading: "Process the change, not the whole table.",
            text: "A nightly batch reprocesses everything to find what changed. QBricks processes only the change. Less work means less compute.",
            links: [{ label: "Compute savings", href: "/product/compute-savings" }],
          },
          {
            label: "Models and agents",
            heading: "Models and agents work from the latest event.",
            text: "A [perpetual KYC profile](/solutions#pkyc) or a [fraud score](/solutions#fraud) reflects the latest event, not last night's load. A model can still be tested on the data as it stood at the time.",
            links: [{ label: "Bring your own model", href: "/product/bring-your-own-model" }],
          },
        ],
      },
      {
        kind: "compare",
        eyebrow: "Before and after",
        heading: "Overnight batches and streaming data.",
        rows: [
          ["Data is hours to a day old", "Updated as changes arrive"],
          ["A correction waits for the next full run", "A correction updates everything that depends on it"],
          ["Yesterday's position is overwritten", "Yesterday's position can be reproduced"],
          ["Separate batch and streaming pipelines for the same data", "One engine for both"],
          ["Data is checked after it is loaded", "Data is checked as it arrives"],
        ],
      },
    ],
    related: ["built-in-ml-models", "clear", "compute-savings"],
  },
  {
    slug: "custom-agents",
    name: "Custom agents",
    summary: "Design an agent workflow around your own process, with every run on record.",
    metaTitle: "Custom agents with QCrew Workflows",
    metaDescription:
      "With QCrew Workflows your team sets out the steps of an agent workflow and where a person must review. Every run is recorded.",
    headline: "Design an agent workflow around your own process, with every run on record.",
    lead: "With QCrew Workflows, your team sets out the steps, what each step may use and where a person must review. Every run records which version of the workflow ran, the evidence it used and the decisions taken.",
    tags: ["Sovereign", "Capped compute"],
    image: "/assets/brand/section-features.webp",
    heroLinks: [{ label: "Agents on QBricks", href: "/product/agents" }],
    blocks: [
      {
        kind: "steps",
        eyebrow: "QCrew Workflows",
        heading: "How your team sets up a workflow.",
        lead: "Four steps, carried out by the people who own the process.",
        steps: [
          { title: "Set out the steps", text: "Describe the steps of your process in a form." },
          { title: "Set the limits", text: "Choose what each step may use and where a person must review." },
          { title: "Compare changes", text: "See what changed between one version of the workflow and the next." },
          { title: "Publish a version", text: "Publish the workflow as a version, so every run can be tied to it." },
        ],
      },
      {
        kind: "points",
        items: [
          {
            label: "A record your control functions can use",
            heading: "Show what ran, on which data, and who decided.",
            text: "When a case is questioned months later, you open the run and see the version of the workflow that handled it, the evidence it used and each decision taken.",
          },
          {
            label: "Designed for your process",
            heading: "The work only your institution does.",
            text: "Off-the-shelf agents do not know how your institution works. Build one for a reconciliation that follows your own rules, a review step unique to your risk framework, or a report your regulator asks for in a particular way.",
          },
          {
            label: "Our guardrails",
            heading: "Every workflow inherits the controls.",
            text: "Custom workflows go through the same data checks, approvals and audit trail as the Agentic Crew. They can run on your own AI models, with no per-use fees to a model provider, or on an approved hosted model with a usage budget.",
            links: [{ label: "Meet the Agentic Crew", href: "/product/agentic-crew" }],
          },
          {
            label: "Where to start",
            heading: "Start where the manual effort is highest.",
            text: "Alert triage, customer due diligence refresh and evidence gathering take a lot of people and follow set rules, which makes them good first workflows. See the [AML](/solutions#aml) and [KYC](/solutions#kyc) use cases.",
          },
        ],
      },
    ],
    related: ["agentic-crew", "bring-your-own-model", "clear"],
  },
  {
    slug: "bring-your-own-model",
    name: "Bring your own model",
    summary: "Test a new model beside the approved one, promote it, or roll back.",
    metaTitle: "Bring your own model",
    metaDescription:
      "Run a new model beside the approved one on the same data, compare the results, promote it and roll back if you need to.",
    headline: "Test a new model beside the approved one. Promote it. Roll back if you need to.",
    lead: "Run a new model alongside the approved one on the same data and compare the results before anything changes. Your models stay yours, and so does the data.",
    tags: ["Sovereign"],
    image: "/assets/brand/hero-ml.webp",
    heroLinks: [{ label: "Machine learning on QBricks", href: "/product/machine-learning" }],
    blocks: [
      {
        kind: "steps",
        eyebrow: "Changing a model safely",
        heading: "From candidate to approved, with a way back.",
        lead: "How a bank moves from one model to the next.",
        steps: [
          { title: "Run side by side", text: "Run the new model alongside the approved one, on the same data." },
          { title: "Compare results", text: "See where the two models agree and where they differ, case by case." },
          { title: "Promote", text: "Promote the new model when the comparison supports it." },
          { title: "Roll back", text: "Return to the previous model if you need to." },
        ],
      },
      {
        kind: "points",
        items: [
          {
            label: "A fair comparison",
            heading: "Both models see the same data, as it stood at the time.",
            text: "Each model is given the data as it stood when each decision was made, so a difference in the result comes from the model and not from the data.",
            links: [{ label: "Streaming data", href: "/product/streaming-data" }],
          },
          {
            label: "The model stays yours",
            heading: "Your model and your data stay in your environment.",
            text: "Your model runs where it runs today. QBricks does not train on your data and does not send it to a third party.",
          },
          {
            label: "Better inputs, same model",
            heading: "Most model problems are data problems.",
            text: "Every input is checked against the agreed rules, scored for quality and traceable to its source before your model sees it. The model does not change. The quality of its inputs does.",
          },
          {
            label: "Results you can explain",
            heading: "Trace a prediction back to the records behind it.",
            text: "Predictions are stored with the same checks and audit trail as the data that went in, so model risk teams can explain a result without rebuilding anything by hand. Credit, fraud, AML and pricing models connect with a few lines of code. Language models can run inside your own environment or on an approved hosted service.",
          },
        ],
      },
    ],
    related: ["built-in-ml-models", "streaming-data", "bring-your-own-cloud"],
  },
  {
    slug: "built-in-ml-models",
    name: "Built-in ML models",
    summary: "Score a case in one query and send the uncertain ones for review.",
    metaTitle: "Built-in machine learning models",
    metaDescription:
      "Four types of model are included in QBricks. Score a case in one query, on data that has already been checked, and send the uncertain ones for review.",
    headline: "Score a case in one query. Send the uncertain ones for review.",
    lead: "Four types of model are included in EOS, the engine inside QBricks. They run where your checked data already is, so there is no separate machine learning platform to set up.",
    tags: ["Streaming data"],
    image: "/assets/brand/hero-why.webp",
    heroLinks: [{ label: "Machine learning on QBricks", href: "/product/machine-learning" }],
    blocks: [
      {
        kind: "cards",
        eyebrow: "Built in",
        heading: "Models you can choose.",
        items: [
          { title: "Logistic regression", text: "A simple, transparent starting point, where it is easy to explain what drove each result." },
          { title: "Random forests", text: "Many decision trees voting together. Copes well with mixed and messy data." },
          { title: "Gradient-boosted trees", text: "Trees trained in sequence, each correcting the last. A strong default for risk and fraud data." },
          { title: "Graph attention networks", text: "Learns from how records connect to each other, not only from each record on its own." },
        ],
      },
      {
        kind: "points",
        items: [
          {
            label: "Knows when it is unsure",
            heading: "When more than one answer is plausible, the case goes to a reviewer.",
            text: "A classification model returns a calibrated set of possible answers. Where one answer remains, the case can proceed. Where more than one remains plausible, the model flags the case for a person.",
          },
          {
            label: "Train your own",
            heading: "If you can write a query, you can train a model.",
            text: "Choose a model type, point it at your data and train it in place. There is no export, no separate environment and no hand-off between teams. The prediction appears in the results your analyst is already working with.",
          },
          {
            label: "Always current",
            heading: "A score updates when the record does.",
            text: "There is no overnight scoring run. When the underlying record changes, the score changes with it.",
            links: [{ label: "Streaming data", href: "/product/streaming-data" }],
          },
          {
            label: "QLabs for data science teams",
            heading: "Data science on checked, current data.",
            text: "QLabs gives data science teams direct access to checked, current data. Their work is governed from the first experiment, not fixed up before go-live.",
            links: [{ label: "Bring your own model", href: "/product/bring-your-own-model" }],
          },
        ],
      },
    ],
    related: ["bring-your-own-model", "streaming-data", "agentic-crew"],
  },
];

export const featureBySlug = (slug: string) => FEATURES.find((feature) => feature.slug === slug);

export const featureHref = (slug: string) => `/product/${slug}`;
