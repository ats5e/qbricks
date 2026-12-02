# QBricks product truth sheet

Merged on 2 Dec 2026 from three discovery extractions: `discovery/facts-collateral.md`, `discovery/facts-papers.md` and `discovery/facts-site.md`. Nothing here is inferred or taken from outside knowledge. Where a point is my own reading of the evidence, it says so.

## How to read the citations

All source paths are relative to the main checkout, `/Users/jackhenrydonaldson/Documents/Alliance TS/QBricks/qbricks-next`. "L" is a line number.

| Short name | File | Status |
|---|---|---|
| OP | `collateral/qbricks-one-pager.html` | Dated 3 Nov 2026. Most recent statement of the message. Untracked in git (not on the live site). Re-read in full for this sheet. |
| SITE | any path starting `src/app` or `src/components` | The current live site code (last commit 26 Oct 2026). |
| WP | `src/app/resources/whitepapers/data.ts` | 13 white papers. Two are unpublished, see below. |
| IN | `src/app/resources/insights/data.ts` | 6 insight articles. They never name QBricks in the body, so they describe an approach, not a product claim. |
| WEBSPEC | `Context/qbricks-website-content.md` | 26 Jun 2026. Older site specification. |
| TRANSCRIPT | `Context/QBricks Video Audio Transcript.docx` | 26 Jun 2026. Spoken walkthrough, cut off at both ends. P = paragraph. |
| AI-INFRA | `Context/QBricks_AI_Infrastructure.pdf` | 26 Jun 2026. NotebookLM draft deck with placeholders. |
| OLD-OP | `Context/QBricks - One Pager.pptx` | 26 Jun 2026. Older one-pager, one slide. |
| GTM | `Context/QBricks_UAE_GTM_Strategy.pptx` | Marked "STRICTLY CONFIDENTIAL · Q3 2026". Internal only. |
| TRIAGE / PROMPT | `Context/website-review-oct-2026/TRIAGE.md`, `PROMPT.md` | Internal notes from the October 2026 site review. |

Tags used below:

- **[UNPUBLISHED]** : appears only in the two papers `agents-break-the-bank` (WP L21 to L47) and `agents-next-demand` (WP L48 to L74), which exist only as an uncommitted change with untracked PDFs.
- **[INTERNAL]** : from GTM or team notes. Not cleared for the site.
- **[OLD]** : only in the June 2026 sources, not repeated on the live site or in OP.
- **[ILLUSTRATIVE]** : a diagram, mock screen or calculator default, not a claim.

Verified directly in the main checkout for this sheet: OP in full (L1 to L115), the EOS basis footnote (`src/components/interactive/EosEngine.tsx` L98), the site description and title (`src/app/layout.tsx` L17, L22, L56), the MIT wording (IN L16), and the two "stay on Spark" lines (WP L149, L176). TRANSCRIPT, GTM, OLD-OP and AI-INFRA citations are carried over from `facts-collateral.md` and were not re-opened.

Source quotes that contained an em or en dash are shown with a comma, "to" or a plain hyphen. The minus sign in figures such as -85% is written as a plain hyphen.

---

## 1. In plain words

1. QBricks connects to the systems a business already records its data in, such as core banking, payments, CRM or an ERP. (`src/app/layout.tsx` L17; `src/components/diagrams/EcosystemDiagram.tsx` L38 to L42; WP L252, L371)
2. The rules for good data are agreed first and written down as a "data contract" in an open standard called ODCS. (WP L258; TRANSCRIPT P7, P15)
3. QBricks then brings the data in, and after the first load it moves only what has changed, not the whole table again each night. (WP L203, L223, L280; `src/components/diagrams/DualFlowDiagram.tsx` L24)
4. Every record is checked against its contract before it lands, and anything that fails is stopped and shown to a person. (WP L95, L203, L340; `src/components/interactive/EosEngine.tsx` L91)
5. QBricks builds the data pipelines automatically from those contracts, so nobody has to build them by hand. (`src/components/interactive/Hero.tsx` L93 to L96; OP L79; TRIAGE QB-005)
6. What comes out is a "data product": a clean, approved data set that carries its contract, quality score and history with it. (OP L102; WP L371; `src/components/interactive/IngestFlow.tsx` L357 to L360)
7. Data products are delivered to the platform the business already uses, or straight to data scientists through a few lines of Python. (`src/components/interactive/IngestFlow.tsx` L527 to L553; `src/components/interactive/EosEngine.tsx` L92; TRANSCRIPT P16)
8. QBricks works with Databricks, Microsoft Fabric, Snowflake or the customer's own database, and does not replace any of them. (OP L103; `src/app/layout.tsx` L17; `src/app/resources/qbricks-databricks/page.tsx` L75)
9. The work runs on QBricks' own engine, called EOS, which uses one right-sized machine for pipelines in place of a Spark cluster. (`src/components/interactive/EosEngine.tsx` L90, L113, L117; WP L176)
10. The saving is compute: QBricks estimates up to 85% less compute for each job moved to EOS, and it labels that an estimate, not a measurement. (OP L93, L112; `src/components/interactive/EosEngine.tsx` L98)
11. In a test run on 29 Sept 2026, EOS took in 1 TB of raw CSV data every 50.6 seconds at €0.48 of compute per TB, across a 12.08 TB run of 86.6 billion records. (`src/components/interactive/EosEngine.tsx` L20, L30, L98; OP L90, L112)
12. It built complex data sets across 866 million records in 14.5 seconds on a single machine, using a 22-query suite derived from the TPC-H benchmark. (`src/components/interactive/EosEngine.tsx` L21, L41, L98; OP L91)
13. It ran 99 queries derived from the TPC-DS benchmark at 1 TB in 266.7 seconds, which QBricks puts at 1.81 times Spark's speed, although the Spark time is an estimate, not a measured run. (`src/components/interactive/EosEngine.tsx` L22, L54, L98; OP L92, L112)
14. These results are QBricks' own tests: they are not audited and are not comparable to published TPC results. (`src/components/interactive/EosEngine.tsx` L138; OP L112)
15. The sources name no customer, no case study and no price, so what is proven today is engine speed and compute cost in QBricks' own runs, not results at a client. (`facts-collateral.md` L131, L191; `facts-papers.md` L133, L151, L175)

---

## 2. Full fact sheet

### What goes in

- Data from "systems of record". (`src/app/layout.tsx` L17; `src/app/page.tsx` L15; OP L79; WP L95)
- Example systems shown in site diagrams **[ILLUSTRATIVE]**: Core Banking (Temenos, Flexcube), Payments (SWIFT, SEPA, Instant), Cards (Issuing, Processing), Treasury and Trading (Murex, Calypso), CRM and Onboarding (Salesforce, Dynamics). (`src/components/diagrams/EcosystemDiagram.tsx` L38 to L42; `src/components/diagrams/DataJourneyDiagram.tsx` L42 to L46; `src/components/interactive/IngestFlow.tsx` L16 to L20)
- A second example set **[ILLUSTRATIVE]**: ERP (SAP, Oracle), CRM (Salesforce, Dynamics), Operational DB (Postgres, SQL Server), Event Streams (Kafka, CDC). (`src/components/diagrams/DualFlowDiagram.tsx` L17 to L20)
- Papers name core banking, payments and risk systems, and the ERP. A bank has "hundreds of systems of record"; the stat is "100s". (WP L244, L250, L252, L371)
- Capability pages say QBricks connects to "core banking, payments, trading, risk and reference data" (the Quantexa page adds KYC). (`src/app/resources/qbricks-databricks/page.tsx` L54; `src/app/resources/qbricks-quantexa/page.tsx` L55)
- The only input format stated as fact is CSV: "Source systems hand over CSV." and "Raw, uncompressed CSV". (`src/components/interactive/IngestFlow.tsx` L357; `src/components/interactive/EosEngine.tsx` L30)
- "structured and unstructured data": claimed in the video and in a mock screen only. (TRANSCRIPT P5; `src/components/interactive/CommandCentre.tsx` L12)
- Data platforms can also be the source: Databricks, Microsoft Fabric or OneLake, Snowflake, or "another internal database that you wish to pull data from". (TRANSCRIPT P5) **[OLD]**
- Two routes in. Option 01, direct streaming: "system of record → QBricks, nothing in between". Option 02: data lands in a "Governed database" first, then QBricks processes and governs it. "either way, every record is processed and governed the same way." (`src/components/diagrams/DualFlowDiagram.tsx` L49 to L55, L80 to L81, L90 to L102)
- What moves after the first load is change, not full tables: "Automated, streaming ingestion moves only incremental change" (WP L203); "Incremental change, streamed continuously" (`src/components/diagrams/DualFlowDiagram.tsx` L24); "Real-time, change-focused updates underpinned by an Open Data Contract standard." (`src/components/interactive/FeaturesBento.tsx` L13)
- Streams of change named as a regulatory need, not as a connector list: sanctions deltas, customer updates and transactions. (WP L89)
- Rules go in too: machine-readable data contracts under the Open Data Contract Standard (ODCS), agreed before data lands. A contract holds schema, semantics, quality thresholds and ownership. (WP L258, L371). The insights add service levels (IN L80).
- ODCS "is a YAML based open standard that is now governed by Bitol, a Linux Foundation AI and Data project". (TRANSCRIPT P15)
- If the organisation uses Quantexa, QBricks can ingest the Quantexa trust score. (OLD-OP slide 1; AI-INFRA page 10; WEBSPEC L114) **[OLD]**
- QBricks reads from Databricks, Microsoft Fabric, Snowflake and on-premises platforms and "pushes SQL down where that is cheaper, without moving or copying data". (WP L68) **[UNPUBLISHED]**
- Migration example source, an Oracle database with five tables (for example Transactions, CORE.TXN_HISTORY, 866M rows). **[ILLUSTRATIVE]** (`src/components/interactive/flowGraphics.tsx` L169 to L173, L216)
- No list of supported connectors, file formats, databases or protocols exists in any source. (`facts-papers.md` L30)

