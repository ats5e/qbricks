# Site inventory: resources routes

Source: main checkout, `src/app/resources/**`, `src/components/resources/*`, `src/components/diagrams/{Quantexa,Cloudera}FlowDiagram.tsx`, `src/app/layout.tsx`, `src/lib/seo.ts`, `src/app/sitemap.ts`, `src/components/layout/{Navbar,Footer}.tsx`. Read on 2 Dec 2026. Read-only; nothing in the checkout was changed.

Notes on method:

- All six partner pages (`qbricks-databricks`, `-fabric`, `-snowflake`, `-quantexa`, `-cloudera`, `-alteryx`) render one shared component, `CapabilityOverview.tsx`, with a content object per page. The H1 pattern and all buttons are in the component.
- White papers and insights are data-driven: `whitepapers/data.ts` (13 papers) and `insights/data.ts` (6 insights), each rendered by a `[slug]/page.tsx` template.
- `whitepapers/data.ts` is modified and uncommitted in the working tree. The first two papers (`agents-break-the-bank`, `agents-next-demand`) and their PDFs and images are untracked, so they may not be live yet.
- Every page also carries the site-wide navbar button "Request a demo" (to `/contact`). It is not repeated in each row below.

## Site-level strings (verbatim)

| Item | Where | Text |
|---|---|---|
| Default title | `layout.tsx` | "QBricks \| Governed, AI-Ready Data Without Hand-Built Pipelines" |
| Title template | `layout.tsx` | "%s \| QBricks" |
| Meta description | `layout.tsx` | "QBricks turns systems of record into governed, AI-ready data products in hours. Works with Databricks, Microsoft Fabric, Snowflake or your own database." |
| Open Graph and Twitter title | `layout.tsx` | "QBricks, No more hand-built data pipelines." |
| Open Graph and Twitter description | `layout.tsx` | "Governed, AI-ready data products, in hours, not years." |
| OG image alt text | `layout.tsx` and `seo.ts` (same string in both) | "QBricks, No more hand-built data pipelines." |
| Structured data (Organization) description | `layout.tsx` | "AI-enabled metadata management platform delivering governed, contract-enforced data products." |
| Structured data, other fields | `layout.tsx` | name "QBricks"; legalName "Infinium Consulting B.V."; email "sales@infinium.consulting"; address "Edge Olympic, Fred. Roeskestraat 115", Amsterdam, NL; parentOrganization "Infinium"; sameAs "https://infinium-technology.com/" |
| Footer tagline | `Footer.tsx` | "AI-enabled data management for your organisation. Built for governed, secure, auditable enterprise data." |
| Footer parent line | `Footer.tsx` | "A product of" [Infinium lockup] "Engineering with context." |
| Footer legal line | `Footer.tsx` | "© 2026 Infinium Consulting B.V. All rights reserved." and "qbricks.ai" |
| Navbar links | `Navbar.tsx` | Product (`/product`), EOS (`/eos`), Solutions (`/solutions`), Why QBricks (`/why-qbricks`), Resources (`/resources`) |
| Navbar button | `Navbar.tsx` | "Request a demo" to `/contact` |
| Skip link | `layout.tsx` | "Skip to content" |

Footer columns: Product (Product, EOS, Machine learning, Agents, Why QBricks, Integrations, Sustainability); Solutions (pKYC / AMLR, AML, KYC, Fraud & financial crime, Contextual MDM, Credit & ESG risk, Data products); Resources (All resources, White papers, Insights, Cost calculator); Company (About, Contact, Privacy). The footer Resources column does not link to the capability overviews or the 10 reasons video.

`seo.ts`: `pageMeta()` builds per-page title, description, canonical and share previews. Every page shares the same OG image and the same alt text. `clip()` trims descriptions to 155 characters and appends "…".

`sitemap.ts`: 22 static routes (home, /product, /product/machine-learning, /product/agents, /eos, /sustainability, /solutions, /solutions/data-products, /integrations, /why-qbricks, /resources, /resources/cost-calculator, /resources/10-reasons-why, the six /resources/qbricks-* pages, /about, /contact, /privacy) plus one entry per white paper and per insight. Home priority 1, other static 0.7 weekly, papers and insights 0.6 monthly.

Three site-level descriptions of the product disagree with each other before a visitor reaches any page: the meta description says it "turns systems of record into governed, AI-ready data products", the structured data says "AI-enabled metadata management platform", and the footer says "AI-enabled data management". The homepage hero (outside this brief, read for comparison) says "Significantly reduce your compute costs." and "QBricks combines a high-performance SQL engine with the tools to manage, govern and provide AI ready data."

## Route table

