// The eight product pages David asked for on 8 Dec 2026 ("QBricks new site pages").
// Substance and figures are his. Wording was changed only to follow the site rules:
// plain language, the cost canon in STRATEGY.md, and no claims beyond his draft.
// Text supports inline links written as [label](/path).

export type FeatureLink = { label: string; href: string };

export type FeatureBlock =
  | {
      kind: "pillars";
      eyebrow: string;
      heading: string;
    }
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
      items: { label: string; heading: string; subhead: string; text: string; links?: FeatureLink[] }[];
    }
  | {
      kind: "cards";
      eyebrow?: string;
      heading: string;
      lead?: string;
      items: { title: string; text: string }[];
    }
  | {
      kind: "compare";
      eyebrow?: string;
      heading: string;
      rows: [string, string][];
    }
  | {
      kind: "stats";
      eyebrow: string;
      heading: string;
      lead: string;
      items: { label: string; value: string; unit: string; text: string }[];
    }
  | {
      kind: "table";
      eyebrow: string;
      heading: string;
      head: [string, string, string, string];
      rows: [string, string, string, string][];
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
    short: "The rules are agreed, versioned and published before any data moves.",
    heading: "Fix a failed record without losing its history.",
    text: "Every pipeline is built from a data contract: rules written in ODCS, an open standard, and agreed, versioned and published before any data moves. When a record fails a rule, a data steward can inspect it, correct it and release it with its history intact.",
    links: [{ label: "How records are checked", href: "/product#check" }],
  },
  {
    letter: "L",
    name: "Local",
    short: "Your environment, your cloud and your models.",
    heading: "Sovereign by design.",
    text: "QBricks runs in your own environment on [EOS](/eos), our engine. Your data stays in your own cloud, and your agents and models can run there too.",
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
    text: "EOS cuts out unnecessary decoding, data movement and join processing, so the work you move to it needs far less compute. The compute bill for that work is capped, and our fee is a share of what you save.",
    links: [{ label: "Compute savings", href: "/product/compute-savings" }],
  },
  {
    letter: "A",
    name: "Auditable",
    short: "Evidence, model version and approval behind every decision.",
    heading: "Open a decision and see what is behind it.",
    text: "Lineage shows where each number came from. Every transformation, agent action and exception is tracked, with the evidence, the model version and the approval kept beside it.",
    links: [
      { label: "Agentic Crew", href: "/product/agentic-crew" },
      { label: "Custom agents", href: "/product/custom-agents" },
    ],
  },
  {
    letter: "R",
    name: "Real-time",
    short: "A corrected record updates everything built on it.",
    heading: "Always working on current data.",
    text: "Every data product is a managed view that updates as changes land, so data products, models and agents work on current data. When a source record is corrected, everything built on it updates.",
    links: [
      { label: "Streaming data", href: "/product/streaming-data" },
      { label: "Built-in ML models", href: "/product/built-in-ml-models" },
    ],
  },
];

const QUANTEXA_NOTE =
  "Illustrative example. Entity resolution and graph generation are provided by Quantexa. [See the master data use case](/solutions#mdm).";

const OWN_MODELS_TEXT = "inside your own perimeter, so there are no per-token fees to a model provider. If you prefer an approved hosted model, use that and set a usage budget.";