### What happens

The live site gives three step lists. They agree in substance.

- Product page, five steps: 1 Define ("Express data quality and ETL logic as owned, versioned Data Contracts."), 2 Compose ("Assemble contracts into discoverable Data Products the business can trust."), 3 Deploy ("Use a single file to deploy infrastructure and workloads in hours."), 4 Automate ("Agents handle metadata work while humans stay in control."), 5 Audit ("Track every decision, exception and lineage event end to end."). (`src/app/product/page.tsx` L17 to L23, L69 to L73; same five in WEBSPEC L158 to L162)
- Capability pages, four steps: Connect & fuse, Clean & validate, Enforce ODCS, Publish & deliver. "Four steps, one continuous flow, running on local compute, with a data contract enforced at every handoff." (`src/app/resources/qbricks-databricks/page.tsx` L51 to L68; `src/components/resources/CapabilityOverview.tsx` L216)
- EOS page, three stages (Ingest, Build data product, Publish), in one sentence: "Source systems hand over CSV. QBricks ingests it at 50.6 s per TB, builds the SQL pipeline in 14.5 s, generates the ODCS data contract, and publishes a governed data product with an ODPS (Open Data Product Standard) specification, to the lakehouse or to the data science team." (`src/components/interactive/IngestFlow.tsx` L40, L357 to L360)

Step by step, deduplicated:

1. Contracts first. Rules are agreed as ODCS data contracts covering schema, quality thresholds, ownership and lineage. (WP L258). In the product a contract is created "quickly using the SQL prompt" in Q Studio. (TRANSCRIPT P6, P7)
2. Ingest. QBricks ingests from the system of record and streams incremental change, change by change, in place of nightly full reloads. (WP L95, L223, L280; `src/components/interactive/flowGraphics.tsx` L177 "incremental CDC")
3. Check on entry. "Every record is validated against an ODCS data contract before it lands" (WP L203); "Every record is checked against an Open Data Contract Standard contract. Fully auditable, with a human in the loop." (`src/components/interactive/EosEngine.tsx` L91)
4. Stop bad data. Records that fail their contract are stopped at ingestion, with a human in the loop (WP L340); "Bad data is rejected before it consumes downstream compute" (WP L224).
5. Keep the evidence. Before-and-after files keep "every accepted and rejected record with the rule that decided it" (WP L95; `src/components/interactive/FeaturesBento.tsx` L43). "QBricks records every transformation and every quality rule adjustment." (TRANSCRIPT P17)
6. Build pipelines automatically. "QBricks builds them for you from data contracts and runs them on EOS, at a fraction of the compute." (`src/components/interactive/Hero.tsx` L96). "SQL prompts replace hand-built pipelines. Single node." (`src/components/interactive/EosEngine.tsx` L221)
7. Keep it current. "Changes managed with materialised views once ingested" (`src/components/interactive/IngestFlow.tsx` L462 to L463); pipeline builds use "managed tables to deliver incremental changes" (`src/components/interactive/EosEngine.tsx` L94).
8. Register and publish. Data is registered in the governance catalog, named as Unity Catalog on Databricks "or the equivalent on Fabric and Snowflake", with full lineage (WP L95, L203, L225, L258). "Materialise streaming views as versioned data products and register them in Unity Catalog, or deliver to your own database." (`src/app/resources/qbricks-databricks/page.tsx` L65 to L66)
9. Agents help with metadata. Agents improve metadata and quality rules "while isolated from the data lake, and a person approves every change" (WP L95; `src/components/interactive/FeaturesBento.tsx` L31). "Governed Agentic Mesh. Learns, recommends and executes with human approval and full lineage." (`src/components/interactive/Agentic.tsx` L48 to L52)
10. Route the workload. "QBricks routes each workload to the EOS engine on one right-sized node, then returns governed data products to the landing zone for downstream consumption and to data scientists through the Python SDK." (`src/app/product/page.tsx` L100). Roughly 70 percent of workloads go to EOS in a typical estate, "up to 90 percent in the upside case"; "large joins, streaming and ML stay on Spark". (WP L149, L176)

Other mechanism facts:

- Governance at the point of ingestion: "enforces governance at the point of ingestion, so the data landing in your lakehouse or database is already trusted, governed and AI ready." (`src/components/interactive/FeaturesBento.tsx` L87)
- One process: "One automated, governed ingestion process replaces thousands of notebooks and duplicate pipelines" (WP L225); data is "ingested once and reused by everyone" (WP L282).
- A new regulatory obligation "becomes a change to a contract, not a new engineering project". (WP L95)
- Single-file deployment: "Single-file deployment turns complex infrastructure and workloads into a controlled, repeatable process." (`src/components/interactive/Metrics.tsx` L9; also `src/app/resources/page.tsx` L58; OLD-OP slide 1; AI-INFRA page 8)
- SQL push-down: "QBricks interfaces with Databricks, Microsoft Fabric, Snowflake or your own database via SQL push-down". (`src/components/interactive/Integrations.tsx` L59)
- Migration in words: "Profile and ingest incrementally, generate the Open Data Contract Standard contract, validate with a human in the loop and publish in open formats." (`src/app/product/page.tsx` L114)
- Record-level validation can run on local compute the client already owns, at fixed cost, "applying each platform's security standards". (WP L338)
- Product modules named in the walkthrough video only: registry homepage, Connections, Q Studio (creates "data contracts, data streams and materialized views"), Observatory (schema drift, quality audit, stale data), Capstone ("our catalog of catalogs feature"), Knowledge Hub (vocabulary, taxonomies, graphs, ontologies), Discovery module ("agentic mesh, home to more than 60 agents", "led by our lead agent Stanley"). (TRANSCRIPT P4 to P13). The site confirms "Capstone", "Catalogue of Catalogues", "60+ governed agents" and Stanley, but only in a mock screen and one page. (`src/components/interactive/CommandCentre.tsx` L8 to L12, L84; `src/app/product/agents/page.tsx` L22 to L46)
- Agents run next to data products on EOS, and incremental materialised views "keep the results agents ask for most already up to date". (WP L41, L68) **[UNPUBLISHED]**

### What comes out

- Governed, AI-ready data products: "QBricks turns systems of record into governed, AI-ready data products in hours." (`src/app/layout.tsx` L17). "The main output of QBricks is the data products." (TRANSCRIPT P16)
- "governed, streaming data products in hours, on far less compute". (OP L63)
- "Every data product carries its contract, quality score and lineage, so models and agents work on approved data." (OP L102)
- A data product is "a versioned, contract-bound publication: schema, semantics, quality thresholds and ownership agreed up front in an Open Data Contract Standard (ODCS) contract". (WP L371)
- Each data product carries an ODCS data contract and an ODPS (Open Data Product Standard) specification. (`src/components/interactive/IngestFlow.tsx` L357 to L360, L508 to L511)
- Open formats: "delivering governed, portable data products in open formats." (`src/components/interactive/Integrations.tsx` L59; OP L103)
- To the lakehouse: "Iceberg or Delta table, contract published", with pills Databricks, Fabric, Snowflake, Oracle. (`src/components/interactive/IngestFlow.tsx` L527 to L538; WP L176)
- To data scientists: the QBricks Python SDK. "Data science teams connect with a few lines of Python and pull governed data products in seconds, with no hand-built pipeline and no wait on engineering." (`src/components/interactive/EosEngine.tsx` L92; example code at `src/components/interactive/IngestFlow.tsx` L546 to L553)
- Per platform: Databricks gets "open Delta and Iceberg tables" registered in Unity Catalog; Fabric gets "open Delta Parquet straight into OneLake", "read instantly by Power BI in Direct Lake mode"; Snowflake gets "Iceberg tables, or ... native tables via SQL push-down"; Cloudera gets "open Apache Iceberg tables ... registered through Apache Polaris"; Quantexa gets products "field-mapped to the Quantexa data model"; Alteryx gets "warehouse tables, databases or files". (`src/app/resources/qbricks-databricks/page.tsx` L100; `qbricks-fabric/page.tsx` L66, L100; `qbricks-snowflake/page.tsx` L66; `qbricks-cloudera/page.tsx` L101; `qbricks-quantexa/page.tsx` L67; `qbricks-alteryx/page.tsx` L100)
- Oracle: "Deliver governed data products to your own on-premise Oracle database, with no cloud requirement." (`src/components/interactive/Integrations.tsx` L12)
- Data products "can be posted directly into a lake house or database for use in development, testing and modeling"; they can be "manually uploaded" or "streamed directly". (TRANSCRIPT P16)
- Audit evidence: before-and-after files, lineage and versioned contracts (WP L371); "Every transformation, agent action and exception can be tracked and viewed by Risk, Compliance and Internal Audit." (`src/components/interactive/Metrics.tsx` L8)
- Lineage and knowledge graph: "See hierarchy, linkages and complex relationships, with ontologies and full data lineage. Drill into any data product to see the joins and tables behind it." (`src/components/interactive/FeaturesBento.tsx` L37)
- Compute consumption "attributable per source and per contract", giving ESG teams "a defensible number for the data platform's footprint". (WP L226)
- Machine learning: models built into EOS (classification, regression, graph neural networks) with "prediction sets that tell you how confident each answer is"; models built from a SQL query; governed data pulled into the customer's own models through the Python SDK. Copy marked verbatim from David, 25 Oct 2026. (`src/app/product/machine-learning/page.tsx` L11, L22 to L46)
- Agents: the "QBricks Agentic Crew, led by Stanley"; customer-built agents; and the "QBricks API" for agents on other platforms. Copy marked verbatim from David, 25 Oct 2026. (`src/app/product/agents/page.tsx` L11, L22 to L46)
- Sample financial-services data products, three per use case (for example Critical data element register, Monitored transaction set, Customer golden record, Instrument golden copy). (`src/app/solutions/data-products/data.ts` L29 to L33, L49 to L53, L65 to L69, L81 to L85, L97 to L101)