| Route | Job of the page (one line) | Headline claim (H1 verbatim) | Call to action (labels verbatim, destination) | Terms used without explanation | Repeats or contradicts |
|---|---|---|---|---|---|
| `/resources` | Hub listing white papers, the cost calculator, one video, insights, six partner overviews and a five-question FAQ. | "Make data your competitive edge." | Section pills "White papers", "Watch", "Insights", "Capability overviews", "FAQ" (in-page anchors) and "Cost calculator" (`/resources/cost-calculator`). "Read & download" x13 (each white paper page). "Open the calculator" (`/resources/cost-calculator`). Unlabelled play button on the video card (`/resources/10-reasons-why`). "Read the insight" x6 (each insight page). "Read the overview" x6 (each partner page). "Request a demo" (`/contact`). | CDO; AI-ready; data foundation; metadata management; ETL workflows; Data Contracts; Data Products; SQL push-down; cloud-agnostic; open, portable formats; agentic automation; human-in-the-loop; local compute; Unity Catalog; Delta Parquet; OneLake; Iceberg tables; Cortex AI; entity-ready; field-mapped; ODCS-governed; lakehouse; single-file deployment. | H1 says nothing about what the product is, and does not match any other page's promise. FAQ answer "An AI-enabled metadata management platform that builds and deploys data quality and ETL workflows through Data Contracts and Data Products." repeats the structured data wording but contradicts the footer ("AI-enabled data management") and the homepage hero ("a high-performance SQL engine with the tools to manage, govern and provide AI ready data"). FAQ "Hours, not weeks." contradicts the OG description "in hours, not years", the partner pages "in hours, not months of pipeline building" and the Bronze paper "in hours, not quarters". FAQ says delivery is "via SQL push-down"; partner pages say work runs on "local compute ... with no cloud dependency". Meta description ("Insights and FAQ on AI-ready metadata management, data contracts, lakehouse governance, AML and KYC data foundations.") omits white papers, the calculator and the overviews, which are most of the page. Video card text repeats the 10 reasons page description almost word for word. Card title pattern "Trusted data for {partner}" restates each partner page H1. |
| `/resources/cost-calculator` | Interactive model with 12 sliders estimating annual saving across four cost lines, with an explainer accordion above it. | "Re-allocate your data remediation team to more rewarding activities" | "Request a demo" (`/contact`), once, at the bottom. No link back to Resources. | Data remediation; FTE; loaded cost; cost lines; metadata-driven rules; data stewards; SQL push-down; "Share removed by push-down"; Rust engine; containerised app; OneLake; egress; opex; server-side; gain share model; gross savings; "compute trap"; data estate. | The H1 is about redeploying people, but the page title and the H2 are "Where QBricks takes cost out", and the first cost line says "Headcount falls from [N] to [n] FTE" and "remediation payroll removed" (default sliders: 30 FTE down to 1). Re-allocation and payroll removal are different promises. Cost line 02 says rules are "applied via SQL push-down. No movement or remediation pipelines"; cost line 03 says "Local compute, desktop or in a containerised app. A lightweight Rust engine. Upload data products to Databricks, Snowflake, OneLake"; cost line 04 says "Runs on existing infrastructure, server-side". Three different accounts of where it runs on one page. "Gains are subject to a gain share model." repeats the hedge white papers ("The commercial model is gain-share") and contradicts the query paper ("a fixed, containerised fee"). The same intro sentence ("Model the saving on your own numbers across the four cost lines an organisation carries to keep data fit for use.") appears on `/resources`. The disclaimer "These numbers are indicative and illustrative only..." appears twice on the page, plus a third variant at the bottom. "Four cost lines, one engine" is the only place the engine idea surfaces and it is not explained. |
| `/resources/10-reasons-why` | Hosts one video (Mux player) with a short intro and a demo prompt. The ten reasons are not listed in text. | "10 reasons why QBricks" | "Back to Resources" (`/resources`). Play button on the video. "Request a demo" (`/contact`). | AI-ready foundation; governed data; hand-built pipelines; runaway compute; open, portable formats. | Description "See how QBricks turns governed data into an AI-ready foundation, no hand-built pipelines, no runaway compute, delivered in open, portable formats." is repeated on the `/resources` video card (minus "no runaway compute") and on `/why-qbricks`. It says QBricks "turns governed data into" something, whereas every partner page says QBricks takes "fragmented", "ungoverned" sources and makes them governed. The page gives a non-technical reader no text answer to "why", only a 2:39 video. Closing line "Ready to turn governed enterprise data into trusted, AI-ready products?" repeats the same inversion. Back link wording ("Back to Resources") differs from the other templates ("Resources / White paper"). |
| `/resources/qbricks-databricks` | Partner overview: QBricks prepares and governs data upstream, Databricks hosts and serves it. | "Trusted data, before it reaches Databricks." | Breadcrumb "Resources / Capability overview" (`/resources`). "Request a demo" (`/contact`) x2. "Explore the platform" (`/product`). "More resources" (`/resources`). | Systems of record; data products; contract-enforced; audit-ready; lakehouse; Unity Catalog; ODCS; Delta; Iceberg; local compute; single node; cluster; medallion pipelines; DBUs; "Materialise streaming views"; versioned data products; agentic metadata; DBSQL; Mosaic AI; lineage; "Q Agent" badge; SWIFT. | About 85% of the text is identical to the Fabric, Snowflake, Cloudera and Alteryx pages (hero pattern, three pillars, four steps, compute note, "QBricks handles" list, "complementary, never competing"). On one page: hero "in hours", outcome "AI-ready data in hours, not months of pipeline building.", closing "From record to lakehouse in minutes." Hours and minutes on the same page. "no cloud dependency" sits beside delivery "straight into your Databricks lakehouse". Contradicts the CFO, AI numbers and new paradigm papers, which say "QBricks runs natively on Databricks, Microsoft Fabric and Snowflake". "Local compute" pillar has the same word as kicker and title. Eyebrow "No more hand-built pipelines" matches the site OG title. |
| `/resources/qbricks-fabric` | Partner overview: QBricks lands governed Delta data in OneLake for Power BI and Copilot. | "Trusted data, before it reaches Microsoft Fabric." | Same four as Databricks: "Request a demo" (`/contact`) x2, "Explore the platform" (`/product`), "More resources" (`/resources`), plus breadcrumb. | As Databricks, plus: OneLake; Direct Lake; Delta Parquet; capacity units; dataflows; Real-Time Intelligence; eventstreams; shortcuts and mirroring; Purview; Copilot; SaaS foundation. | Same template text as the other partner pages. Closing "From record to report in minutes." against outcome "in hours, not months". Praises Fabric ("it does that exceptionally well") while the white paper "The challenges when implementing Microsoft Fabric, and the hidden cost of compute." lists five Fabric failings; the two are linked from the same hub. |
| `/resources/qbricks-snowflake` | Partner overview: QBricks delivers Iceberg tables to Snowflake so credits are kept for serving and AI. | "Trusted data, before it reaches Snowflake." | Same four as Databricks, plus breadcrumb. | As Databricks, plus: data cloud; Iceberg; Apache Polaris; SQL push-down; native tables; ELT jobs; credits; transformation warehouses; Cortex AI; Snowpark; Horizon; Marketplace. | Same template text. Step 4 offers "native tables via SQL push-down", which means the work runs on Snowflake credits, against the compute note on the same page "Your Snowflake credits stay free". Closing "From record to report in minutes." is identical to Fabric and Cloudera. Hub card says "credits stay free for Cortex AI". |
| `/resources/qbricks-quantexa` | Partner overview: QBricks delivers clean, field-mapped data so Quantexa entity resolution works first time. | "Trusted data, before it reaches Quantexa." | Same four as Databricks, plus breadcrumb. | Entity-ready; field-mapped; entity resolution; resolution-ready; decision platform; contextual scale; match rates; false positives; ODCS; Rust engine; Streaming CDC; KYC; Corporate Reg; graph analytics; "Agentic AI · GenAI"; LLM; lineage. | Eyebrow is "No more mapping projects", the only partner page that departs from "No more hand-built pipelines". Engine is "a local Rust engine" here, "a local DataFusion engine" on Cloudera and "a local compute engine" on the other four. The "complementary" sentence does not mention Quantexa at all: "Where your data-movement tooling moves and lands data, QBricks transforms and governs it into products worth resolving" which reads as copy written for a different partner, and contradicts step 1 on the same page ("Connect to source systems ... and unify them"). The diagram shows "Microsoft Fabric" as "The lakehouse" between QBricks and Quantexa, a dependency the text never states. Diagram H2 "QBricks: the layer between your data and risk detection in Quantexa." is a clearer positioning line than the H1. "Quality in, confidence out" repeats the AML and KYC insight. |
| `/resources/qbricks-cloudera` | Partner overview: QBricks delivers governed Iceberg tables into the Cloudera platform. | "Trusted data, before it reaches Cloudera." | Same four as Databricks, plus breadcrumb. | As Databricks, plus: DataFusion; Iceberg / Polaris; distributed scale; Streaming CDC; NiFi; Kafka; SDX Governance; Oracle Lakehouse; Autonomous DW; OCI Object Storage; "Live audit" badge. | Same "your data-movement tooling" sentence as Quantexa, again not naming the partner. Step 4 says "deliver them to Cloudera, Azure, Databricks, or your own database" (Azure appears nowhere else; pillar 3 on the same page lists "Cloudera, Databricks, Fabric, Snowflake, or your own database"). Diagram intro introduces "the Oracle Lakehouse served downstream" with no explanation; Oracle is otherwise mentioned only once, in the memory hedge paper. Gap title "A lakehouse is only as good as the data that reaches it." is identical to Databricks and to the lakehouse swamp insight takeaway. |
| `/resources/qbricks-alteryx` | Partner overview: QBricks governs the source data that Alteryx analyst workflows start from. | "Trusted data, before it reaches Alteryx." | Same four as Databricks, plus breadcrumb. | Analyst-ready; prep and blend; workflows; analytic apps; key-person risk; ODCS; "SQL / Files"; versioned data products; streaming views; agentic metadata. | Same template text. Compute note stretches the shared paragraph to "Your analysts' time stays free", after a sentence about single-node compute, which does not follow. Pillar says delivery is "via Databricks, Fabric, Snowflake or your own database", so Alteryx is not a direct destination, yet the H1 says "before it reaches Alteryx". Closing "From record to insight in minutes." |
| `/resources/whitepapers/[slug]` | Landing page per white paper: standfirst, three statistics, four or five numbered points, a "solution" panel, a pull quote and a PDF download. | H1 is the paper title (rendered at `h-section` size, not `h-display`). 13 titles listed below. | Breadcrumb "Resources / White paper" (`/resources`). "Download the white paper" x2 (direct PDF download, no form). "Request a demo" (`/contact`). "More resources" (`/resources`). | Across papers: ODCS; data contract; data product; EOS; embedded columnar engine; in-process; incremental materialised views; Spark; shuffle; executors; DRAM; HBM; DPU; DBU; vCPU; TPC-H; Apache DataFusion; Arrow-native; Vortex columnar format; Rust; right-sized VM; medallion; Bronze, Silver, Gold; Unity Catalog; Capacity Units; F-SKU, F64, F128; smoothing and bursting; push SQL down; before-and-after files; gain-share; backwardated; basis; variation margin; H100, B200; IPR; SRF; DORA; AMLR; BCBS 239; T+1; STR; CSRD; Scope 2 and 3; CRR3; shift left / shift right; contract boundary; landing zone. | Three papers end on the same quote or line: "The problem is not the AI solution you are trying to implement. It is the quality of your data." (`ai-compute-numbers`, `stuck-at-bronze`, and the takeaway of insight `why-ai-use-cases-fail`; a fourth variant is a point in `shift-right`). Pricing differs by paper: "a fixed, containerised fee" and "€0 marginal cost of a query" (`query-at-scale`) against "The commercial model is gain-share: QBricks is paid from audited savings" (`memory-compute-hedge`, `compute-commodity-hedge`). Where it runs differs by paper: "runs natively on Databricks, Microsoft Fabric and Snowflake, with local compute options" (`cfo-compute-cost`, `ai-compute-numbers`, `new-paradigm`) against "a Spark-free engine" on "one right-sized VM" (`memory-compute-hedge`) against "a container inside your environment" (`query-at-scale`). Streaming differs: `realtime-regulation` says QBricks "is a streaming data management platform"; the two hedge papers say "Large joins, streaming and ML stay on Spark". Data movement differs: `agents-next-demand` says "without moving or copying data"; `realtime-regulation` says it "moves data from systems of record into a governed lakehouse". The hyperscaler spend figure is quoted three ways: "$800BN+ ... forecast for 2026", "roughly $700–800 billion of 2026 capital expenditure", "$400B+ ... in 2025, heading toward $700B". `compute-commodity-hedge` is out of date on 2 Dec 2026: it speaks of a CFTC review ending "9 November" as a future event. |
| `/resources/insights/[slug]` | Short article per topic: standfirst, three headed sections, a takeaway box. No product pitch in the body; QBricks is not named in any insight. | H1 is the insight title (`h-section` size). 6 titles listed below. | Breadcrumb "Resources / Insight" (`/resources`). "Request a demo" (`/contact`). "More resources" (`/resources`). | ODCS; data contracts; data products; lakehouse; medallion pattern; Bronze; contract-first ingestion; incremental streaming; lineage; catalog; entity resolution; entity-ready; field-mapped; watchlist; PD, LGD, EAD; IFRS 9 staging; RWA; CRR3; output floor; credit conversion factors; BCBS 239; DORA; GDPR; MIT NANDA. | Insights re-tell the white papers at shorter length: `lakehouse-data-swamp` repeats `stuck-at-bronze` ("terabytes of raw extracts", "Two years in"); `why-ai-use-cases-fail` repeats `ai-compute-numbers` ("compute spent twice: once ingesting it, and again correcting what it produced" appears in both); `aml-kyc-data-problems-first` repeats the Quantexa page ("higher match rates, fewer false positives", "Quality in, confidence out"). Every insight ends in the same paragraph shape: ODCS contracts, validated at ingestion, governed versioned data products, full lineage. The only next step offered is "Request a demo"; there is no link to the related white paper, partner page or solution page. |