export const FEATURES: Feature[] = [
  {
    slug: "clear",
    name: "CLEAR",
    summary: "Five commitments behind every pipeline, data product and agent.",
    metaTitle: "CLEAR data, powered by EOS",
    metaDescription:
      "CLEAR is five commitments behind every QBricks pipeline, data product and agent: contracted, local, efficient, auditable and real-time.",
    headline: "CLEAR data, powered by EOS.",
    lead: "Open any decision and see the evidence, the model version and the approval behind it. CLEAR is the QBricks answer to the black box: five commitments that hold for every pipeline, data product and agent.",
    tags: ["Sovereign", "Capped compute", "Streaming data"],
    image: "/assets/brand/hero-product.webp",
    blocks: [
      { kind: "pillars", eyebrow: "The five commitments", heading: "What every QBricks deployment is built on." },
      {
        kind: "steps",
        eyebrow: "CLEAR in one case",
        heading: "What happens when the evidence changes.",
        lead: "A financial-crime investigator is looking at two customer records that appear to match.",
        steps: [
          {
            title: "The match is explained",
            text: "Quantexa entity resolution links the two records. QBricks shows which details support the match, so the investigator sees why.",
          },
          {
            title: "Same person or related party",
            text: "Quantexa distinguishes a related party from the same person. QBricks sends an ambiguous case to a reviewer.",
          },
          {
            title: "A source record is corrected",
            text: "The investigator can see which conclusion used that record, and what now needs a second look.",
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
          ["Pipeline logic buried in hand-built code", "Contracted: logic agreed, versioned and published"],
          ["Your data processed in someone else's cloud", "Local: your environment, your cloud, your models"],
          ["A compute bill that moves with every workload", "Efficient: a capped compute bill for the work you move"],
          ["Decisions nobody can explain afterwards", "Auditable: evidence, model version and approval on every decision"],
          ["Conclusions built on last night's load", "Real-time: a corrected record updates everything built on it"],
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
      "QBricks deploys into the cloud you already run. Your data stays in your account, your teams keep their tools and you choose which work moves to EOS.",
    headline: "Keep your data, your controls and your tools. Choose what moves.",
    lead: "QBricks deploys into the cloud you already run. Your data stays in your account, your teams keep the analytics tools they use, and you decide which work moves to EOS, our engine.",
    tags: ["Sovereign"],
    image: "/assets/brand/hero-integrations.webp",
    blocks: [
      {
        kind: "points",
        items: [
          {
            label: "Ownership",
            heading: "Your data never leaves your account.",
            subhead: "There is no QBricks-hosted service in the middle.",
            text: "Each record is checked against its data contract as it arrives and published as a data product in open formats (Iceberg, Parquet) in your own storage. There is no copy on anyone else's infrastructure and no second estate to secure.",
          },
          {
            label: "Continuity",
            heading: "Your teams keep the tools they know.",
            subhead: "Nothing your analysts rely on has to be replaced.",
            text: "Analysts keep working in Microsoft Fabric, Snowflake or your own database. QBricks connects to those platforms and to on-premise databases, and publishes governed data products back to them.",
            links: [{ label: "How it fits your platform", href: "/integrations" }],
          },
          {
            label: "You choose what moves",
            heading: "Move the expensive work first.",
            subhead: "Each workload you move runs on EOS, with a capped compute bill.",
            text: "Start with the workloads that cost most to run and leave the rest where they are. In our measured runs, EOS used one machine for pipeline builds, three workers for 99 analytical queries at 1 TB, and nine for 12 TB of ingestion.",
            links: [
              { label: "See the measured results", href: "/product/compute-savings" },
              { label: "See the benchmarks", href: "/eos#benchmarks" },
            ],
          },
          {
            label: "Your controls",
            heading: "Deployed inside your perimeter, from a single file.",
            subhead: "You decide the region, hold the keys and own the audit trail.",
            text: "QBricks installs into your own cloud account and inherits the identity, network and encryption policies you already enforce. Infrastructure and workloads come up together from a single file. Our aim is hours, not months. Your security team reviews one deployment, in an environment they already operate.",
          },
        ],
      },
    ],
    related: ["clear", "compute-savings", "bring-your-own-model"],
  },
  {
    slug: "compute-savings",
    name: "Compute savings",
    summary: "Three measured runs, and what changes on the compute bill.",
    metaTitle: "Compute savings: measured results",
    metaDescription:
      "EOS took in 1 TB of raw CSV every 50.6 seconds in a timed run. See three measured workloads and what changes on the compute bill for the work you move.",
    headline: "1 TB of raw data taken in every 50.6 seconds.",
    lead: "Measured on a timed run of the loading step alone: nine workers and a coordinator took in 12.082 TB of raw CSV files in 610.795 seconds. With source checks and validation included, the full run took 723.878 seconds, about 60 seconds per TB.",
    tags: ["Capped compute"],
    image: "/assets/brand/eos-bar.webp",
    heroLinks: [
      { label: "Open the cost calculator", href: "/resources/cost-calculator" },
      { label: "See the benchmarks", href: "/eos#benchmarks" },
    ],
    blocks: [
      {
        kind: "stats",
        eyebrow: "Measured results",
        heading: "Three workloads, three separate runs.",
        lead: "Each figure comes from a different workload on a different configuration. They stand on their own and are not combined into a single saving.",
        items: [
          {
            label: "Ingestion",
            value: "50.6",
            unit: "seconds per TB",
            text: "Nine workers and a coordinator took in 12.082 TB of raw CSV in 610.795 seconds. Including source checks and validation, the full run took 723.878 seconds. All eight table counts and the checked samples passed.",
          },
          {
            label: "Pipeline builds",
            value: "About 15",
            unit: "seconds",
            text: "A suite of 22 queries derived from the TPC-H benchmark, at SF100 scale, on one machine. The best recorded run took 14.790 seconds. A series of five rounds had a median of 15.852 seconds.",
          },
          {
            label: "Query",
            value: "144 to 210",
            unit: "seconds",
            text: "99 analytical queries at 1 TB on three workers and a coordinator. After a warm-up, four complete passes took 209.54, 159.51, 148.86 and 144.11 seconds. All 396 executions completed.",
          },
        ],
      },
      { kind: "note", text: "These are our own test runs. Results are unaudited and are not comparable to published TPC results. Query timings are the sum of query times as seen by the client. Seven of the 99 queries returned row counts that differ from the published reference counts, so independent validation of that run's correctness is still open." },
      {
        kind: "table",
        eyebrow: "End to end",
        heading: "Where the bill comes from, and what changes.",
        head: ["Stage", "What usually drives the bill", "What QBricks does", "Evidence"],
        rows: [
          [
            "Ingestion",
            "Cluster hours to land and convert raw files",
            "Streams data in and keeps it in one format from end to end, so nothing is converted between stages",
            "1 TB of raw CSV every 50.6 seconds, on nine workers and a coordinator, in a 12.082 TB run",
          ],
          [
            "Pipeline builds",
            "Hand-built jobs, re-run in full every night",
            "Builds pipelines from data contracts and updates only what has changed",
            "About 15 seconds for the 22-query suite derived from TPC-H at SF100, on one machine",
          ],
          [
            "Query",
            "Warehouses sized for peak load",
            "An engine that skips unnecessary work",
            "99 analytical queries at 1 TB in 144 to 210 seconds per pass, on three workers and a coordinator",
          ],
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
            text: "QBricks routes each workload to EOS or leaves it where it runs today. Start with the work that costs most to run.",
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
      { kind: "note", text: "Savings in the cost calculator are shown before the QBricks gain share. [Open the cost calculator](/resources/cost-calculator) to put a number on your own workload." },
    ],
    related: ["clear", "bring-your-own-cloud", "streaming-data"],
  },
  {
    slug: "agentic-crew",
    name: "Agentic Crew",
    summary: "Stanley and the crew bring the evidence and wait for your decision.",
    metaTitle: "The Agentic Crew, led by Stanley",
    metaDescription:
      "The QBricks Agentic Crew is a team of AI agents that keeps data governed. You see what each agent found and what it proposes before anything is decided.",
    headline: "A crew that brings the evidence, proposes the action and waits for your decision.",
    lead: "The QBricks Agentic Crew is a team of AI agents, led by Stanley, that does the specialist work of keeping data governed. You see what each agent found and what it proposes before anything is decided.",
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
            title: "The evidence retrieved",
            text: "The crew pulls the Quantexa match, the details that support it and the ones that do not, from governed data products.",
          },
          {
            title: "The proposed action",
            text: "Treat as the same person, record as a related party, or send to a reviewer because the case is ambiguous.",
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
          { title: "Source profiling", text: "Profiles new sources so your analysts start from a described, scored dataset." },
          { title: "Contracts and quality rules", text: "Drafts the data contracts and the quality rules that every record is checked against." },
          { title: "Pipeline building", text: "Builds pipelines from the agreed contracts, in place of hand-written jobs." },
          { title: "Regulation mapping", text: "Maps regulatory requirements to the data they apply to." },
        ],
      },
      {
        kind: "points",
        items: [
          {
            label: "You set the autonomy",
            heading: "Choose what needs review and what may run unattended.",
            subhead: "Control sits with you, action by action.",
            text: "You choose which actions require review and which verified actions may run unattended. Tighten the policy for a new process and relax it as the crew proves itself.",
          },
          {
            label: "Your own models",
            heading: "Run agents on your own models, with no per-token provider fees.",
            subhead: "Prompts, metadata and results stay in your environment.",
            text: `The crew can run on a model ${OWN_MODELS_TEXT}`,
            links: [{ label: "Bring your own model", href: "/product/bring-your-own-model" }],
          },
          {
            label: "Decision history",
            heading: "Open any decision and see what was behind it.",
            subhead: "Every agent action is tracked.",
            text: "Risk, Compliance and Audit can open a decision and see the evidence, the model version and the approval behind it.",
            links: [{ label: "See how this fits CLEAR", href: "/product/clear" }],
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
    metaTitle: "Streaming data products",
    metaDescription:
      "In QBricks every data product updates as changes land. A correction reaches every result built on it, and yesterday's position can still be reproduced.",
    headline: "A payment is reversed. The exposure updates. Yesterday's position is still there.",
    lead: "In QBricks every data product is a managed view that updates as changes land, so loading data becomes streaming. The customer's exposure updates, and you can still reproduce the position the analyst saw yesterday.",
    tags: ["Streaming data"],
    image: "/assets/brand/hero-data-products.webp",
    heroLinks: [{ label: "See the benchmarks", href: "/eos#benchmarks" }],
    blocks: [
      {
        kind: "points",
        items: [
          {
            label: "Late corrections",
            heading: "A correction reaches every conclusion built on it.",
            subhead: "No waiting for the next full run.",
            text: "When a source record is corrected or a payment is reversed, each view that depends on it is updated. The exposure, the score and the report all move together.",
          },
          {
            label: "Historical replay",
            heading: "Reproduce what the analyst saw.",
            subhead: "Yesterday's position is not overwritten.",
            text: "Ask for a position as it stood at a point in time and get the figures the analyst worked from. That is what a reviewer, an auditor or a regulator will ask for.",
          },
          {
            label: "Ingestion becomes streaming",
            heading: "Define the data product once. It stays current.",
            subhead: "There is no separate streaming system to build or run.",
            text: "Define a data product as a managed view. From then on, [EOS](/eos), our engine, streams changes in as they land. The same definition serves the first load and every change after it.",
          },
          {
            label: "Incremental, not recomputed",
            heading: "Process the change, not the table.",
            subhead: "Less work means less compute.",
            text: "A nightly batch reprocesses everything to find what changed. Incremental views process only the change, then update each view that depends on it.",
            links: [{ label: "Compute savings", href: "/product/compute-savings" }],
          },
          {
            label: "Freshness",
            heading: "Know how current each data product is.",
            subhead: "Checked on arrival, not after the load.",
            text: "Each record is checked against its data contract as it arrives. Quality scores, lineage and freshness move with the data, so nothing reaches a consumer unchecked.",
          },
          {
            label: "Point-in-time inputs",
            heading: "Models and agents read the data as it stood.",
            subhead: "Feature sets, built-in models and agents share the same streaming data products.",
            text: "A [perpetual KYC profile](/solutions#pkyc) or a [fraud score](/solutions#fraud) reflects the latest event, and a model can be tested on the features as they stood at the time.",
            links: [{ label: "Bring your own model", href: "/product/bring-your-own-model" }],
          },
        ],
      },
      {
        kind: "compare",
        eyebrow: "Before and after",
        heading: "Batch pipelines and incremental views.",
        rows: [
          ["Data hours to a day old", "Updated as changes land"],
          ["A correction waits for the next full run", "A correction updates every view that depends on it"],
          ["Yesterday's position is overwritten", "Yesterday's position can be reproduced"],
          ["Batch jobs plus a separate streaming platform", "One engine"],
          ["Governance checked after load", "Governance checked on arrival"],
        ],
      },
    ],
    related: ["built-in-ml-models", "clear", "compute-savings"],
  },
  {
    slug: "custom-agents",
    name: "Custom agents",
    summary: "Build the workflow your process needs and publish it as a version.",
    metaTitle: "Custom agents with QCrew Workflows",
    metaDescription:
      "In QCrew Workflows your team defines the stages, tools and review points of an agent workflow. Every run records the version, the evidence and the decisions.",
    headline: "Build the workflow your process needs, and publish it as a version.",
    lead: "In QCrew Workflows your team defines the stages, the tools each stage may use and the points where a person reviews. Every run records the workflow version, the evidence and the decisions.",
    tags: ["Sovereign", "Capped compute"],
    image: "/assets/brand/section-features.webp",
    heroLinks: [{ label: "Agents on QBricks", href: "/product/agents" }],
    blocks: [
      {
        kind: "steps",
        eyebrow: "QCrew Workflows",
        heading: "How your team builds a workflow.",
        lead: "Four steps, done by the people who own the process.",
        steps: [
          { title: "Define the stages", text: "Set out the stages of the process in a form or in JSON." },
          { title: "Set tools and review points", text: "Choose the tools each stage may use and where a person must review." },
          { title: "Compare revisions", text: "See what changed between one revision of the workflow and the next." },
          { title: "Publish a version", text: "Publish the workflow as a version, so every run can be tied to it." },
        ],
      },
      {
        kind: "points",
        items: [
          {
            label: "A record a control function can use",
            heading: "Every run records the workflow version, evidence and decisions.",
            subhead: "You can show what ran, on which data, and who decided.",
            text: "When a case is questioned months later, you open the run and see the version of the workflow that handled it, the evidence it used and each decision taken.",
          },
          {
            label: "Built around your process",
            heading: "The work only your institution does.",
            subhead: "Off-the-shelf agents do not know how your institution works.",
            text: "A reconciliation that follows your own rules. A review step unique to your risk framework. A report your regulator asks for in a particular way.",
          },
          {
            label: "Your own models",
            heading: "Run agents on your own models, with no per-token provider fees.",
            subhead: "The same choice as the QBricks crew.",
            text: `Workflows can run on a model ${OWN_MODELS_TEXT}`,
            links: [{ label: "Bring your own model", href: "/product/bring-your-own-model" }],
          },
          {
            label: "Our guardrails",
            heading: "Every workflow inherits the controls.",
            subhead: "The control is in the data layer the agent has to go through.",
            text: "Custom workflows work through the same data contracts, quality scores, approvals and lineage as the Agentic Crew.",
            links: [{ label: "Meet the Agentic Crew", href: "/product/agentic-crew" }],
          },
          {
            label: "Where to start",
            heading: "Start where the manual effort is highest.",
            subhead: "AML, customer due diligence and KYC are natural first workflows.",
            text: "Alert triage, customer due diligence refresh and evidence gathering are heavy on people and rules, which makes them good candidates for a first workflow. See the [AML](/solutions#aml) and [KYC](/solutions#kyc) use cases.",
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
      "Run a candidate model beside the approved one on the same point-in-time data, compare the outcomes, promote it and roll back if you need to.",
    headline: "Test a new model beside the approved one. Promote it. Roll back if you need to.",
    lead: "Run a candidate alongside the approved model on the same point-in-time features and compare the outcomes before anything changes. Your models stay yours, and so does the data.",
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
          { title: "Run side by side", text: "Run the candidate alongside the approved model on the same point-in-time features." },
          { title: "Compare outcomes", text: "See where the two models agree and where they differ, case by case." },
          { title: "Promote", text: "Promote the candidate when the comparison supports it." },
          { title: "Roll back", text: "Return to the previous model if you need to." },
        ],
      },
      {
        kind: "points",
        items: [
          {
            label: "Same point-in-time features",
            heading: "A fair comparison, on the data as it stood.",
            subhead: "Both models see the same inputs.",
            text: "Each model is fed the features as they stood at the time of each decision, so a difference in outcome comes from the model and not from the data.",
            links: [{ label: "Streaming data", href: "/product/streaming-data" }],
          },
          {
            label: "The model stays yours",
            heading: "Weights, features and prompts stay in your environment.",
            subhead: "QBricks does not train on your data.",
            text: "Your model runs where it runs today. QBricks does not train on your data and does not send it to a third party.",
          },
          {
            label: "Better inputs, same model",
            heading: "Most model problems are data problems.",
            subhead: "Every input is checked before your model sees it.",
            text: "Each input is checked against its data contract, scored for quality and traceable to source. The model does not change. What it is fed does.",
          },
          {
            label: "Predictions under the same governance",
            heading: "Trace a prediction back to the records behind it.",
            subhead: "Outputs are written back as data products.",
            text: "Predictions carry the same contracts, lineage and audit trail as the data that went in. Model risk teams can explain a result without rebuilding the pipeline by hand.",
          },
          {
            label: "Connecting a model",
            heading: "The frameworks your data scientists already use.",
            subhead: "The QBricks Python SDK pulls contract-checked data products into your own models.",
            text: "Credit, fraud, AML and pricing models connect through the Python SDK. Language models can run inside your perimeter or on an approved hosted service.",
          },
        ],
      },
    ],
    related: ["built-in-ml-models", "streaming-data", "bring-your-own-cloud"],
  },
  {
    slug: "built-in-ml-models",
    name: "Built-in ML models",
    summary: "Score a case in SQL and send the uncertain ones for review.",
    metaTitle: "Built-in machine learning models",
    metaDescription:
      "Logistic regression, random forests, gradient-boosted trees and graph attention networks are built into EOS. Score a case in SQL, on governed data.",
    headline: "Score a case in SQL. Send the uncertain ones for review.",
    lead: "Logistic regression, random forests, gradient-boosted trees and graph attention networks are built into EOS, our engine. They run where your governed data already lives, with no separate machine learning platform to set up.",
    tags: ["Streaming data"],
    image: "/assets/brand/hero-why.webp",
    heroLinks: [{ label: "Machine learning on QBricks", href: "/product/machine-learning" }],
    blocks: [
      {
        kind: "cards",
        eyebrow: "Built into EOS",
        heading: "Models you can choose.",
        items: [
          { title: "Logistic regression", text: "A transparent baseline for classification, where each input's contribution is easy to explain." },
          { title: "Random forests", text: "Many decision trees voting together, robust on mixed and noisy tabular data." },
          { title: "Gradient-boosted trees", text: "Trees built in sequence, each correcting the last. A strong default for tabular risk and fraud data." },
          { title: "Graph attention networks", text: "Models that learn from the connections between entities, not only from each record on its own." },
        ],
      },
      {
        kind: "points",
        items: [
          {
            label: "Calibrated prediction sets",
            heading: "When more than one label is plausible, the case goes to a reviewer.",
            subhead: "The model tells you when it cannot separate the options.",
            text: "A classifier returns a calibrated prediction set. Where one label remains, the case can proceed. Where more than one label remains plausible, the model flags the case and routes it for review.",
          },
          {
            label: "Build your own in SQL",
            heading: "If you can write a query, you can build a model.",
            subhead: "Choose the algorithm, point it at a data product and train it in place.",
            text: "There is no export, no separate environment and no hand-off between teams. Analysts call a model from the query they are already writing and get a prediction back as a column.",
          },
          {
            label: "Scored on streaming data",
            heading: "A score updates when the record does.",
            subhead: "Models read data products that update as changes land.",
            text: "There is no overnight scoring run. When the underlying record changes, the features and the score change with it.",
            links: [{ label: "Streaming data", href: "/product/streaming-data" }],
          },
          {
            label: "QLabs for data science teams",
            heading: "Machine learning, feature engineering and data science on governed, streaming data products.",
            subhead: "Features and predictions carry the same contracts and lineage as the source data.",
            text: "QLabs gives data science teams direct access to governed, streaming data products. What they build is governed from the first experiment, not retrofitted before go-live.",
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