### What it replaces or sits beside

Sits beside:

- Standard line: "Works with Databricks, Microsoft Fabric, Snowflake or your own database." (`src/app/layout.tsx` L17; OP L103, which adds "in open, portable formats" under the heading "Nothing to rip out")
- "QBricks doesn't replace any part of your platform. It sits upstream of it, a clean division of labour across the data lifecycle". (`src/app/resources/qbricks-databricks/page.tsx` L75)
- QBricks handles ("Upstream, production"): "Connecting to Systems of Record and creating governed data contracts to the ODCS format", "Cleaning, validation and ODCS enforcement", "Data products, lineage and agentic metadata", "Local, low-cost compute". (`src/app/resources/qbricks-databricks/page.tsx` L76 to L81; `src/components/resources/CapabilityOverview.tsx` L270, L281)
- Databricks handles ("Downstream, consumption"): lakehouse hosting and cataloging, BI and SQL warehousing (DBSQL), large-scale engineering and streaming, ML and generative AI (Mosaic AI). (`src/app/resources/qbricks-databricks/page.tsx` L83 to L88)
- "Your lakehouse stays the governed landing zone." (`src/app/product/page.tsx` L100; WP L149)
- "QBricks sits upstream of Databricks, Microsoft Fabric, Snowflake, Quantexa, Cloudera and Alteryx, delivering contract-enforced data products, in open formats, straight into the platform you already run." (`src/components/interactive/PlatformSpotlights.tsx` L135)
- Logo strip: Databricks, Microsoft Fabric, Snowflake, Cloudera, Oracle, Alteryx. (`src/components/interactive/Integrations.tsx` L8 to L13). Capability overview pages exist for Databricks, Microsoft Fabric, Snowflake, Quantexa, Cloudera, Alteryx. (`src/app/resources/page.tsx` L17 to L53)
- "QBricks runs natively on Databricks, Microsoft Fabric and Snowflake with local compute options". (WP L203, L283, L344)
- "QBricks is cloud-agnostic, delivering in open, portable formats." (`src/app/resources/page.tsx` L59)
- The engine container "inherits the host platform's identity, encryption and access controls, and data never leaves your tenancy". (WP L122)
- The customer's own engines and models stay: "Your reporting platform and risk engines stay as they are." (`src/app/solutions/data-products/data.ts` L27); "QBricks does not ask you to replace them" (`src/app/product/machine-learning/page.tsx` L46).
- "QBricks is the governed layer between your systems of record and the agents that speak for you." The page names Wonderful as an example third-party agent platform. (`src/app/product/agents/page.tsx` L46)
- Quantexa is called "our partner". (`src/app/solutions/data-products/data.ts` L79, L82)
- Downstream tools shown in the ecosystem diagram **[ILLUSTRATIVE]**: Power BI, Tableau, Qlik, Looker; Mosaic AI, MLflow, Azure ML; Hightouch, Census, Kafka; Quantexa; Collibra, Alation, Purview, Monte Carlo. (`src/components/diagrams/EcosystemDiagram.tsx` L46 to L50, L114)

Replaces:

- Hand-built pipelines: "No more hand-built data pipelines." (`src/components/interactive/Hero.tsx` L93); "built from metadata, not hand‑built pipelines" (OP L79). The agreed rule is that QBricks "does not remove pipelines. It builds them automatically from data contracts and runs them on EOS". (PROMPT L25 to L29; TRIAGE QB-005, QB-010)
- The nightly full reload. (WP L223, L280)
- Spark clusters for most pipeline work: "keep the lakehouse, keep the governance, drop the cluster for most of the work" (WP L151, L178); "no clusters to pay for" (OP L84); "1 VM ... replaces the cluster (for pipelines)" (`src/components/interactive/EosEngine.tsx` L67).
- Homepage "What changes with QBricks": "Thousands of ungoverned notebooks" → "Data governance enforced (ODCS). No notebooks"; "Teams of data engineers" → "Small engineering team (at set-up)"; "Lengthy pipeline build and deployment time-lines" → "Streaming data, automated pipeline builds, materialised views"; "AI required data locked at the Bronze layer" → "AI ready data available in hours not years"; "On-going compute costs" → "Low compute costs. No cloud requirement". (`src/components/interactive/BeforeAfter.tsx` L9 to L13)
- Today's two approaches: "The manual layer: Excel and large teams of data professionals and analysts" or "the engineering layer: Hand-built pipelines on Databricks, Microsoft Fabric or Snowflake." Both "take months or years". (`src/components/diagrams/DataJourneyDiagram.tsx` L73 to L91)
- "1 governed process replacing thousands of pipelines" (WP L332); "1 governed publication replacing a thousand private extractions" (WP L358).
- The metered warehouse for agent traffic: "Take agent traffic off the metered warehouse". (WP L39) **[UNPUBLISHED]**
- Rule for the site: no named competitor comparisons (TRIAGE QB-002, QB-003; PROMPT L17 to L19). GTM names Collibra, Microsoft Purview and others. **[INTERNAL]**

### The engine (EOS)

- "EOS powers QBricks." It is "the SQL engine that powers QBricks". (`src/components/interactive/EosEngine.tsx` L113; WP L176). OP calls it "EOS, the engine inside". (OP L82)
- "Built on Apache DataFusion, Arrow-native streaming and Vortex, EOS represents the next generation of SQL engines. It runs an organisation's entire pipeline estate at lightning speed and with minimal compute cost." (`src/components/interactive/EosEngine.tsx` L113)
- Tagline: "Streaming data. No Spark. Low compute." (`src/components/interactive/EosEngine.tsx` L117). OP: "Streaming, no Spark" and "EOS streams changes as they land, with no clusters to pay for. The same work runs on far less compute." (OP L83, L84)
- Forked, not wrapped: "A hardened fork of Apache DataFusion, a proven vectorised query core, tuned for the single-node execution path that managed Spark can't take." (`src/components/interactive/EosEngine.tsx` L86; WP L149, L176)
- Arrow-native streaming: "Data moves through the engine as Arrow from end to end, with no serialisation between stages. Incremental changes are streamed as they land." (`src/components/interactive/EosEngine.tsx` L87)
- Vortex columnar format: "State-of-the-art compression means the engine can filter and compute directly on compressed data." (`src/components/interactive/EosEngine.tsx` L88)
- Built with Rust: "Compiled, memory-safe and free of garbage collection. No JVM and no pauses mean predictable low latency with a fraction of the memory footprint." (`src/components/interactive/EosEngine.tsx` L89)
- Capped compute cost: "The whole pipeline estate runs on one right-sized VM as a single committed line item. Compression also shrinks your lakehouse storage bill." (`src/components/interactive/EosEngine.tsx` L90)
- "The distributed tax": "Spark splits your data up, runs it in parallel and recompiles it, and you pay for all of that before a single row is processed." "EOS removes the coordination layer." (`src/components/interactive/EosEngine.tsx` L219 to L229)
- "Every Spark billing unit comes with a fixed 16 GB of DRAM. Memory prices are rising fast, so you're locked into a rising market." (`src/components/interactive/EosEngine.tsx` L258)
- Where it runs: "runs as a container inside your environment, including on local compute where residency demands it" (WP L122); "Local compute, desktop or in a containerised app. A lightweight Rust engine." (`src/app/resources/cost-calculator/CostLines.tsx` L30); "enterprise scale on a single node, with no cluster to stand up and no cloud dependency" (`src/app/resources/qbricks-databricks/page.tsx` L32).
- ML models are "built directly into EOS, the QBricks SQL engine". (`src/app/product/machine-learning/page.tsx` L28)
- Embedded for agents: "QBricks' embedded columnar SQL engine, which executes in-process next to the data product: no cluster spin-up, no shuffle". (WP L68) **[UNPUBLISHED]**
- Provenance notes in the code: the EOS page copy "follows David's revised EOS page (28 Sept 2026)"; ingestion figures follow "the Ingest Performance Report v3.2 (per TB, 29 Sept 2026), per David on 5 Oct 2026"; "Query card and TPC footnote per David, 21 Oct 2026; query figures from his 'EOS vs Spark' slide (25 Oct 2026)". (`src/components/interactive/EosEngine.tsx` L9 to L10, L18)
- The name EOS does not appear in any June 2026 source. They say "local compute" and "Spark-free processing". (`facts-collateral.md` L109, L114)

### Cost and savings