### White papers (13, in page order; first is the featured card on `/resources`)

| Slug | Category | Title (H1) |
|---|---|---|
| `agents-break-the-bank` | Agent Economics / Consumption Pricing | Agents will break the bank on today's data platforms. |
| `agents-next-demand` | Agent Economics / Next Demand | After data management, the next demand is agents. |
| `realtime-regulation` | Regulation / Real-Time Data | Regulators feel the need, the need for speed. |
| `query-at-scale` | Compute Economics / Query at Scale | Why querying enterprise data at scale should not cost a fortune. |
| `compute-commodity-hedge` | Compute Economics / Compute Futures | Compute is becoming a commodity. Hedge it like one. |
| `memory-compute-hedge` | Compute Economics / Memory Pricing | QBricks: a hedge to the cost of rising memory, Spark and compute. |
| `ai-compute-numbers` | AI Economics / Enterprise Data | Why the numbers on the AI revolution don't add up. |
| `ai-environmental-cost` | ESG / Sustainable Data Platforms | The environmental cost of AI is an ESG problem. |
| `stuck-at-bronze` | Banking / Data Engineering | Are you stuck at the Bronze layer when implementing Databricks? |
| `cfo-compute-cost` | Finance / Data Platform Economics | The CFO is waking up to the cost of compute. |
| `fabric-compute` | Microsoft Fabric / Data Platforms | The challenges when implementing Microsoft Fabric, and the hidden cost of compute. |
| `new-paradigm` | Platform Architecture / Compute Economics | A new paradigm in data management. |
| `shift-right` | Data Product Strategy | Shift the system of record right. |