- "up to 85%" less compute per job moved to EOS. "Our estimate, yours to test". Basis: "QBricks engineering estimate, up to 85%". (OP L93, L112; `src/components/interactive/EosEngine.tsx` L65, L98)
- "€0.48 compute per TB" ingested, "timed compute", measured 29 Sept 2026. (`src/components/interactive/EosEngine.tsx` L20, L98; WP L138, L149; OP L90)
- "1 VM: 32 vCPU / 64 GiB, ≈ $31/day, replaces the cluster (for pipelines)". Basis: single Azure D32als_v6, "pay-as-you-go ≈ $31/day at the $1.286/hr US baseline". (`src/components/interactive/EosEngine.tsx` L67, L98)
- "-90%: Cost per workload vs managed Spark". No basis line of its own. (`src/components/interactive/EosEngine.tsx` L66)
- "One committed line item, forecastable to the euro" (`src/components/interactive/EosEngine.tsx` L276; OP L101, "in place of costs that rise each time you add work").
- Homepage: "Significantly reduce your compute costs." and "at a fraction of the compute." (`src/components/interactive/Hero.tsx` L55, L96)
- "Far less cloud compute." "QBricks leverages the local compute you already own, delivering blazing fast compute speed with very low cloud overhead. Minimal cloud compute. Major AI acceleration." (`src/components/interactive/ComputeCost.tsx` L19, L29)
- Compute "scales with what actually changed today, not with the size of tables you already hold". (WP L280)
- Commercial model, gain share: "Cost savings are subject to the QBricks gain share and aren't shown here." (`src/components/interactive/EosEngine.tsx` L98); "Savings shown are gross." "Gains are subject to a gain share model." (`src/app/resources/cost-calculator/Calculator.tsx` L261 to L262); "The commercial model is gain-share: QBricks is paid from audited savings, so the hedge funds itself" (WP L176).
- Commercial model, fixed fee: querying at scale "for a fixed, containerised fee"; "Capacity is sized once, to the estate, and the price does not move with the number of queries run, the terabytes scanned or the day of the month"; "€0" is the "marginal cost of a query on a QBricks container". (WP L107, L111, L122)
- Modelled, not measured: "the routed estate runs 47-59 percent below the unhedged cost every year", "Modelled against a volatile compute index" (WP L149); memory price exposure cut "by roughly 80 percent", index "140 vs 700 for memory-indexed Spark" at the modelled 2027 peak (WP L161, L165).
- Workload routing graphic **[ILLUSTRATIVE]**: "Est. compute cost 99% lower*", share of workloads 70% vs 30%. The asterisk has no footnote. (`src/components/interactive/flowGraphics.tsx` L468, L511, L537)
- Migration: "A migration that once took 12 to 18 months becomes a matter of hours to days." (`src/app/product/page.tsx` L114)
- AML data product: "Cuts false positives, often by 30 to 60 percent, and analyst effort; enables perpetual KYC." (`src/app/solutions/data-products/data.ts` L41). The code notes this use case "has no paper yet: its copy rests on the index and the slide only" (L13 to L17).
- Cost calculator: labelled "Illustrative cost calculator"; "These numbers are indicative and illustrative only." Four cost lines: data remediation team, pipeline build and engineering, build and processing compute, ongoing compute and maintenance. Defaults such as 30 FTE falling to 1 are user-adjustable inputs, not claims. **[ILLUSTRATIVE]** (`src/app/resources/cost-calculator/page.tsx` L24, L32; `CostLines.tsx` L11 to L35; `Calculator.tsx` L64 to L78, L284)
- Sustainability worked example (an "illustrative energy model"), QBricks single node vs cloud warehouse: provisioned compute "1 VM · 32 vCPU / 64 GiB" vs "≈ 280 vCPU-equivalent" (9× smaller); energy per year "~2.5 MWh" vs "~20.2 MWh" (-88%); CO₂ per year "~0.9 tCO₂e" vs "~7.5 tCO₂e"; annual platform cost "$7,300" vs "$196,224" (-96%). Basis: "Infinium QBricks impact model, Aug 2026, modelled scenarios, not predictions." (`src/components/interactive/Sustainability.tsx` L15 to L26, L48, L125)
- "A typical tier-2 bank runs ~300 of them: ~5.3 GWh and ~2,000 tCO₂e avoided every year." David still to confirm the corrected totals. (`src/components/interactive/Sustainability.tsx` L152; TRIAGE QB-030)
- "roughly 40% of today's data-centre compute estate" is pipeline compute: "our impact model's working assumption, not an external figure", stress-tested at 20 to 30%. (`src/components/interactive/Sustainability.tsx` L165)
- Agent serving: "$31 a day for the single VM that runs QBricks EOS through the TPC-H suite"; "the bank's data bill no longer scales with its agents' success". (WP L30, L41) **[UNPUBLISHED]**
- "~70% lower cost than manually built workflows" / "70% Cost reduction" / "~70% lower compute cost". (WEBSPEC L52; OLD-OP slide 1; AI-INFRA page 5; GTM slide 4) **[OLD]** No basis given.
- No price list or licence fee in any source. WEBSPEC L337 says not to publish pricing.

### Proven numbers and benchmarks

Full basis, verbatim (`src/components/interactive/EosEngine.tsx` L98): "Ingestion: 12.08 TB TPC-H-derived CSV (SF10000), 86.6 BN records in 610.8s on nine Azure D64ds_v5 workers (576 vCPU), so 50.6s and €0.48 timed compute per TB; 8/8 tables validated; single run, 29 Sept 2026 · Pipeline builds: TPC-H SF100 (~866M rows total, lineitem ~600M), 22 queries, single Azure D32als_v6 (32 vCPU / 64 GiB), pay-as-you-go ≈ $31/day at the $1.286/hr US baseline · Query: 99 TPC-DS-derived statements at 1 TB, EOS with table statistics, best of two runs, 266.7s; the Spark time (≈483.6s) is an estimate, not a measured run · Compute reduction: QBricks engineering estimate, up to 85% · Cost savings are subject to the QBricks gain share and aren't shown here."

Disclaimer, verbatim (`src/components/interactive/EosEngine.tsx` L138): "* Workloads derived from the TPC-H and TPC-DS benchmarks. Results are not audited and are not comparable to published TPC-H or TPC-DS results."

| Figure | What it measures | Conditions that must travel with it | Status | Source |
|---|---|---|---|---|
| 50.6 s per TB | Ingestion of raw CSV | 12.08 TB TPC-H-derived CSV (SF10000), 86.6 BN records in 610.8 s, nine Azure D64ds_v5 workers (576 vCPU), 8/8 tables validated, single run, 29 Sept 2026 | Measured, self-reported | `EosEngine.tsx` L20, L29 to L35, L98; OP L90, L112 |
| €0.48 per TB | Timed ingest compute | Same run | Measured, self-reported | `EosEngine.tsx` L20, L98; WP L138; OP L90 |
| 71.2 TB per hour | Sustained ingest throughput | Same run ("71 TB an hour" on the EOS card) | Derived from the same run | `IngestFlow.tsx` L33; `EosEngine.tsx` L30 |
| 7.17 B rows per TB | Rows ingested | Same run | Derived | `IngestFlow.tsx` L34 |
| 14.5 s | Complex pipeline builds | TPC-H SF100, ~866M rows total (lineitem ~600M), 22 queries, 8 tables, ~100 GB, single Azure D32als_v6 (32 vCPU / 64 GiB) | Measured, self-reported | `EosEngine.tsx` L21, L41 to L47, L98; OP L91 |
| 266.7 s | Query suite | 99 TPC-DS-derived statements at 1 TB, EOS with table statistics, best of two runs | Measured, self-reported | `EosEngine.tsx` L22, L53 to L59, L98; OP L112 |
| 1.81× Spark's speed (0.55× the time, "81% faster") | Comparison with Spark | "the Spark time (≈483.6s) is an estimate, not a measured run" | Comparison against an estimate | `EosEngine.tsx` L22, L54, L98; OP L92, L112 |
| 9.5% | "Gain from table statistics" | Same query run | Measured, self-reported | `EosEngine.tsx` L59 |
| ≈ $31 a day | Cost of the single pipeline VM | Azure D32als_v6, pay-as-you-go, $1.286/hr US baseline | List price arithmetic | `EosEngine.tsx` L67, L98 |
| up to 85% (-85%) | Compute per migrated workload | "QBricks engineering estimate" | Estimate | `EosEngine.tsx` L65, L98; OP L93, L112 |
| -90% | "Cost per workload vs managed Spark" | None stated | No basis | `EosEngine.tsx` L66 |
| less than a second | "large scale, complex joins (60M × 15M rows)" | None stated | No basis | `EosEngine.tsx` L228 to L229 |

Other numbers:

- "Benchmarked against recognised industry standards · Results available on request". (`src/components/interactive/EosEngine.tsx` L142 to L144)
- "From system of record to data product, available for consumption via a Python SDK, in minutes." (`src/components/interactive/EosEngine.tsx` L149 to L150)
- "60+ governed agents across structured and unstructured data" (mock screen, `src/components/interactive/CommandCentre.tsx` L12); "more than 60 agents" (TRANSCRIPT P13).
- "a recent 5 million record test": records "which included complex joins" were processed "in just over a minute on a 16 gigabyte laptop". (TRANSCRIPT P11) **[OLD]**
- "95% fewer data issues" (WEBSPEC L50; OLD-OP; AI-INFRA page 5; GTM slide 4) and "99% data matching accuracy with Quantexa" (WEBSPEC L114; OLD-OP; AI-INFRA page 10). **[OLD]** No conditions or basis. The live FAQ now says only "Fewer data-quality issues" (`src/app/resources/page.tsx` L61).
- "1TB+" is an "interactive query target for screening, link analysis and replay". A target, not a result. (WP L107, L109)
- Stale and unused: the `PipelineGraphic` component carries "10TRN records · 90 min" and "Est. 99% lower*". It is not imported by any page. (`src/components/interactive/flowGraphics.tsx` L293 to L298, L313, L426 to L427)

### Who it is for and use cases

- OP names no sector: the people who wait are "the people building models" and "Data scientists", in "most organisations". (OP L63, L74, L100)
- The live site is written for financial services: "Data products for financial services", "banks", "a bank or insurer". (`src/app/solutions/data-products/page.tsx` L9; `src/app/product/agents/page.tsx` L28). The About page widens it: "Built for every organisation." and "Built for regulated data". (`src/app/about/page.tsx` L47 to L53)
- Named audiences: "Risk, Compliance and Internal Audit"; "a CDO, risk or financial-crime team"; "data science teams"; "analysts and data stewards". (`src/components/interactive/Metrics.tsx` L8; `src/app/resources/page.tsx` L141; `src/components/interactive/EosEngine.tsx` L92). Papers add the CFO, the CDO, ESG teams, treasury and platform teams. (WP L144, L226, L270, L371)
- Six solutions, same labels in hero, cards and footer: pKYC / AMLR, AML, KYC, Fraud & financial crime, Contextual MDM, Credit & ESG risk. (`src/app/solutions/page.tsx` L25; `src/components/layout/Footer.tsx` L25 to L30; outcomes at `src/components/interactive/UseCases.tsx` L18 to L71)
- "The Top 5" banking data products, per David's "Beyond KYC: five data products, ranked by value" slide (Oct 2026): 01 Risk data and regulatory reporting, 02 AML transaction monitoring, 03 Credit risk and lending decisions, 04 Customer 360 and next best action, 05 Reference and market data. (`src/app/solutions/data-products/data.ts` L13 to L24, L37 to L40, L57 to L60, L73 to L76, L89 to L92)
- pKYC: "Real-time streaming picks up every owner, sanctions and transaction change as it lands, checks it against ODCS data contracts and recomputes only the customers affected, with no data leaving your platform." (`src/components/interactive/UseCases.tsx` L17)
- Paper themes: regulation with hard clocks (Instant Payments Regulation, DORA, T+1, AMLR, BCBS 239, AI Act Article 10) (WP L80 to L95); banks stuck at the Bronze layer on Databricks (WP L240 to L258); Fabric capacity cost (WP L297 to L315); full-population sanctions screening and supervisory replay (WP L107, L122); ESG reporting for the data platform (WP L215 to L230); hedging compute and memory prices (WP L132 to L181); serving AI agents at volume (WP L26 to L68) **[UNPUBLISHED]**.
- Insight themes (approach, QBricks not named): AML and KYC entity-ready data products (IN L103 to L128); credit risk models (IN L133 to L159); regulatory capital (IN L164 to L190); lakehouse migration governance (IN L44 to L68).
- Offers: "Bring us a representative workload. You get a straight answer on where QBricks helps, where it does not, and what adoption would take." (`src/app/page.tsx` L37); "We'll run your pipeline estate on one right-sized node and show you the compute bill before and after." (`src/components/interactive/EosEngine.tsx` L314); "Give us one real data job. We will run it and show you the compute bill before and after." (OP L109)
- Audience in the June spec: CDOs, heads of data governance, risk and compliance, financial crime and technology leaders "at banks and financial institutions across the UAE and wider GCC". (WEBSPEC L3) **[OLD]** Named target banks are in GTM slides 8 and 9. **[INTERNAL]**

### Company facts

- "QBricks is developed and owned by Infinium Consulting B.V., based in Amsterdam. Infinium delivers the data, AI and transformation programmes that QBricks was built to accelerate." (`src/app/about/page.tsx` L62)
- "A product of Infinium", with the line "Engineering with context." Copyright holder "Infinium Consulting B.V." (`src/components/layout/Footer.tsx` L73 to L75, L107; OP L60)
- Structured data: name "QBricks", legalName "Infinium Consulting B.V.", parent organisation "Infinium", url https://qbricks.ai, sameAs https://infinium-technology.com/. (`src/app/layout.tsx` L42 to L63)
- Amsterdam office: Infinium Consulting BV, Edge Olympic, Fred. Roeskestraat 115, Amsterdam, The Netherlands. (`src/app/contact/page.tsx` L99 to L104)
- Dubai office: Level 02, Innovation One, Dubai International Financial Centre, UAE. (`src/app/contact/page.tsx` L113 to L115)
- Contact: sales@infinium.consulting (`src/app/contact/page.tsx` L125); OP points to qbricks.ai/contact (OP L110).
- Mission: "To fix the layer the market skips: the governed data management foundation that makes AI, analytics and regulatory reporting trustworthy." (`src/app/about/page.tsx` L43)
- "QBricks is a trademark of Infinium Consulting B.V. (pending)". (OLD-OP slide 1) **[OLD]**
- Top navigation: Product, EOS, Solutions, Why QBricks, Resources, plus "Request a demo". Integrations and Sustainability are footer-only. (`src/components/layout/Navbar.tsx` L11 to L17, L85)
- Privacy notice is a draft: "Legal to confirm before this goes live". (`src/app/privacy/page.tsx` L3 to L4)
- Site plumbing: Formspree for the contact form, Vercel Web Analytics, Mux for video. (`src/app/privacy/page.tsx` L24, L30, L36)
- Partner structure (NextWave Infinium owns the product and IP; Aspiro owns the client relationship; ATS5E is technology and delivery partner). (GTM slide 6) **[INTERNAL]** WEBSPEC L9 says "No commercial or delivery partner is named anywhere on the website".
- David Aston is not named in any source file read. Attributions to "David" appear only in code comments and the October review notes. (`facts-collateral.md` L192; `src/components/interactive/EosEngine.tsx` L9 to L10)

---

## 3. Lead message

### What the one-pager says

`collateral/qbricks-one-pager.html` is dated 3 Nov 2026 (file time 11:26, with a PDF of the same time beside it). The file itself does not name David Aston; the attribution of the direction to him comes from the brief for this work.

- Page title, verbatim: "QBricks: streaming data for AI" (OP L5)
- Headline, verbatim: "Accelerate AI adoption with streaming data." (OP L62. The source breaks the line after "adoption".)
- Lede, verbatim: "AI is only as good as the data behind it, and in most organisations the right data takes months to reach the people building models. QBricks delivers governed, streaming data products in hours, on far less compute." (OP L63)
- Argument in three cards: "Today: Waiting on pipelines" / "QBricks: Built from metadata" / "EOS, the engine inside: Streaming, no Spark". (OP L72 to L84)
- Benefits: "AI projects that keep moving", "A compute bill you can forecast", "Governed from the start", "Nothing to rip out". (OP L100 to L103)
- Close: "Test it on your own data." (OP L109)

So the direction is: lead with AI adoption held back by slow data; QBricks answers with streaming data products; cost (compute) is the second beat; governance and "nothing to rip out" follow. No sector, no regulator and no Quantexa are mentioned. The word metadata appears once ("built from metadata", OP L79).

### What exactly streams, from where

| Claim | Evidence | Source |
|---|---|---|
| Incremental change streams in from the system of record | "QBricks streams incremental change from the system of record." | WP L223, L280 |
| It streams continuously, replacing the nightly batch | "QBricks streams incremental change continuously, so there is no peak to size for." | WP L337 |
| EOS is the part that streams | "EOS streams changes as they land" ; "Incremental changes are streamed as they land." | OP L84; `src/components/interactive/EosEngine.tsx` L87 |
| The platform is defined as streaming | "QBricks is a streaming data-management platform that enforces governance at the point of ingestion" ; "It is a streaming data management platform that moves data from systems of record into a governed lakehouse incrementally, change by change" | `src/components/interactive/FeaturesBento.tsx` L87; WP L95 |
| A direct route with nothing in between | Option 01, direct streaming: "system of record → QBricks, nothing in between" | `src/components/diagrams/DualFlowDiagram.tsx` L49 to L55 |
| Checks apply to each streamed record | contract "enforced on every streaming record, with a human in the loop on every exception" | WP L371 |
| Results are kept current as views | "Materialise streaming views as versioned data products" ; "Changes managed with materialised views once ingested" | `src/app/resources/qbricks-databricks/page.tsx` L65 to L66; `src/components/interactive/IngestFlow.tsx` L462 to L463 |
| Data products can be streamed out | products can be "streamed directly" to a lakehouse or database; "QBricks streams governed, contract-enforced data forward" | TRANSCRIPT P16; `src/components/diagrams/EcosystemDiagram.tsx` L175 to L176 |
| A real-time use case | "Real-time streaming picks up every owner, sanctions and transaction change as it lands" | `src/components/interactive/UseCases.tsx` L17 |

### How well the sources support "streaming" (honest reading)

Supported as a design claim. The live site, eight published white papers and the one-pager all say the same thing in the same words: QBricks moves incremental change from systems of record continuously, checks each record on the way in, and keeps data products current with materialised views. "Streaming" is already the site's own definition of the platform (`FeaturesBento.tsx` L87).