Nine of the 13 papers are about the cost of compute, memory or agents. Only one (`realtime-regulation`) says what QBricks is in a sentence. The PDF for `shift-right` is at `/whitepapers/Shift-Right.pdf` (capitalised), unlike the other twelve.

### Insights (6)

| Slug | Category | Title (H1) |
|---|---|---|
| `why-ai-use-cases-fail` | AI readiness | Why 95% of AI use cases fail, and what organisations can do about it |
| `lakehouse-data-swamp` | Lakehouse governance | The lakehouse data swamp: how migration quietly breaks governance |
| `data-contracts-explained` | Data contracts | Data Contracts explained: governance that actually scales |
| `aml-kyc-data-problems-first` | Financial crime | AML and KYC are data problems first |
| `poor-data-quality-credit-models` | Credit risk | Poor data quality is quietly breaking your credit models |
| `rwa-only-as-good-as-the-data` | Regulatory capital | RWA is only as defensible as the data beneath it |

`data-contracts-explained` is the only place on these routes that defines a data contract and a data product in plain words ("A data contract is a versioned, machine-readable specification of a dataset: its schema, semantics, quality thresholds, ownership and service levels." and "Contracts are the unit of governance; data products are the unit of consumption."). No other page links to it when it uses those terms.

## (a) Every distinct call to action wording, with counts