Not supported by evidence. This is my reading of the gaps:

- Every measured number is a batch test. The ingestion figure is a bulk load of 12.08 TB of static CSV in one run; the other two are fixed query suites (`EosEngine.tsx` L98). There is no figure anywhere for streaming: no latency, no freshness, no changes per second, no lag from source change to data product.
- The EOS page's own description of the input is a file hand-over: "Source systems hand over CSV." (`IngestFlow.tsx` L357)
- How change is captured is never stated as a fact. "Kafka, CDC", "Streaming CDC" and "incremental CDC" appear only as labels in illustrative diagrams (`DualFlowDiagram.tsx` L17 to L20; `QuantexaFlowDiagram.tsx` L21 to L24; `flowGraphics.tsx` L177). No source lists a connector.
- The papers hand streaming workloads back to Spark: "Large joins, streaming and ML stay on Spark." (WP L149, L176). The Databricks page gives "Large-scale engineering and streaming" to Databricks (`qbricks-databricks/page.tsx` L86). So QBricks streams changes in; it is not presented as a general stream processing engine.
- "Arrow-native streaming" describes how data flows inside the engine without serialisation between stages (`EosEngine.tsx` L87). It is not, on its own, evidence of streaming from source systems.
- "streaming data products" as a phrase appears only in the one-pager (OP L63). The other sources describe streamed ingestion and data products kept up to date, with freshness "As defined by the organisation" (`IngestFlow.tsx` L23 to L28).
- "Real-time" appears twice on the site (`FeaturesBento.tsx` L13; `UseCases.tsx` L17) with no number behind it.

Safe wording: "streams changes from your systems of record as they land" and "data products that stay current". Wording to avoid until David supplies evidence: any real-time or latency promise, and any suggestion that the benchmark figures are streaming results.

---

## 4. Third-party statistics

### With a named source

| Statistic | Named source | Where |
|---|---|---|
| Around 95% of enterprise generative AI pilots delivered no measurable return | MIT NANDA, 2025 report "The GenAI Divide: State of AI in Business" | IN L16; `src/components/interactive/Metrics.tsx` L37 |
| Roughly $650 billion of annual revenue, in perpetuity, needed for a 10% return on the AI infrastructure buildout | J.P. Morgan analysts | WP L188, L190; `src/components/interactive/ProofBand.tsx` L10 to L27 |
| First US-regulated compute futures planned for NYMEX on 5 October 2026; review extended to 9 November 2026; contracts reference H100 and B200 rental rates | CME and the CFTC | WP L134, L136, L142 |
| 40%+ of agentic AI projects expected to be cancelled by the end of 2027 | Gartner | WP L57 **[UNPUBLISHED]** |
| 30× the cost of an orchestrated agent interaction against a basic chat | "EY's example" | WP L56 **[UNPUBLISHED]** |

Note on the MIT figure: the October review found the earlier copy "misstated it: MIT blamed a 'learning gap' (tools that don't fit how the business works), not data quality". The data point is now made "as our own view" ("In our experience, the first thing that does not fit is the data underneath"). No stable link yet; "Marketing to add a stable link." (TRIAGE QB-004)

### Regulatory figures (the regulation is the source)

- 10 seconds to execute a euro instant credit transfer: Instant Payments Regulation. (WP L80, L82, L88)
- 4 hours for a major ICT incident initial notification: DORA. (WP L80, L83)
- One business day to settle a trade: T+1. (WP L80)
- 2 Dec 2027: AI Act high-risk obligations apply. (WP L84)
- "The EU AML Regulation applies from 10 July 2027"; "FRTB from 1 January 2027"; "the output floor, which reaches 72.5% in 2030". (`src/components/interactive/UseCases.tsx` L16; `src/app/solutions/data-products/data.ts` L27)
- Five to seven years of retention: no regulation named. (WP L91)

### Market figures with no named source in the files

- Hyperscalers "guided to roughly $700-800 billion of 2026 capital expenditure" (WP L171); "$400B+" capex in 2025, "heading toward $700B" (WP L191); "$800BN+" forecast for 2026 (WP L55) **[UNPUBLISHED]**.
- Reasoning models can need over 100× the compute of single-shot inference. (WP L192, L196; `ProofBand.tsx` L10 to L27)
- "+56%" move in H100 one-year contract rates, October 2025 to March 2026. (WP L137)
- "+93-98%" conventional DRAM contract price rise in Q1 2026, "a record". (WP L163)
- "7×" modelled server-DRAM index at the 2027 peak vs September 2025; whose model is not stated. (WP L164)
- "1 DPU = 4 vCPU + 16 GB memory" (WP L169); "Every Spark billing unit comes with a fixed 16 GB of DRAM" (`EosEngine.tsx` L258).
- DRAM fab lead times, HBM wafer area, one EUV supplier, around 90% of advanced logic in Taiwan, two-thirds of DRAM in South Korea. (WP L170, L172)
- Fabric F-SKUs scale in powers of two; an F128 is twice the cost of an F64. (WP L302 to L303, L308 to L309; "2× the cost of every data fabric capacity upgrade step", `ProofBand.tsx` L10 to L27)
- Warehouses run around 8 to 10 concurrent queries per cluster; billing of at least 60 seconds on every resume. (WP L34, L35) **[UNPUBLISHED]**
- "$13 to 15 million a year" to serve 1,000 agents; "200 agents" against "a published $2.5M agent contract". Appears to be the paper's own sum; the contract is not identified. (WP L28 to L29) **[UNPUBLISHED]**
- "AED 370m+ in CBUAE financial-crime fines levied in 2025 alone"; ">25% of the world's 50 largest banks already run Quantexa". (GTM slide 3) **[INTERNAL]**

### QBricks' own modelled figures that read like external statistics

- "10 to 42 GW off the 2030 global demand curve"; "420 sites"; "~115 Mt CO₂ avoided per year ... more than Belgium's annual emissions". Source: "Infinium QBricks impact model, Aug 2026, modelled scenarios, not predictions." (`src/components/interactive/Sustainability.tsx` L30 to L48)

---

## 5. Disagreements between sources

Recommendations prefer the current live site and the most recent source (OP, 3 Nov 2026).

**D1. What QBricks is, in one phrase.**
- "An AI-enabled metadata management platform" (`src/app/resources/page.tsx` L57; `src/app/layout.tsx` L56; `src/app/product/page.tsx` L13; WEBSPEC L43)
- "an AI-enabled data management platform" (`src/app/about/page.tsx` L48)
- "a streaming data-management platform that enforces governance at the point of ingestion" (`src/components/interactive/FeaturesBento.tsx` L87; WP L95)
- "combines a high-performance SQL engine with the tools to manage, govern and provide AI ready data" (`src/components/interactive/Hero.tsx` L59)
- "QBricks delivers governed, streaming data products in hours, on far less compute" (OP L63)
- Papers add two more framings: "data lands in the lakehouse, QBricks runs the workload" (WP L174) and "agents beside governed data products, on a small embedded engine" (WP L70, **[UNPUBLISHED]**).
- Safer to publish: "streaming data management platform" plus the OP lede. It is the one phrase shared by the live site, a published paper and the newest collateral. Retire "metadata management platform" from the FAQ, structured data and product meta description.

**D2. Lead message.**
- Homepage H1: "Significantly reduce your compute costs." (`Hero.tsx` L55)
- Site title: "Governed, AI-Ready Data Without Hand-Built Pipelines" (`layout.tsx` L22)
- Product H1: "The platform that governs data at the source." (`src/app/product/page.tsx` L52)
- OP: "Accelerate AI adoption with streaming data." (OP L62)
- June spec: "Your AI is only as trustworthy as the data beneath it." (WEBSPEC L40)
- Safer to publish: the OP headline, as the most recent direction, with compute cost as the second beat. Phrase streaming as in section 3.

**D3. Who it is for.**
- "most organisations", "data scientists", no sector (OP L63, L74)
- "Data products for financial services", "banks" (`src/app/solutions/data-products/page.tsx` L9)
- "Built for every organisation." (`src/app/about/page.tsx` L47 to L53)
- "banks and financial institutions across the UAE and wider GCC" (WEBSPEC L3)
- Safer to publish: sector-neutral at the top (OP), financial services as the worked examples (live solutions pages). Do not publish the UAE and GCC targeting.

**D4. Size of the saving.**
- "up to 85%" less compute per job, an estimate (OP L93; `EosEngine.tsx` L65, L98)
- "-90%: Cost per workload vs managed Spark" (`EosEngine.tsx` L66)
- "Est. compute cost 99% lower*" (`flowGraphics.tsx` L511)
- "-96%: Annual platform cost, same workload" (`Sustainability.tsx` L18)
- "47-59 percent below the unhedged cost" and "roughly 80 percent" (WP L149, L161), both modelled
- "~70% lower cost than manually built workflows" (WEBSPEC L52) **[OLD]**
- Safer to publish: "up to 85% less compute per job moved to EOS", always labelled as an estimate. It is the only percentage in both the live basis footnote and OP. Leave 99%, 90% and 70% out of headline copy.

**D5. Cost shown or not shown.**
- "Cost savings are subject to the QBricks gain share and aren't shown here." (`EosEngine.tsx` L98)
- "-90%: Cost per workload vs managed Spark" on the same page (`EosEngine.tsx` L66)
- Safer to publish: talk about compute saved, not cost saved, until David gives a basis for the 90%.

**D6. How fast, and compared with what.**
- "in hours" (`layout.tsx` L17; OP L63) vs "in minutes" (`EosEngine.tsx` L160; `qbricks-databricks/page.tsx` L103; TRANSCRIPT P16) vs "hours to days" for migration (`src/app/product/page.tsx` L114)
- "in hours, not years" (`layout.tsx` L30) vs "Hours, not weeks" (`src/app/resources/page.tsx` L58) vs "in hours, not months of waiting on pipelines" (OP L100; `qbricks-databricks/page.tsx` L71) vs "not quarters" (WP L246)
- Safer to publish: "in hours, not months" (OP and a live page agree). Use "minutes" only beside the EOS benchmark it comes from. No source gives a measured elapsed time at a client.

**D7. Works-with list.**
- "Databricks, Microsoft Fabric, Snowflake or your own database" (`layout.tsx` L17; OP L103)
- Logo strip: Databricks, Microsoft Fabric, Snowflake, Cloudera, Oracle, Alteryx (`Integrations.tsx` L8 to L13)
- "Databricks, Microsoft Fabric, Snowflake, Quantexa, Cloudera and Alteryx" (`PlatformSpotlights.tsx` L135)
- "Databricks, Microsoft Fabric, Snowflake or Oracle" (WP L176); "and on-premises platforms" (WP L68, **[UNPUBLISHED]**)
- "Databricks · Microsoft Fabric · Snowflake · Quantexa." (WEBSPEC L123) **[OLD]**
- Safer to publish: "Databricks, Microsoft Fabric, Snowflake or your own database" as the standard line. Keep the longer lists on the integrations pages only, and make the logo strip and the overview pages match (Quantexa has an overview but no logo; Oracle has a logo but no overview).

**D8. Quantexa.**
- June sources lead on the embedded Quantexa Trust Score and "99% data matching accuracy with Quantexa" (WEBSPEC L114; OLD-OP slide 1)
- Live site: "client data is resolved by our partner, Quantexa" (`src/app/solutions/data-products/data.ts` L79), with no 99% figure
- OP: no mention
- Safer to publish: the live site's partner wording on the Quantexa page only. Do not publish the 99% figure.

**D9. Does QBricks do the streaming, or does Spark?**
- "It is a streaming data management platform" (WP L95); "EOS streams changes as they land" (OP L84)
- "Large joins, streaming and ML stay on Spark." (WP L149, L176); Databricks handles "Large-scale engineering and streaming" (`qbricks-databricks/page.tsx` L86)
- Safer to publish: "QBricks streams changes from systems of record"; never "replaces your streaming platform". Ask David to confirm what "streaming stays on Spark" means.

**D10. Where EOS runs.**
- "The whole pipeline estate runs on one right-sized VM" (`EosEngine.tsx` L90)
- ingestion benchmark "on nine Azure D64ds_v5 workers (576 vCPU)" (`EosEngine.tsx` L98)
- "runs as a container inside your environment" (WP L122)
- "enterprise scale on your desktop or container app." (`FeaturesBento.tsx` L19)
- "embedded ... executes in-process next to the data product" (WP L68) **[UNPUBLISHED]**
- Safer to publish: "one right-sized VM for pipelines", exactly as the EOS page limits it. Never attach "one VM" to the 50.6 s ingestion figure.

**D11. Cloud or no cloud.**
- "Low compute costs. No cloud requirement" (`BeforeAfter.tsx` L13); "no cloud dependency" (`qbricks-databricks/page.tsx` L32)
- Benchmarks run on Azure VMs (`EosEngine.tsx` L98); "very low cloud overhead. Minimal cloud compute." (`ComputeCost.tsx` L29)
- Safer to publish: "Far less cloud compute" and "can run on compute you already own". The October review already removed "Say goodbye to cloud compute" for this reason (TRIAGE, "Found while fixing").

**D12. Commercial model.**
- "for a fixed, containerised fee"; "the price does not move with the number of queries run" (WP L107, L122)
- "The commercial model is gain-share: QBricks is paid from audited savings" (WP L176; `EosEngine.tsx` L98; `Calculator.tsx` L262)
- "One committed line item, forecastable to the euro" (OP L101; `EosEngine.tsx` L276), which describes the compute bill, not the QBricks fee
- Safer to publish: nothing beyond the existing gain share footnote. This needs a decision from David before any pricing language appears.

**D13. Spark comparison.**
- "1.81× Spark's speed" in the hero card with no condition (`EosEngine.tsx` L22; OP L92)
- "the Spark time (≈483.6s) is an estimate, not a measured run" (`EosEngine.tsx` L98; OP L112)
- Also three phrasings of one result: "1.81×", "0.55×" and "81% faster" (`EosEngine.tsx` L54)
- Safer to publish: lead with the measured "266.7 s for all 99 queries at 1 TB". If 1.81× is used, keep "Spark's estimated time" in the same sentence and use one phrasing only.

**D14. Benchmark wording between OP and the site.**
- OP: "to take in 1 TB of raw data" and a footnote with no hardware (OP L90, L112)
- Site: "per TB of raw CSV" with "nine Azure D64ds_v5 workers (576 vCPU)" (`EosEngine.tsx` L20, L98)
- Safer to publish: the site's fuller basis. Say CSV, and keep the hardware line.

**D15. Cost of the same VM.**
- "≈ $31/day at the $1.286/hr US baseline" for an Azure D32als_v6 (`EosEngine.tsx` L98)
- "Annual platform cost $7,300" for QBricks on an Azure D32als_v6 (`Sustainability.tsx` L26, L48)
- My arithmetic, not from a source: $31 a day for 365 days is about $11,300, so the two do not obviously match.
- Safer to publish: the $31 a day figure, which has a stated basis. Ask David how $7,300 was derived before reusing it.

**D16. Rounding.**
- "71 TB an hour" (`EosEngine.tsx` L30) vs "71.2 TB / hour" (`IngestFlow.tsx` L33)
- "12.08 TB" (`EosEngine.tsx` L30) vs "a single 12 TB run" (`EosEngine.tsx` L93)
- Safer to publish: 71.2 TB an hour and 12.08 TB.

**D17. Pipelines.**
- Agreed line: "No more hand-built data pipelines." (`Hero.tsx` L93; PROMPT L26 to L29)
- Still live: "no pipelines to build" (`qbricks-databricks/page.tsx` L19); "No movement or remediation pipelines to design, build or test." (`CostLines.tsx` L22). Also `public/og-image.png`, the 10 reasons voice-over and the capability PDFs still say "no more pipelines" (TRIAGE, "Found while fixing").
- Safer to publish: always "hand-built". Note TRIAGE says "David needs to confirm this."

**D18. The MIT statistic.**
- "In 2025, an MIT report showed that as many as 95% of A.I. related use cases were failing. The primary reason? Poor data quality and a lack of metadata management." (OLD-OP slide 1; WEBSPEC L62)
- "MIT NANDA's 2025 report, The GenAI Divide: State of AI in Business, found that around 95% of enterprise generative AI pilots delivered no measurable return. The models were not the problem: the pilots never fitted the way the business works." (IN L16; `Metrics.tsx` L37)
- Safer to publish: the live site wording. The older wording misstates the report (TRIAGE QB-004).

**D19. Old headline numbers.**
- "95% fewer data issues", "~70% cost reduction", "99% data matching accuracy with Quantexa", with an instruction to "Use the proof points exactly as stated" (WEBSPEC L333)
- None of the three appears on the live site or in OP; the FAQ says "Fewer data-quality issues" (`src/app/resources/page.tsx` L61)
- Safer to publish: leave all three out. Use the dated EOS benchmarks.

**D20. What form the data arrives in.**
- "Source systems hand over CSV." (`IngestFlow.tsx` L357)
- "structured and unstructured data" (TRANSCRIPT P5; `CommandCentre.tsx` L12)
- "Event Streams (Kafka, CDC)" (`DualFlowDiagram.tsx` L20) **[ILLUSTRATIVE]**
- Safer to publish: name CSV where the benchmark is quoted; elsewhere say "systems of record" without a format list. Unstructured data has no evidence.

**D21. Does data move?**
- "moves data from systems of record into a governed lakehouse" (WP L95)
- data is displayed "without any of it ever leaving the system of record or data management platform" (TRANSCRIPT P5); "without moving or copying data" (WP L68, **[UNPUBLISHED]**)
- "data never leaves your tenancy" (WP L122); "with no data leaving your platform" (`UseCases.tsx` L17)
- Safer to publish: "data never leaves your tenancy" or "your platform". Avoid "never leaves the system of record", which contradicts ingestion.

**D22. Catalog.**
- "registered in Unity Catalog" (WP L258); "Compared in Unity Catalog, auditable" in a generic diagram (`DualFlowDiagram.tsx` L26)
- "Unity Catalog or the equivalent on Fabric and Snowflake" (WP L95)
- Safer to publish: "your governance catalog, such as Unity Catalog on Databricks", to sit with "cloud-agnostic".

**D23. Security wording.**
- "Databricks- and Microsoft-level security" (WEBSPEC L103; AI-INFRA page 9) **[OLD]**
- "Enterprise-grade security applying your organisation's own standards" (`src/app/resources/page.tsx` L60); "inherits the host platform's identity, encryption and access controls" (WP L122)
- OP makes no security claim.
- Safer to publish: the live FAQ wording and the WP L122 line. No source names a certification.