Counts are button or link instances in page bodies. "Rendered" multiplies templates by the number of pages they produce (6 partner pages, 13 papers, 6 insights).

| Wording | Destination | Instances in source | Rendered across these routes |
|---|---|---|---|
| "Request a demo" | `/contact` | 7 (resources 1, calculator 1, video page 1, partner template 2, paper template 1, insight template 1) plus 2 in the navbar (desktop and mobile) | 34 in page bodies (1 + 1 + 1 + 12 + 13 + 6), plus the navbar on all 28 pages |
| "Download the white paper" | PDF file, direct download | 2 (paper template, hero and foot) | 26 |
| "Read & download" | white paper page | 2 (featured card and card grid) | 13, all on `/resources` |
| "More resources" | `/resources` | 3 (partner, paper, insight templates) | 25 (6 + 13 + 6) |
| "Explore the platform" | `/product` | 1 (partner template hero) | 6 |
| "Read the overview" | partner page | 1 | 6, all on `/resources` |
| "Read the insight" | insight page | 1 | 6, all on `/resources` |
| "Open the calculator" | `/resources/cost-calculator` | 1 | 1 |
| "Cost calculator" (pill) | `/resources/cost-calculator` | 1 (plus 1 in footer) | 1 |
| "Back to Resources" | `/resources` | 1 (video page) | 1 |
| "Resources / Capability overview", "Resources / White paper", "Resources / Insight" (breadcrumb back links) | `/resources` | 3 | 25 |
| Section pills "White papers", "Watch", "Insights", "Capability overviews", "FAQ" | in-page anchors | 5 | 5 |
| Play button, no text label | `/resources/10-reasons-why`, then the Mux player | 2 | 2 |

Observations: "Request a demo" is the only conversion action anywhere on these routes, and it is the sole next step on the insight, video and calculator pages. White papers download with no form, so there is no softer conversion step (no email capture, no "talk to an expert", no "see it on your data"). "Explore the platform" is the only link from resources into the product pages, and only from partner pages. The contact page H1 is "Evaluate QBricks on your workload.", which does not match the "Request a demo" label that leads to it.

## (b) Every distinct one-line description of "what QBricks is", verbatim

| # | Text | Where |
|---|---|---|
| 1 | "QBricks turns systems of record into governed, AI-ready data products in hours. Works with Databricks, Microsoft Fabric, Snowflake or your own database." | Site meta description (`layout.tsx`) |
| 2 | "AI-enabled metadata management platform delivering governed, contract-enforced data products." | Organization structured data (`layout.tsx`) |
| 3 | "AI-enabled data management for your organisation. Built for governed, secure, auditable enterprise data." | Footer, every page |
| 4 | "QBricks, No more hand-built data pipelines." | OG title and OG image alt, every page |
| 5 | "Governed, AI-ready data products, in hours, not years." | OG description |
| 6 | "An AI-enabled metadata management platform that builds and deploys data quality and ETL workflows through Data Contracts and Data Products." | `/resources` FAQ, "What exactly is QBricks?" (also in FAQ structured data) |
| 7 | "QBricks is cloud-agnostic, delivering in open, portable formats." | `/resources` FAQ |
| 8 | "See how QBricks turns governed data into an AI-ready foundation, no hand-built pipelines, no runaway compute, delivered in open, portable formats." | `/resources/10-reasons-why` (and meta description) |
| 9 | "QBricks turns fragmented systems of record into governed, AI-ready data products, contract-enforced and audit-ready, then delivers them straight into your Databricks lakehouse." | `/resources/qbricks-databricks` hero; same sentence with a different ending on Fabric ("straight into OneLake"), Snowflake ("straight into your Snowflake account"), Cloudera ("straight into your Cloudera platform"), Alteryx ("into the stores your Alteryx workflows already read") |
| 10 | "QBricks turns fragmented systems of record into governed, entity-ready data products, contract-enforced and audit-ready, then delivers them straight into your Quantexa platform, field-mapped to its data model." | `/resources/qbricks-quantexa` hero |
| 11 | "QBricks doesn't replace any part of your platform. It sits upstream of it" | All six partner pages |
| 12 | "Where Databricks hosts, analyses and serves, QBricks prepares and governs what it works from" | `/resources/qbricks-databricks` (variants on Fabric, Snowflake) |
| 13 | "QBricks: the layer between your data and risk detection in Quantexa." | `/resources/qbricks-quantexa` diagram heading |
| 14 | "QBricks sits between the two, streaming governed, contract-enforced data forward." | `/resources/qbricks-quantexa` diagram intro |
| 15 | "Four cost lines, one engine" | `/resources/cost-calculator` |
| 16 | "It is a streaming data management platform that moves data from systems of record into a governed lakehouse incrementally, change by change, and compares every record against a pre-agreed governance framework before it lands." | White paper `realtime-regulation` |
| 17 | "EOS, the SQL engine that powers QBricks" and "EOS, QBricks' embedded columnar engine" | White papers `memory-compute-hedge`, `agents-break-the-bank`, `agents-next-demand` |
| 18 | "QBricks is the efficient fleet for the lakehouse." | White paper `compute-commodity-hedge` |
| 19 | "In QBricks the unit of work is the data product: a governed dataset defined by an ODCS data contract." | White paper `agents-next-demand` |
| 20 | "Its query and ingestion engine runs as a container inside your environment ... for a fixed, containerised fee." | White paper `query-at-scale` |
| 21 | "QBricks runs natively on Databricks, Microsoft Fabric and Snowflake, with local compute options for heavy ingestion work." | White papers `cfo-compute-cost`, `ai-compute-numbers`, `new-paradigm` |
| 22 | "QBricks starts from the opposite premise: the work itself is wrong. Move only what changed, validate it before it lands" | White paper `new-paradigm` |
| 23 | "QBricks streams incremental change from the system of record." | White papers `cfo-compute-cost`, `ai-environmental-cost` |

For comparison, the homepage hero (outside this brief): "QBricks combines a high-performance SQL engine with the tools to manage, govern and provide AI ready data."