**D24. Company name.**
- "A product of Infinium" (OP L60; `Footer.tsx` L73 to L75)
- "Infinium Consulting B.V., based in Amsterdam" (`src/app/about/page.tsx` L62)
- "operating under the NextWave Infinium identity" (WEBSPEC L296; GTM footer)
- Safer to publish: "A product of Infinium", with "Infinium Consulting B.V." as the legal name, as the live site does. Do not use "NextWave Infinium".

**D25. Call to action and contact.**
- "Request a demo" and sales@infinium.consulting (`Navbar.tsx` L85; `src/app/contact/page.tsx` L125). The October review settled on one label, "Request a demo" (TRIAGE QB-001, QB-024).
- "Test it on your own data." and qbricks.ai/contact (OP L109, L110)
- Safer to publish: keep "Request a demo" as the button label and use the OP offer ("Give us one real data job...") as the supporting line. The two fit together.

**D26. Hyperscaler spend.**
- "roughly $700-800 billion of 2026 capital expenditure" (WP L171) vs "$400B+ hyperscaler capex in 2025, heading toward $700B" (WP L191) vs "$800BN+" for 2026 (WP L55, **[UNPUBLISHED]**)
- Safer to publish: none in new site copy. No source is named for any of them.

**D27. Solutions lists.**
- "Six solutions" and "Five banking use cases" on the same page with overlapping lists (`src/app/solutions/page.tsx` L25, L37)
- "use cases 1, 2 and 5 reuse the same entity resolution, lineage and data quality controls" (`src/app/solutions/data-products/page.tsx` L65) vs use case 05 as "the reference layer under use cases 1 and 3" (`src/app/solutions/data-products/data.ts` L93)
- Safer to publish: one list. David's Top 5 slide (Oct 2026) is the more recent source.

**D28. The role of engineers.**
- "Small engineering team (at set-up)" (`BeforeAfter.tsx` L10) vs "no wait on engineering" (`EosEngine.tsx` L92) vs "Your data scientists can design their own" (OP L79)
- Safer to publish: "no waiting on engineering for each new data set", which fits all three. Avoid implying no engineers at all.

**D29. Minor.**
- "EOS" vs page title "EOS Engine" (TRIAGE QB-016; `src/app/eos/page.tsx` L5). Use "EOS".
- Mixed currencies: €0.48 per TB and $31 a day (`EosEngine.tsx` L98). Keep each as measured; do not convert.
- Walkthrough video length: "In the next five minutes" vs "In 8 minutes" (TRANSCRIPT P4, P18). Do not quote a length.
- Product page has an extra "Models and agents on governed data" section not described in the triage (`src/app/product/page.tsx` L125 to L146; TRIAGE QB-015). The page is the newer source.
- WEBSPEC bans naming partners (L9) yet includes a table naming Collibra and Purview (L251). The live rule is no named competitor comparisons.

---

## 6. Not in the sources

Things a website would normally want, for which there is no source at all:

- Customers: no named customer, no customer count, no logos of clients. (Platform logos are partners or integrations, not customers.)
- Case studies, testimonials, quotes or references. Every result is from QBricks' own test runs.
- Pricing: no price list, licence fee, tier, or gain share percentage. Two different commercial models are described (see D12).
- Deployment time evidence: "hours" and "minutes" are claims. No measured elapsed time for a real deployment, onboarding or first data product at a client.
- Streaming evidence: no latency, freshness, throughput of change events or lag figure (see section 3).
- A comparison measured against Spark: the Spark time is an estimate.
- Independent validation: no audit, analyst report, award or third-party benchmark. Results are "not audited".
- Certifications and compliance: no ISO 27001, SOC 2, penetration test, data residency statement or regulator approval.
- Security detail: no architecture, encryption or access control detail beyond inheriting the host platform's controls.
- Connector list: no list of supported source systems, databases, file formats or protocols. CSV is the only format stated as fact.
- Supported versions and requirements: no minimum hardware, operating system, cloud regions or platform versions.
- Team: no headcount, founders, leadership names or biographies. David Aston is not named in any source file.
- Company history: no founding date, funding, investors or revenue.
- Partner status: no evidence of formal partner programme membership with Databricks, Microsoft, Snowflake, Cloudera, Oracle or Alteryx. Only Quantexa is called "our partner".
- Trademark: "pending" as of June 2026; no update.
- Product screenshots: every screen on the site is an illustration or mock. No real screenshots, no demo environment link.
- Documentation: no public docs, API reference or SDK reference, although a Python SDK and a "QBricks API" are named.
- Support and service levels: no SLA, support hours or onboarding process.
- Roadmap or release history: no version numbers or release dates for QBricks or EOS.
- Legal: privacy notice is a draft awaiting Legal; no terms of use or cookie policy were found in the extractions.
- A stable link to the MIT report (TRIAGE QB-004).
- Evidence for the sustainability scenarios beyond Infinium's own model.

---

## 7. Claims to handle with care

### Only in the two unpublished papers

- EOS as an "embedded" engine that "executes in-process next to the data product". (WP L41, L68)
- Agents attached to data products; "agent volume grows, the cluster count does not". (WP L41, L43)
- "the bank's data bill no longer scales with its agents' success". (WP L41)
- "$13 to 15 million a year" for 1,000 agents and the "$2.5M agent contract" comparison. (WP L28 to L29)
- "pushes SQL down where that is cheaper, without moving or copying data" and "on-premises platforms". (WP L68)
- Gartner 40%+, EY 30×, "$800BN+", 8 to 10 concurrent queries, 60 second minimum billing. (WP L34, L35, L55 to L57)
- "$31 a day ... through the TPC-H suite" is also in these papers, but the same figure is on the live EOS page with a basis, so it is safe in that form.

### Only in the June 2026 sources, or in drafts

- "95% fewer data issues", "~70% lower cost", "99% data matching accuracy with Quantexa". No basis; not on the live site. (WEBSPEC L50 to L52, L114)
- "5 million record test ... in just over a minute on a 16 gigabyte laptop". Spoken, no conditions. (TRANSCRIPT P11)
- "Databricks- and Microsoft-level security". (WEBSPEC L103)
- Module names Q Studio, Observatory, Knowledge Hub and Discovery module appear only in the video transcript. Capstone and Stanley are partly confirmed on the site. (TRANSCRIPT P4 to P13)
- "Contoso clients" in the transcript: unverified, do not reuse. (TRANSCRIPT P9)
- Anything from AI-INFRA: a NotebookLM draft with placeholders on page 15.
- "QBricks is a trademark ... (pending)". (OLD-OP slide 1)
- Everything in GTM: strictly confidential, including partner structure, target banks, competitor names and market figures.

### On the live site but with a weak or single basis

- "-90%: Cost per workload vs managed Spark": no basis line, and the same page says cost savings are not shown. (`EosEngine.tsx` L66, L98)
- "complex joins (60M × 15M rows) in less than a second": no basis. (`EosEngine.tsx` L228 to L229)
- "Est. compute cost 99% lower*": illustrative graphic, asterisk with no footnote. (`flowGraphics.tsx` L511)
- "1.81× Spark's speed": against an estimated Spark time. (`EosEngine.tsx` L98)
- "up to 85%": an engineering estimate, labelled as such. Fine if the label stays.
- "Cuts false positives, often by 30 to 60 percent": one line, resting on "the index and the slide only". (`src/app/solutions/data-products/data.ts` L13 to L17, L41)
- "60+ governed agents": a mock screen and the video. (`CommandCentre.tsx` L12; TRANSCRIPT P13)
- "100% auditable": a mock screen proof point. (`CommandCentre.tsx` L18)
- "structured and unstructured data": a mock screen and the video only.
- "Real-time": two uses, no number. (`FeaturesBento.tsx` L13; `UseCases.tsx` L17)
- "No cloud requirement" and "no cloud dependency": at odds with Azure benchmarks (D11).
- "A migration that once took 12 to 18 months becomes a matter of hours to days": no evidence. (`src/app/product/page.tsx` L114)
- Sustainability figures (-88% energy, 9×, -96% cost, 10 to 42 GW, 420 sites, ~115 Mt CO₂): Infinium's own model, "modelled scenarios, not predictions"; the 40% pipeline share is an internal working assumption; the ~300 pipelines totals still await David's confirmation. (`Sustainability.tsx` L48, L165; TRIAGE QB-030 to QB-032)
- Routing "roughly 70 percent" of workloads to EOS, "up to 90 percent": stated as typical, no evidence. (WP L176)
- "47-59 percent" and "roughly 80 percent": modelled against indices. (WP L149, L161)
- "1TB+" interactive query: a target. (WP L109)
- "€0" marginal cost of a query: a pricing statement tied to the fixed fee model, which conflicts with gain share (D12). (WP L111)
- Market figures with no named source (section 4).
- Cost calculator: live copy still shows bracket placeholders such as "[N]" and "[Y] weeks". (`CostLines.tsx` L13 to L37)
- Machine learning and agents pages: copy marked verbatim from David, 25 Oct 2026, with no other source behind the capabilities named (graph neural networks, prediction sets, QBricks API). (`src/app/product/machine-learning/page.tsx` L11; `src/app/product/agents/page.tsx` L11)
- The ODPS (Open Data Product Standard) specification: named only in the EOS ingest flow. (`IngestFlow.tsx` L357 to L360)

### The one-pager itself

- It is untracked collateral, not live site copy, and it does not name its author.
- "streaming data products" is its phrase alone (see section 3).
- Its benchmark footnote is shorter than the site's and omits the ingestion hardware (D14).