A visitor moving through these routes is told QBricks is, in turn: a metadata management platform, a data management tool, a pipeline replacement, an upstream preparation layer, a streaming platform, a SQL engine, a container with a fixed fee, something that runs natively on the big platforms, and a hedge against memory prices. No two page types use the same category noun.

## (c) The five worst overlaps or contradictions

1. **What category of thing QBricks is.** "AI-enabled metadata management platform" (FAQ and structured data), "AI-enabled data management" (footer), "a streaming data management platform" (`realtime-regulation`), "a high-performance SQL engine with the tools to manage, govern and provide AI ready data" (homepage), "No more hand-built data pipelines" (OG). The one question a new visitor has is answered five different ways, and the hub H1 ("Make data your competitive edge.") answers it not at all.

2. **Where the work runs and whether data moves.** Partner pages: "run on a local compute engine, enterprise scale on a single node, with no cluster to stand up and no cloud dependency". Three white papers: "QBricks runs natively on Databricks, Microsoft Fabric and Snowflake". FAQ and calculator: "via SQL push-down" and "applied in place ... No movement". Calculator cost line 03: "Local compute, desktop or in a containerised app ... Upload data products to Databricks". `agents-next-demand`: "without moving or copying data". `realtime-regulation`: "moves data from systems of record into a governed lakehouse". Hedge papers: "roughly 70 percent of workloads to EOS", "Large joins, streaming and ML stay on Spark", which also sits badly beside "all the integration, cleaning and transformation run on local compute" and "Materialise streaming views" on the partner pages. The engine itself has five names: "local compute engine", "local Rust engine", "local DataFusion engine", "lightweight Rust engine", "EOS".

3. **How fast.** On each partner page: "in hours" (hero), "in hours, not months of pipeline building" (outcome) and "From record to lakehouse in minutes." (closing H2). Elsewhere: "Hours, not weeks." (FAQ), "in hours, not years" (OG description), "in hours, not quarters" (`stuck-at-bronze`). Four different "not X" comparisons and an hours versus minutes conflict within a single page.

4. **Six partner pages that are one page.** The Databricks, Fabric, Snowflake, Cloudera and Alteryx pages share the hero sentence, all three pillars, all four steps, the compute note, the "QBricks handles" list, the outcome line and the fits intro word for word, with partner nouns swapped. Where the swap was done by hand it has slipped: Quantexa and Cloudera both carry "Where your data-movement tooling moves and lands data, QBricks transforms and governs it" (no partner named, and contradicting "Connect to source systems"); Cloudera step 4 lists "Cloudera, Azure, Databricks"; the Cloudera diagram brings in "the Oracle Lakehouse"; the Quantexa diagram places "Microsoft Fabric" in the middle; the Alteryx compute note ends "Your analysts' time stays free". The same pages praise each platform ("it does that exceptionally well") while sibling white papers on the same hub attack them ("Are you stuck at the Bronze layer when implementing Databricks?", "The challenges when implementing Microsoft Fabric, and the hidden cost of compute.").

5. **What it costs and what happens to people.** `query-at-scale`: "a fixed, containerised fee" and "€0 marginal cost of a query". `memory-compute-hedge` and `compute-commodity-hedge`: "The commercial model is gain-share: QBricks is paid from audited savings". Calculator: "Savings shown are gross. Gains are subject to a gain share model." The calculator H1 promises to "Re-allocate your data remediation team to more rewarding activities" while its own first cost line says "Headcount falls from [N] to [n] FTE" and "remediation payroll removed", with defaults of 30 FTE falling to 1.

Also worth fixing, though smaller: the line "The problem is not the AI solution you are trying to implement. It is the quality of your data." closes two white papers and one insight and appears as a point in a fourth; insights and white papers cover the same ground in pairs (`lakehouse-data-swamp` with `stuck-at-bronze`, `why-ai-use-cases-fail` with `ai-compute-numbers`); the 10 reasons page never states the ten reasons in text; and the 10 reasons copy says QBricks "turns governed data into an AI-ready foundation" where everything else says it makes ungoverned data governed.

## (d) Copy hygiene

**Em or en dashes in visible copy.** No em dashes in visible copy on these routes. Five en dashes, all used as number ranges and all in `whitepapers/data.ts`, plus one typographic minus sign:

- `compute-commodity-hedge`, solution text: "the routed estate runs 47–59 percent below the unhedged cost every year"
- `memory-compute-hedge`, stat value: "+93–98%"
- `memory-compute-hedge`, point "Supply is slow": "New capacity lands in 2027–28"
- `memory-compute-hedge`, point "Demand is contracted": "roughly $700–800 billion of 2026 capital expenditure"
- `memory-compute-hedge`, point "The chain is fragile": "does not close the gap before 2028–29"
- `memory-compute-hedge`, stat value "−80%" uses a typographic minus sign (U+2212), not a hyphen. Not a dash, but flagged in case the rule is applied strictly.

Not visible copy: one em dash in a code comment in `ClouderaFlowDiagram.tsx`, and an en dash inside a regular expression in `seo.ts`. `clip()` appends an ellipsis character to trimmed meta descriptions, and `/resources` appends one to the featured standfirst.

The site uses commas where dashes were evidently removed, which leaves some run-on sentences, for example "Regulators are unimpressed too, BCBS 239, DORA and GDPR ask for lineage" and "A lakehouse is only as good as the data that reaches it, govern the door, not the lake." and the OG title "QBricks, No more hand-built data pipelines." (capital N after a comma).

**"A.I."** None found. "AI" is used throughout. Inconsistent hyphenation only: "AI-ready" on these routes, "AI ready" in the homepage hero.

**Plain-text, un-wordmarked QBricks in visible copy.** Almost everything passes through `brand()` or `<QBricksText />`. Exceptions and edge cases:

- Insight category chip (`Insight · {insight.category}`) and the white paper pull quote (`“{paper.quote}”`) are not passed through `brand()`. No current category or quote contains "QBricks", so nothing shows unbranded today, but a future one would.
- Possessive "QBricks'" in white paper solution text ("EOS, QBricks' embedded columnar engine") renders as the word mark followed by an apostrophe, which may look odd.
- Text that cannot carry the word mark and so is plain: page titles and meta descriptions, OG alt text, structured data, `aria-label="QBricks home"`, poster alt "10 reasons why QBricks video cover", the Mux video title "QBricks Ten Reasons Why". These are expected.
- `memory-compute-hedge` is the only white paper title that starts with the brand name ("QBricks: a hedge to the cost of rising memory, Spark and compute."); it renders with the word mark in the H1 and on the hub card.

**Named competitor or third-party comparisons.** No head-to-head feature comparison table, but several pieces name platforms critically, and those same platforms are presented as partners on the six overview pages:

- White paper title: "Are you stuck at the Bronze layer when implementing Databricks?" (softened in the standfirst: "The problem is not Databricks.")
- White paper title: "The challenges when implementing Microsoft Fabric, and the hidden cost of compute." with points on Capacity Units, "F-SKUs scale in powers of two. When an F64 runs hot, the next step is an F128 at twice the cost".
- `memory-compute-hedge`: "1 DPU = 4 vCPU + 16 GB memory. Databricks DBUs and Dataproc profiles are built the same way"; title names "Spark"; stat "−80% QBricks compute index at the same point: 140 vs 700 for memory-indexed Spark".
- `agents-next-demand`: "Spark was built for few, large, scheduled jobs."
- `agents-break-the-bank`: "This paper compares how the leading platforms price the agent era" and unnamed but identifiable pricing details ("A warehouse that bills at least 60 seconds on every resume", "a published $2.5M agent contract").
- `query-at-scale`: "Modern data management solutions encourage you to put your data in their platform and then charge you compute to query it" (unnamed).
- Partner pages name Databricks, Microsoft Fabric, Snowflake, Quantexa, Cloudera, Alteryx as complements, each with "it does that exceptionally well". The Cloudera diagram also names Oracle, NiFi and Kafka; the Quantexa diagram names Microsoft Fabric.
- Third-party sources named in statistics: J.P. Morgan, EY, Gartner, MIT NANDA, CME, CFTC, NYMEX. No source links are given on the web pages.

No mention of DAVE on these routes.

**Other items noticed.**

- `compute-commodity-hedge` is stale as of today: "CME planned to list the first US-regulated compute futures on NYMEX on 5 October 2026; the CFTC has extended its review to 9 November." and the stat "9 Nov 2026 end of the CFTC's extended review".
- Measured claims carry dates but no method: "€0.48 QBricks compute per TB ingested, measured 29 September 2026", "$31 a day for the single VM that runs QBricks EOS through the TPC-H suite".
- American spelling in one standfirst: "The sharpest skepticism about AI economics" (`ai-compute-numbers`). Elsewhere British ("organisation", "modernisation").
- Mixed units for billions: "$800BN+", "$650B", "$400B+", "$13 to 15M".
- Capitalisation drift: "Data Contracts" and "Data Products" (FAQ, insight title) against "data contracts" and "data products" everywhere else; "Systems of Record" (partner "handles" list) against "systems of record".
- Calculator: summary heading "Savings Summary" is title case where the rest of the site is sentence case; euro format differs between the counter ("€ 7.3 m / year" at default settings) and slider labels ("€220,000").
