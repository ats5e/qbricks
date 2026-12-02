# Product truth: facts from the current site (main checkout, read 2 Dec 2026)

Scope: every page under `src/app` and every component under `src/components` in the main checkout, except `resources/whitepapers/data.ts` and `resources/insights/data.ts`. Plus `Context/website-review-oct-2026/PROMPT.md` and `TRIAGE.md`.

Reading notes:
- All paths are relative to the repo root. "L" means line number in that file.
- Numbers are quoted as written. The only change: where the source writes a range with an en dash (for example ten to forty-two gigawatts), this file writes "to", because the brief bans en dashes. The EOS page figures contain no such ranges and are exact.
- The minus sign in figures such as −85% is the source's own character.
- Nothing here is inferred. Where a source looks like a draft, an illustration or dead code, the bullet says so.

---

## What goes in (sources, formats)

- QBricks takes data from "systems of record". (src/app/layout.tsx, L17; src/app/page.tsx, L15)
- Example systems of record shown in diagrams: Core Banking (Temenos, Flexcube), Payments (SWIFT, SEPA, Instant), Cards (Issuing, Processing), Treasury and Trading (Murex, Calypso), CRM and Onboarding (Salesforce, Dynamics). (src/components/diagrams/EcosystemDiagram.tsx, L38 to L42; src/components/diagrams/DataJourneyDiagram.tsx, L42 to L46; src/components/interactive/IngestFlow.tsx, L16 to L20; src/components/interactive/flowGraphics.tsx, L140 to L144)
- A second example set of sources: ERP (SAP, Oracle), CRM (Salesforce, Dynamics), Operational DB (Postgres, SQL Server), Event Streams (Kafka, CDC). (src/components/diagrams/DualFlowDiagram.tsx, L17 to L20)
- On the EOS page the stated input format is CSV: "Source systems hand over CSV." and "Raw, uncompressed CSV". (src/components/interactive/IngestFlow.tsx, L357; src/components/interactive/EosEngine.tsx, L30)
- Two routes in. Option 01, direct streaming: "system of record → QBricks, nothing in between". Option 02: data lands in a "Governed database" first ("Structured & unstructured data, unified"), then QBricks processes and governs it. (src/components/diagrams/DualFlowDiagram.tsx, L49 to L55, L80 to L81, L90 to L102)
- "either way, every record is processed and governed the same way." (src/components/diagrams/DualFlowDiagram.tsx, L55)
- Ingest is incremental: "Incremental change, streamed continuously". (src/components/diagrams/DualFlowDiagram.tsx, L24)
- "Real-time, change-focused updates underpinned by an Open Data Contract standard." (src/components/interactive/FeaturesBento.tsx, L13)
- In the workload routing picture the lakehouse stays the landing zone: "Data lands in the lakehouse. QBricks runs the workload." (src/app/product/page.tsx, L97 to L100; src/components/interactive/flowGraphics.tsx, L457)
- Migration example source: an Oracle database with tables Customers (CRM.CUSTOMER, 2.4M rows), Accounts (CORE.ACCOUNT, 6.1M rows), Transactions (CORE.TXN_HISTORY, 866M rows), Loans (LENDING.LOAN_BOOK, 1.2M rows), General ledger (FIN.GL_POSTING, 210M rows). This is an illustrative diagram, not a client record. (src/components/interactive/flowGraphics.tsx, L169 to L173, L216)
- The capability overview pages say QBricks connects to "core banking, payments, trading, risk and reference data" (Quantexa page adds KYC). (src/app/resources/qbricks-databricks/page.tsx, L54; src/app/resources/qbricks-quantexa/page.tsx, L55)
- Quantexa and Cloudera diagrams list inputs as Business Units (Retail, Investment, Corporate, Private & Wealth), Internal Data (Customers, Accounts, Transactions, Alerts / Cases), External Data (Corporate Reg, Watchlists, Bureau Data), Data Sourcing (Incremental, BU roll-out, Streaming CDC). (src/components/diagrams/QuantexaFlowDiagram.tsx, L21 to L24; src/components/diagrams/ClouderaFlowDiagram.tsx, L24 to L27)
- The agentic mesh diagram labels the input simply as "Data Assets". (src/components/interactive/Agentic.tsx, L38 to L39)
- The Command Centre mock says the agentic data mesh covers "structured and unstructured data". (src/components/interactive/CommandCentre.tsx, L12)

## What happens (what QBricks does to the data, step by step)

- Product page "How it works", five steps "from contract to audit trail": 1 Define ("Express data quality and ETL logic as owned, versioned Data Contracts."), 2 Compose ("Assemble contracts into discoverable Data Products the business can trust."), 3 Deploy ("Use a single file to deploy infrastructure and workloads in hours."), 4 Automate ("Agents handle metadata work while humans stay in control."), 5 Audit ("Track every decision, exception and lineage event end to end."). (src/app/product/page.tsx, L17 to L23, L69 to L73)
- Capability overview pages, four steps: Connect & fuse, Clean & validate, Enforce ODCS, Publish & deliver. "Four steps, one continuous flow, running on local compute, with a data contract enforced at every handoff." (src/app/resources/qbricks-databricks/page.tsx, L51 to L68; src/components/resources/CapabilityOverview.tsx, L216)
- Connect & fuse: "Connect to source systems ... and unify them into coherent datasets." (src/app/resources/qbricks-databricks/page.tsx, L53 to L54)
- Clean & validate: "Resolve inconsistencies and catch bad data at the door, before it can ever reach a report or a model." (src/app/resources/qbricks-databricks/page.tsx, L57 to L58)
- Enforce ODCS: "Every record is compared to the Open Data Contract Standard, structure, semantics, quality and ownership, guaranteed." (src/app/resources/qbricks-databricks/page.tsx, L61 to L62)
- Publish & deliver: "Materialise streaming views as versioned data products and register them in Unity Catalog, or deliver to your own database." (src/app/resources/qbricks-databricks/page.tsx, L65 to L66)
- EOS page ingest flow, three stages: Ingest, Build data product, Publish. (src/components/interactive/IngestFlow.tsx, L40)
- EOS page ingest flow in one sentence: "Source systems hand over CSV. QBricks ingests it at 50.6 s per TB, builds the SQL pipeline in 14.5 s, generates the ODCS data contract, and publishes a governed data product with an ODPS (Open Data Product Standard) specification, to the lakehouse or to the data science team." (src/components/interactive/IngestFlow.tsx, L357 to L360)
- After ingestion, "Changes managed with materialised views once ingested". (src/components/interactive/IngestFlow.tsx, L462 to L463)
- Migration graphic, four steps: 01 Profile & ingest (incremental CDC), 02 Generate data contract (ODCS), 03 Govern & validate (human in the loop), 04 Publish data product (open format). (src/components/interactive/flowGraphics.tsx, L177 to L180)
- Migration in words: "Profile and ingest incrementally, generate the Open Data Contract Standard contract, validate with a human in the loop and publish in open formats." (src/app/product/page.tsx, L114)
- Two routes diagram, what QBricks does inside ("Processes & governs the data"): Ingest; Data Contract ("Every record matched to the ODCS"); Governance ("Compared in Unity Catalog, auditable"); Human in the loop ("Approve before & after, always"); Agentic metadata ("Learns & improves, isolated from the lake"). (src/components/diagrams/DualFlowDiagram.tsx, L24 to L28, L121)
- QBricks builds pipelines automatically from data contracts and runs them on EOS: "QBricks builds them for you from data contracts and runs them on EOS, at a fraction of the compute." (src/components/interactive/Hero.tsx, L96)
- "QBricks automates the data management process by creating data contracts, performing complex pipeline builds and joins and providing data products that can be used either in existing data management platforms or in an organisation's local database." (src/components/interactive/Agentic.tsx, L97)
- Governance is enforced at ingestion: "enforces governance at the point of ingestion, so the data landing in your lakehouse or database is already trusted, governed and AI ready." (src/components/interactive/FeaturesBento.tsx, L87)
- "Every record is checked against an Open Data Contract Standard contract. Fully auditable, with a human in the loop." (src/components/interactive/EosEngine.tsx, L91)
- "Records are compared digitally to your governance framework." (src/components/interactive/FeaturesBento.tsx, L25)
- Workload routing: "QBricks routes each workload to the EOS engine on one right-sized node, then returns governed data products to the landing zone for downstream consumption and to data scientists through the Python SDK." (src/app/product/page.tsx, L100)
- The routing graphic shows two options. Option 01 "QBricks routing": share of workloads 70%, latency "Lower", est. compute cost "99% lower*", on "EOS SQL ENGINE · NON-SPARK". Option 02 "Lakehouse routing", labelled FALLBACK: share of workloads 30%, "Spark clusters inside the lakehouse. Memory-heavy, metered per step." Routing reasons shown: small scan, simple aggregate, large join, streaming / ML. This is an illustrative graphic; the asterisk on 99% has no footnote in this graphic. (src/components/interactive/flowGraphics.tsx, L445 to L448, L468, L508 to L537)
- Agents do metadata work with human approval: "Governed Agentic Mesh. Learns, recommends and executes with human approval and full lineage." "Always auditable". (src/components/interactive/Agentic.tsx, L48 to L52)
- "Agents improve metadata over time and stay isolated from the data lake." (src/components/interactive/FeaturesBento.tsx, L31)
- Deployment: "Single-file deployment turns complex infrastructure and workloads into a controlled, repeatable process." (src/components/interactive/Metrics.tsx, L9)
- Cost calculator's description of the mechanism: "Metadata-driven rules detect and resolve exceptions continuously and automatically. Quality is enforced at source, not after." and "Quality logic is expressed once as metadata and applied via SQL push-down." (src/app/resources/cost-calculator/CostLines.tsx, L14, L22)
- For data products in financial services: "QBricks contracts, reconciles, versions and proves them; your engines, platforms and models stay where they are." (src/app/solutions/data-products/page.tsx, L136)
- pKYC use case: "Real-time streaming picks up every owner, sanctions and transaction change as it lands, checks it against ODCS data contracts and recomputes only the customers affected, with no data leaving your platform." (src/components/interactive/UseCases.tsx, L17)

## What comes out

- Governed, AI-ready "data products". "QBricks turns systems of record into governed, AI-ready data products in hours." (src/app/layout.tsx, L17)
- The agentic mesh diagram labels the outputs as "Data Contracts" and "Data Products", on a base of four guarantees: Governed, Auditable, Lineage, Ontologies. (src/components/interactive/Agentic.tsx, L7 to L8)
- Data products are delivered in open formats: "delivering governed, portable data products in open formats." (src/components/interactive/Integrations.tsx, L59)
- To the lakehouse: "Iceberg or Delta table, contract published", with pills Databricks, Fabric, Snowflake, Oracle. (src/components/interactive/IngestFlow.tsx, L527 to L538)
- To data scientists: the QBricks Python SDK. Example code shown: `import qbricks`, `dp = qbricks.product("payments_settled")`, `df = dp.to_pandas()`. Caption: "No hand-built pipeline". (src/components/interactive/IngestFlow.tsx, L42, L546 to L553)
- "Data science teams connect with a few lines of Python and pull governed data products in seconds, with no hand-built pipeline and no wait on engineering." (src/components/interactive/EosEngine.tsx, L92)
- Each data product carries an ODCS data contract and an ODPS (Open Data Product Standard) specification. Example product card: "payments_settled · v1.0", Source "Payments · SWIFT · SEPA", Rows "866 M", "Product spec · ODPS Attached ✓", Owner "Jon Smith", Freshness SLA "As defined by the organisation". The card is an illustration. (src/components/interactive/IngestFlow.tsx, L23 to L28, L508 to L511)
- Per platform: Databricks gets products registered in Unity Catalog as "open Delta and Iceberg tables"; Fabric gets "open Delta Parquet straight into OneLake", "read instantly by Power BI in Direct Lake mode"; Snowflake gets "Iceberg tables, or ... native tables via SQL push-down"; Cloudera gets "open Apache Iceberg tables ... registered through Apache Polaris"; Quantexa gets products "field-mapped to the Quantexa data model"; Alteryx gets products landed in "warehouse tables, databases or files" its workflows read. (src/app/resources/qbricks-databricks/page.tsx, L100; src/app/resources/qbricks-fabric/page.tsx, L66, L100; src/app/resources/qbricks-snowflake/page.tsx, L66; src/app/resources/qbricks-cloudera/page.tsx, L101; src/app/resources/qbricks-quantexa/page.tsx, L67; src/app/resources/qbricks-alteryx/page.tsx, L100)
- Oracle: "Deliver governed data products to your own on-premise Oracle database, with no cloud requirement." (src/components/interactive/Integrations.tsx, L12)
- Migration graphic example outputs: Customer 360, Account master, Transaction ledger, Loan book, General ledger, each tagged ODCS and Lineage, in "Iceberg · Parquet". Illustrative. (src/components/interactive/flowGraphics.tsx, L184 to L188, L251 to L257)
- Lineage and knowledge graph: "See hierarchy, linkages and complex relationships, with ontologies and full data lineage. Drill into any data product to see the joins and tables behind it." (src/components/interactive/FeaturesBento.tsx, L37)
- Audit evidence: "Before-and-after files and auditable outputs." (src/components/interactive/FeaturesBento.tsx, L43)
- "Every transformation, agent action and exception can be tracked and viewed by Risk, Compliance and Internal Audit." (src/components/interactive/Metrics.tsx, L8)
- A product UI called "Data Command Centre" (badge "Capstone") is shown as an illustration, with five areas: Data sprawl detection, Data Lineage, Data Ontologies, Data Insights, Agentic data mesh ("60+ governed agents across structured and unstructured data"), plus "Catalogue of Catalogues". The tiles "Contracts 42", "Agents 60+", "Records 5M" are mock UI values. (src/components/interactive/CommandCentre.tsx, L8 to L12, L39 to L41, L84, L131 to L141)
- Machine learning outputs: models built into EOS (classification, regression, graph neural networks) with "prediction sets that tell you how confident each answer is"; models built from a SQL query; governed data pulled into the customer's own models through the Python SDK. Copy marked verbatim from David, 25 Oct 2026. (src/app/product/machine-learning/page.tsx, L11, L22 to L46)
- Agent outputs: the "QBricks Agentic Crew, led by Stanley"; customer-built agents; and the "QBricks API" for agents on other platforms. Copy marked verbatim from David, 25 Oct 2026. (src/app/product/agents/page.tsx, L11, L22 to L46)
- Sample financial-services data products (three per use case), for example Critical data element register, Reporting input set, Incident classification, Monitored transaction set, Alert feature vector, Tuning evidence pack, Affordability assessment, Obligor signal panel, Stage allocation, Customer golden record, Permitted-use flag, Propensity score, Instrument golden copy, End-of-day price, Entity hierarchy. (src/app/solutions/data-products/data.ts, L29 to L33, L49 to L53, L65 to L69, L81 to L85, L97 to L101)

## What it replaces or sits beside (works-with platforms)

- Standard works-with line: "Works with Databricks, Microsoft Fabric, Snowflake or your own database." (src/app/layout.tsx, L17)
- The mechanism named is SQL push-down: "QBricks interfaces with Databricks, Microsoft Fabric, Snowflake or your own database via SQL push-down". (src/components/interactive/Integrations.tsx, L59)
- "The Open Data Contract Standard (ODCS) sits at the core." (src/components/interactive/Integrations.tsx, L62)
- Logo strip on the homepage and Integrations page: Databricks, Microsoft Fabric, Snowflake, Cloudera, Oracle, Alteryx. (src/components/interactive/Integrations.tsx, L8 to L13)
- Capability overview pages exist for six partners: Databricks, Microsoft Fabric, Snowflake, Quantexa, Cloudera, Alteryx. (src/app/resources/page.tsx, L17 to L53)
- "QBricks sits upstream of Databricks, Microsoft Fabric, Snowflake, Quantexa, Cloudera and Alteryx, delivering contract-enforced data products, in open formats, straight into the platform you already run." (src/components/interactive/PlatformSpotlights.tsx, L135)
- It does not replace the platform: "QBricks doesn't replace any part of your platform. It sits upstream of it, a clean division of labour across the data lifecycle". (src/app/resources/qbricks-databricks/page.tsx, L75)
- Division of labour, QBricks handles: "Connecting to Systems of Record and creating governed data contracts to the ODCS format", "Cleaning, validation and ODCS enforcement", "Data products, lineage and agentic metadata", "Local, low-cost compute". Labelled "Upstream, production"; the partner is "Downstream, consumption". (src/app/resources/qbricks-databricks/page.tsx, L76 to L81; src/components/resources/CapabilityOverview.tsx, L270, L281)
- Databricks handles: lakehouse hosting and cataloging, BI and SQL warehousing (DBSQL), large-scale engineering and streaming, ML and generative AI (Mosaic AI). (src/app/resources/qbricks-databricks/page.tsx, L83 to L88)
- "Your Databricks compute stays free for what it's for: analytics, ML and AI." Same pattern for Fabric capacity, Snowflake credits, Cloudera and Quantexa compute. (src/app/resources/qbricks-databricks/page.tsx, L70; src/app/resources/qbricks-fabric/page.tsx, L70; src/app/resources/qbricks-snowflake/page.tsx, L70)
- "Your lakehouse stays the governed landing zone." (src/app/product/page.tsx, L100)
- "QBricks sits underneath the tools and programmes organisations already run: the governed metadata foundation that makes AI, analytics and regulatory reporting trustworthy." (src/app/why-qbricks/page.tsx, L35)
- What it replaces in the way of working (homepage "What changes with QBricks", Today → With QBricks): "Thousands of ungoverned notebooks" → "Data governance enforced (ODCS). No notebooks"; "Teams of data engineers" → "Small engineering team (at set-up)"; "Lengthy pipeline build and deployment time-lines" → "Streaming data, automated pipeline builds, materialised views"; "AI required data locked at the Bronze layer" → "AI ready data available in hours not years"; "On-going compute costs" → "Low compute costs. No cloud requirement". (src/components/interactive/BeforeAfter.tsx, L9 to L13)
- Why QBricks "Today" diagram: two current approaches, "The manual layer: Excel and large teams of data professionals and analysts" or "the engineering layer: Hand-built pipelines on Databricks, Microsoft Fabric or Snowflake." Both "take months or years". (src/components/diagrams/DataJourneyDiagram.tsx, L73 to L91)
- On EOS specifically, the engine is positioned against Spark: "Streaming data. No Spark. Low compute." and "SQL prompts replace hand-built pipelines. Single node." (src/components/interactive/EosEngine.tsx, L117, L221)
- For financial-services engines: "Your reporting platform and risk engines stay as they are." "Your decision, rating and ECL engines keep their methods". (src/app/solutions/data-products/data.ts, L27, L63)
- For ML: "QBricks does not ask you to replace them" (the customer's own models). (src/app/product/machine-learning/page.tsx, L46)
- For agents: "QBricks is the governed layer between your systems of record and the agents that speak for you." The page names Wonderful as an example of a third-party agentic platform. (src/app/product/agents/page.tsx, L46)
- Quantexa is described as a partner: "client data is resolved by our partner, Quantexa". (src/app/solutions/data-products/data.ts, L79, L82)
- Ecosystem diagram, downstream consumption lanes with example tools: BI & Analytics (Power BI, Tableau, Qlik, Looker); AI & ML Serving (Mosaic AI, MLflow, Azure ML, Vector stores); Operational Activation (Hightouch, Census, Kafka, Low-latency stores); Regulatory & Decisioning (Quantexa); Governance & Observability (Collibra, Alation, Purview, Monte Carlo). Lakehouse chips: Databricks, Microsoft Fabric, Snowflake, Cloudera. (src/components/diagrams/EcosystemDiagram.tsx, L46 to L50, L114)
- Cloudera diagram shows Cloudera modules downstream (Data in Motion, Data Engineering, Data Warehouse, Machine Learning, Operational DB, SDX Governance) and an "Oracle Lakehouse" after that. (src/components/diagrams/ClouderaFlowDiagram.tsx, L31 to L36, L129 to L131)
- Quantexa diagram shows downstream case tools "camunda · pega · appian · agent & LLM agnostic". (src/components/diagrams/QuantexaFlowDiagram.tsx, L117)
- "QBricks is cloud-agnostic, delivering in open, portable formats." (src/app/resources/page.tsx, L59)

## The engine (EOS)

- EOS is the SQL engine that powers QBricks: "EOS powers QBricks." (src/components/interactive/EosEngine.tsx, L113)
- "Built on Apache DataFusion, Arrow-native streaming and Vortex, EOS represents the next generation of SQL engines. It runs an organisation's entire pipeline estate at lightning speed and with minimal compute cost." (src/components/interactive/EosEngine.tsx, L113)
- Tagline on the EOS page: "Streaming data. No Spark. Low compute." (src/components/interactive/EosEngine.tsx, L117)
- 01 Forked, not wrapped: "A hardened fork of Apache DataFusion, a proven vectorised query core, tuned for the single-node execution path that managed Spark can't take." (src/components/interactive/EosEngine.tsx, L86)
- 02 Arrow-native streaming: "Data moves through the engine as Arrow from end to end, with no serialisation between stages. Incremental changes are streamed as they land." (src/components/interactive/EosEngine.tsx, L87)
- 03 Vortex columnar format: "State-of-the-art compression means the engine can filter and compute directly on compressed data." (src/components/interactive/EosEngine.tsx, L88)
- 04 Built with Rust: "Compiled, memory-safe and free of garbage collection. No JVM and no pauses mean predictable low latency with a fraction of the memory footprint." (src/components/interactive/EosEngine.tsx, L89)
- 05 Capped compute cost: "The whole pipeline estate runs on one right-sized VM as a single committed line item. Compression also shrinks your lakehouse storage bill." (src/components/interactive/EosEngine.tsx, L90)
- 06 Governed by design: see "What happens". (src/components/interactive/EosEngine.tsx, L91)
- 07 Python SDK: see "What comes out". (src/components/interactive/EosEngine.tsx, L92)
- 08 Best-in-class ingestion and 09 Best-in-class pipeline builds: see "Proven numbers". 09 adds "Uses managed tables to deliver incremental changes." (src/components/interactive/EosEngine.tsx, L93 to L94)
- "The distributed tax": "Spark splits your data up, runs it in parallel and recompiles it, and you pay for all of that before a single row is processed." "EOS removes the coordination layer." (src/components/interactive/EosEngine.tsx, L219 to L229)
- "Today with Spark" (Distributed cluster · memory-heavy): Executor & driver compute is "the work"; Shuffle, serialisation, replication; Idle and autoscale headroom; Orchestration and per-step minimums; Cross-service data movement are each "coordination tax". (src/components/interactive/EosEngine.tsx, L70 to L76, L247 to L248)
- "With EOS" (One right-sized VM node): The work itself "remains"; Shuffle, replication, serialisation "removed"; Idle headroom, minimums, transfers "removed"; Compute per migrated workload "−85%". (src/components/interactive/EosEngine.tsx, L78 to L83, L263 to L264)
- "Every Spark billing unit comes with a fixed 16 GB of DRAM. Memory prices are rising fast, so you're locked into a rising market." (src/components/interactive/EosEngine.tsx, L258)
- "Insulate your organisation from rising compute costs, memory shortages and environmental and geopolitical impact." "One committed line item, forecastable to the euro." (src/components/interactive/EosEngine.tsx, L273, L276)
- Homepage: "Powered by EOS, designed to reduce unnecessary decoding, data movement and join processing." (src/components/interactive/Hero.tsx, L63 to L67)
- Product page: "The EOS engine avoids unnecessary work so difficult queries finish sooner; local compute gets more useful analytics from your infrastructure". (src/app/product/page.tsx, L55)
- ML models are "built directly into EOS, the QBricks SQL engine". (src/app/product/machine-learning/page.tsx, L28)
- Capability pages describe the engine variously as "a local compute engine", "a local Rust engine" (Quantexa) and "a local DataFusion engine" (Cloudera), "enterprise scale on a single node, with no cluster to stand up and no cloud dependency." (src/app/resources/qbricks-databricks/page.tsx, L32; src/app/resources/qbricks-quantexa/page.tsx, L33; src/app/resources/qbricks-cloudera/page.tsx, L33)
- "Local compute, desktop or in a containerised app. A lightweight Rust engine." (src/app/resources/cost-calculator/CostLines.tsx, L30)
- "enterprise scale on your desktop or container app." (src/components/interactive/FeaturesBento.tsx, L19)
- Source note in the code: the EOS page copy "follows David's revised EOS page (28 Sept 2026)", ingestion figures follow "the Ingest Performance Report v3.2 (per TB, 29 Sept 2026), per David on 5 Oct 2026", and "Query card and TPC footnote per David, 21 Oct 2026; query figures from his 'EOS vs Spark' slide (25 Oct 2026)". (src/components/interactive/EosEngine.tsx, L9 to L10, L18)
- The ingest flow animation was "Rebuilt from David's 'QBricks Ingest Flow' board (October 2026)". (src/components/interactive/IngestFlow.tsx, L9)

## Cost and savings

- Homepage headline: "Significantly reduce your compute costs." (src/components/interactive/Hero.tsx, L55)
- "at a fraction of the compute." (src/components/interactive/Hero.tsx, L96)
- EOS page: −85% "Compute per migrated workload"; −90% "Cost per workload vs managed Spark"; "1 VM: 32 vCPU / 64 GiB, ≈ $31/day, replaces the cluster (for pipelines)". Full conditions under "Proven numbers". (src/components/interactive/EosEngine.tsx, L64 to L68)
- "Compute reduction: QBricks engineering estimate, up to 85%". (src/components/interactive/EosEngine.tsx, L98)
- Commercial model: "Cost savings are subject to the QBricks gain share and aren't shown here." (src/components/interactive/EosEngine.tsx, L98)
- Calculator: "Savings shown are gross." "Gains are subject to a gain share model." (src/app/resources/cost-calculator/Calculator.tsx, L261 to L262)
- "Far less cloud compute." "Cloud data platforms meter every cluster, credit and capacity unit, billing for your compute usage whether queries are running or not. QBricks leverages the local compute you already own, delivering blazing fast compute speed with very low cloud overhead. Minimal cloud compute. Major AI acceleration." (src/components/interactive/ComputeCost.tsx, L19, L29)
- "Compression also shrinks your lakehouse storage bill." (src/components/interactive/EosEngine.tsx, L90)
- Cost calculator page is labelled "Illustrative cost calculator", and states "These numbers are indicative and illustrative only. Actual results may vary depending on a client's individual environment." (src/app/resources/cost-calculator/page.tsx, L24, L32)
- Four cost lines QBricks claims to take cost out of: 01 "Optimise & re-allocate the data remediation team"; 02 "Pipeline build & engineering"; 03 "Build & processing compute"; 04 "Ongoing compute & maintenance". (src/app/resources/cost-calculator/CostLines.tsx, L11, L19, L27, L35)
- Cost line text uses unfilled placeholders, for example "Headcount falls from [N] to [n] FTE", "Build drops to [Y] weeks", "[N] FTE at €[loaded cost / FTE]". These are template brackets shown on the live page. (src/app/resources/cost-calculator/CostLines.tsx, L13 to L14, L21 to L22, L29, L37)
- Calculator default inputs (illustrative, user-adjustable, not claims): FTE today 30, FTE with QBricks 1, loaded cost per FTE €220,000; person-weeks today 40, with QBricks 8, contractor day rate €1,000, annual maintenance avoided €120,000; runs per year 900, cost per run €600, share removed by push-down 90%; run and maintain today €300,000, with QBricks €30,000. (src/app/resources/cost-calculator/Calculator.tsx, L64 to L78)
- Calculator footer: "Indicative figures only, pending your measured baseline. Not commercial or financial advice." (src/app/resources/cost-calculator/Calculator.tsx, L284)
- Calculator headline: "Re-allocate your data remediation team to more rewarding activities". (src/app/resources/cost-calculator/page.tsx, L26)
- Homepage proof band (figures from the white papers, about the market, not about QBricks): "$650B of annual revenue, in perpetuity, required for a 10% return on the AI infrastructure buildout, per J.P. Morgan analysts."; "100× the compute a reasoning model can need over single-shot inference, while most 'AI spend' still feeds data preparation."; "2× the cost of every data fabric capacity upgrade step, a blunt instrument for what is usually one inefficient pipeline." (src/components/interactive/ProofBand.tsx, L10 to L27)
- Homepage problem statement: "MIT NANDA's 2025 report, The GenAI Divide: State of AI in Business, found that around 95% of enterprise generative AI pilots delivered no measurable return. The models were not the problem: the pilots never fitted the way the business works. In our experience, the first thing that does not fit is the data underneath." (src/components/interactive/Metrics.tsx, L37)
- Migration time: "A migration that once took 12 to 18 months becomes a matter of hours to days." (src/app/product/page.tsx, L114; graphic labels in src/components/interactive/flowGraphics.tsx, L260 to L267)
- AML data product one-liner: "Cuts false positives, often by 30 to 60 percent, and analyst effort; enables perpetual KYC." (src/app/solutions/data-products/data.ts, L41)
- Sustainability page headline stats: −88% "Energy per year, same pipeline"; 9× "Smaller provisioned compute"; 40% "Of the data-centre estate is pipeline compute (our working assumption), the layer QBricks addresses"; −96% "Annual platform cost, same workload". (src/components/interactive/Sustainability.tsx, L15 to L18)
- Sustainability worked example ("A bank's FCRM pipeline, 3 runs a day, 1,095 runs a year, on a single QBricks node versus a provisioned cloud warehouse"), QBricks single node vs cloud warehouse on-demand: Provisioned compute "1 VM · 32 vCPU / 64 GiB" vs "≈ 280 vCPU-equivalent" (9× smaller); Power at the wall "~0.29 kW" vs "~2.3 kW" (−87%); Energy per year "~2.5 MWh" vs "~20.2 MWh" (−88%); CO₂ per year "~0.9 tCO₂e" vs "~7.5 tCO₂e" (−6.6 t); Annual platform cost "$7,300" vs "$196,224" (−96%). (src/components/interactive/Sustainability.tsx, L22 to L26, L125)
- "6.6 tCO₂e a year is roughly 1.4 passenger cars, for one pipeline. A typical tier-2 bank runs ~300 of them: ~5.3 GWh and ~2,000 tCO₂e avoided every year." (src/components/interactive/Sustainability.tsx, L152)
- "Data preparation and pipelines ... account for roughly 40% of today's data-centre compute estate. That is our impact model's working assumption, not an external figure, and we stress-test it at 20 to 30%. QBricks removes up to 85% of that layer's compute for every workload that migrates." (src/components/interactive/Sustainability.tsx, L165)
- Scale scenarios: "10 to 42 GW off the 2030 global demand curve, depending on adoption, up to a fifth of forecast capacity."; "420 sites: 100 MW data centres that never need to be built in the full-potential case, 105 even in a cautious forecast."; "~115 Mt CO₂ avoided per year in that case, more than Belgium's annual emissions, plus ~260 TWh of electricity and ~130 bn litres of cooling water." (src/components/interactive/Sustainability.tsx, L30 to L43)
- Sustainability basis: "Infinium QBricks impact model, Aug 2026, modelled scenarios, not predictions. Worked example: illustrative energy model, provisioned capacity × 8,760 h; QBricks on Azure D32als_v6, ~7.5 W/vCPU incl. server overhead, PUE 1.2; warehouse ≈ 560 slots (~0.5 vCPU-eq/slot), PUE 1.1; grid average 0.37 kg CO₂/kWh. Pipeline share of estate: working assumption 40%, stress-tested at 20 to 30%; internal estimate, not externally sourced. Cost savings are subject to the QBricks gain share, not shown here." (src/components/interactive/Sustainability.tsx, L48)

## Proven numbers and benchmarks (exact figures, units, conditions)

These are the CEO's numbers on the EOS page. Keep them intact, with their labels and conditions.

### Hero stat cards (src/components/interactive/EosEngine.tsx, L19 to L23)

- Ingestion: "50.6 s", detail "per TB of raw CSV · €0.48 compute per TB". (L20)
- Complex pipeline builds: "14.5 s", detail "866M records · full 22-query TPC-H suite*". (L21)
- Query: "266.7 s", detail "1.81× Spark's speed · all 99 TPC-DS queries at 1 TB*". (L22)
- Footnote to the asterisks: "* Workloads derived from the TPC-H and TPC-DS benchmarks. Results are not audited and are not comparable to published TPC-H or TPC-DS results." (L138)
- "Benchmarked against recognised industry standards · Results available on request". (L142 to L144)
- "From system of record to data product, available for consumption via a Python SDK, in minutes." (L149 to L150)

### Benchmark card 01, Ingestion, tag "CSV at scale" (L26 to L37)

- Title: "1 TB of CSV ingested every 50.6 seconds. €0.48 compute per TB". (L29)
- Text: "Raw, uncompressed CSV turned into governed, query-ready data at 71 TB an hour. Measured on a 12.08 TB run of 86.6 BN records, with every table validated." (L30)
- Range bar: "0.0s" to "50.6s per TB". (L31)
- Facts: "12.08 TB: Raw CSV, one run"; "86.6 BN: Records"; "€0.48: Compute per TB". (L33 to L35)

### Benchmark card 02, Complex pipeline builds, tag "TPC-H SF100" (L38 to L49)

- Title: "866M records through the full TPC-H suite in 14.5 seconds". (L41)
- Text: "TPC-H is the industry-standard analytics benchmark: one retail schema and 22 fixed queries of joins, aggregations and sub-queries. There's no network shuffle or cluster tuning to hide behind, so the result shows pure engine efficiency." (L42)
- Range bar: "0.0s" to "14.5s". (L43)
- Facts: "22: Queries, fixed by spec"; "8: Tables, ~100 GB"; "1 VM: No cluster, no tuning". (L45 to L47)

### Benchmark card 03, Query, tag "TPC-DS 1 TB" (L50 to L61)

- Title: "All 99 TPC-DS queries in 266.7 seconds, 1.81× Spark's speed". (L53)
- Text: "TPC-DS is the industry-standard decision-support benchmark: 99 complex queries of joins, aggregations and sub-queries. EOS finishes the full suite in just over half of Spark's estimated time (0.55×), 81% faster. Compiled Rust and no JVM mean less compute on every query." (L54)
- Range bar: "0.0s" to "266.7s". (L55)
- Facts: "99: Queries, best of two"; "1.81×: Spark's speed"; "9.5%: Gain from table statistics". (L57 to L59)

### Node stats, "The distributed tax" section (L64 to L68, L228 to L229)

- "−85%: Compute per migrated workload". (L65)
- "−90%: Cost per workload vs managed Spark". (L66)
- "1 VM: 32 vCPU / 64 GiB, ≈ $31/day, replaces the cluster (for pipelines)". (L67)
- "Achieve large scale, complex joins (60M × 15M rows) in less than a second." No basis line is given for this figure in the footnote. (L228 to L229)
- "Every Spark billing unit comes with a fixed 16 GB of DRAM." (L258)

### Feature cards that repeat figures (L93 to L94)

- 08: "1 TB of raw CSV landed every 50.6 seconds, at €0.48 compute per TB. 86.6 BN records validated in a single 12 TB run." (L93)
- 09: "Complex, multi-join pipelines over 866M records built in 14.5 seconds across the full TPC-H suite." (L94)

### Basis footnote, verbatim (L97 to L98)

- "Ingestion: 12.08 TB TPC-H-derived CSV (SF10000), 86.6 BN records in 610.8s on nine Azure D64ds_v5 workers (576 vCPU), so 50.6s and €0.48 timed compute per TB; 8/8 tables validated; single run, 29 Sept 2026 · Pipeline builds: TPC-H SF100 (~866M rows total, lineitem ~600M), 22 queries, single Azure D32als_v6 (32 vCPU / 64 GiB), pay-as-you-go ≈ $31/day at the $1.286/hr US baseline · Query: 99 TPC-DS-derived statements at 1 TB, EOS with table statistics, best of two runs, 266.7s; the Spark time (≈483.6s) is an estimate, not a measured run · Compute reduction: QBricks engineering estimate, up to 85% · Cost savings are subject to the QBricks gain share and aren't shown here."

### Conditions to carry with each figure (all from the basis footnote, L98)

- 50.6 s per TB and €0.48 per TB: ingestion of TPC-H-derived CSV at SF10000, 12.08 TB, 86.6 BN records in 610.8s, on nine Azure D64ds_v5 workers (576 vCPU), 8/8 tables validated, a single run on 29 Sept 2026. The €0.48 is "timed compute".
- 14.5 s: TPC-H SF100, ~866M rows total (lineitem ~600M), 22 queries, on a single Azure D32als_v6 (32 vCPU / 64 GiB).
- ≈ $31/day: pay-as-you-go, at the $1.286/hr US baseline, for that single D32als_v6.
- 266.7 s: 99 TPC-DS-derived statements at 1 TB, EOS with table statistics, best of two runs.
- 1.81× Spark: the Spark time (≈483.6s) "is an estimate, not a measured run".
- −85% compute: "QBricks engineering estimate, up to 85%".
- All TPC results: "not audited and are not comparable to published TPC-H or TPC-DS results". (L138)

### The same figures in the ingest flow animation (src/components/interactive/IngestFlow.tsx)

- Measured tiles, "Ingestion, per TB of CSV": "50.6 s / TB, Ingestion time"; "71.2 TB / hour, Sustained throughput"; "7.17 B rows / TB, Rows ingested"; "€0.48 per TB, Timed ingest compute". (L32 to L35, L556)
- Measured tiles, "SQL pipeline build": "14.5 seconds, SQL pipeline build time"; "866 M rows, Rows built by pipeline". (L36 to L37, L557)
- Underlying constants: ingestS 50.56, rowsB 7.168, tph 71.2, cost 0.48, landTB 12.08, pipeS 14.5, pipeRowsM 866. (L48)
- Landing node: "CSV · 86.6 B rows"; caption "Extracting 12.08 TB of CSV from source". (L461, L383)
- Animation speed captions: "Ingest clock runs at 6.5× real time"; "Pipeline clock runs at 4.1× real time". (L263 to L264)
- SQL pipeline build panel shows "Infra: Virtual machine". (L501 to L502)
- Accessible description: "QBricks ingests one terabyte in 50.6 seconds at 71.2 TB per hour for 0.48 euros of compute, then builds a SQL pipeline in 14.5 seconds producing 866 million rows". (L399)

### The same figures elsewhere

- EOS page meta description: "1 TB of CSV ingested every 50.6 seconds at €0.48 compute per TB, and 866M records through the full TPC-H suite in 14.5s on one right-sized VM." The page title here is "EOS Engine". (src/app/eos/page.tsx, L5 to L7)
- Review prompt confirms "automated pipeline builds" and "Complex pipeline builds 14.5 s" were already on the site in October. (Context/website-review-oct-2026/PROMPT.md, L27)

### Other numbers on the site (not EOS benchmarks)

- "60+ governed agents across structured and unstructured data". (src/components/interactive/CommandCentre.tsx, L12)
- "100% auditable" (proof point in the Command Centre mock). (src/components/interactive/CommandCentre.tsx, L18)
- "Est. compute cost 99% lower*" and "Share of workloads 70%" vs 30% in the workload routing graphic on the Product page. Estimates in an illustrative graphic. (src/components/interactive/flowGraphics.tsx, L468, L511, L537)
- Regulatory dates and thresholds quoted: "The EU AML Regulation applies from 10 July 2027"; "FRTB from 1 January 2027"; "the output floor, which reaches 72.5% in 2030". (src/components/interactive/UseCases.tsx, L16; src/app/solutions/data-products/data.ts, L27)
- Unused component, not shown on any page: `PipelineGraphic` carries "10TRN records · 90 min, ingested end-to-end, single node", "TPC-H SF100 · 14.5 s, benchmarked end-to-end", "Est. 99% lower* vs lakehouse compute" and the note "*Est. 99% compute-cost saving exc. gain share". It also lists platforms BigQuery, Databricks, Fabric, Glue, Snowflake. Treat as stale: it is not imported by any page. (src/components/interactive/flowGraphics.tsx, L293 to L298, L313, L426 to L427)

## Who it is for and use cases

- Six solutions, labelled the same across hero, cards and footer: pKYC / AMLR, AML, KYC, Fraud & financial crime, Contextual MDM, Credit & ESG risk. (src/app/solutions/page.tsx, L25; src/components/layout/Footer.tsx, L25 to L30)
- Solutions headline: "Governed data products for the use cases that matter." "One foundation. Six ways it pays back." (src/app/solutions/page.tsx, L22; src/components/interactive/UseCases.tsx, L83)
- pKYC / AMLR outcome: "Reviews triggered by risk, not the calendar, on current, traceable data." (src/components/interactive/UseCases.tsx, L18)
- AML outcome: "Fewer false positives, defensible investigations and lower cost." (src/components/interactive/UseCases.tsx, L29)
- KYC outcome: "Faster onboarding, a reliable single view and a clean audit trail." (src/components/interactive/UseCases.tsx, L39)
- Fraud outcome: "Stronger detection, fewer false positives and a clear audit trail." Help text: "Ontologies and knowledge graphs interconnect data; embedded trust scoring sharpens entity resolution." (src/components/interactive/UseCases.tsx, L48 to L49)
- Contextual MDM outcome: "Customer intelligence and cross-sell built on a single view you can trust." (src/components/interactive/UseCases.tsx, L60)
- Credit & ESG risk outcome: "Defensible risk models and reporting, with the audit trail built in." (src/components/interactive/UseCases.tsx, L71)
- Five banking use cases with data products ("The Top 5"), each with a value tag: 01 Risk data and regulatory reporting (Regulatory; BCBS 239 · COREP and FINREP · FRTB · DORA); 02 AML transaction monitoring (Cost reduction); 03 Credit risk and lending decisions (Loss and capital; Early warning · IFRS 9 ECL · origination); 04 Customer 360 and next best action (Revenue); 05 Reference and market data (Cost and operations; Security master · pricing · LEI hierarchies). (src/app/solutions/data-products/data.ts, L20 to L24, L37 to L40, L57 to L60, L73 to L76, L89 to L92)
- Source note: order, titles, scopes, one-liners and value tags "follow David's 'Beyond KYC: five data products, ranked by value' slide (Oct 2026)". "Use case 02 has no paper yet: its copy rests on the index and the slide only." (src/app/solutions/data-products/data.ts, L13 to L17)
- "Five use cases. One data foundation." "QBricks builds the data products once, and every engine, model and report reuses them." (src/app/solutions/data-products/page.tsx, L30 to L32)
- "On the watch list: ESG data for CSRD and SFDR." (src/app/solutions/data-products/page.tsx, L65)
- Industry focus in the copy is financial services: "Data products for financial services", "banks", "a bank or insurer", "wholesale-banking volumes". (src/app/solutions/data-products/page.tsx, L9; src/app/product/agents/page.tsx, L28; src/app/resources/qbricks-databricks/page.tsx, L70)
- The About page widens it: "Built for every organisation. Designed for the realities of data-driven organisations: AI ambition, governance and trust in every data decision." and "Built for regulated data". (src/app/about/page.tsx, L47 to L53)
- Named audiences: "Risk, Compliance and Internal Audit"; "a CDO, risk or financial-crime team"; "data science teams"; "analysts and data stewards"; "Business users". (src/components/interactive/Metrics.tsx, L8; src/app/resources/page.tsx, L141; src/components/interactive/EosEngine.tsx, L92; src/app/resources/cost-calculator/CostLines.tsx, L12)
- AI use cases shown at the end of the ecosystem diagrams: AML, KYC, Fraud, Regulatory Reporting. (src/components/diagrams/EcosystemDiagram.tsx, L54 to L57)
- Demo prompt lists use cases as "AML, KYC, fraud, MDM or risk". (src/app/about/page.tsx, L78)
- Sales motion offered: "Bring us a representative workload. You get a straight answer on where QBricks helps, where it does not, and what adoption would take." (src/app/page.tsx, L37)
- EOS demo offer: "We'll run your pipeline estate on one right-sized node and show you the compute bill before and after." (src/components/interactive/EosEngine.tsx, L314)
- Sustainability demo offer: "We will model your own pipeline estate, the energy, the emissions and the platform cost, on one right-sized node." (src/components/interactive/Sustainability.tsx, L198)

## Company facts

- "QBricks is developed and owned by Infinium Consulting B.V., based in Amsterdam. Infinium delivers the data, AI and transformation programmes that QBricks was built to accelerate." (src/app/about/page.tsx, L62)
- Footer: "A product of Infinium", with the line "Engineering with context." Copyright holder "Infinium Consulting B.V." (src/components/layout/Footer.tsx, L73 to L75, L107)
- Structured data: name "QBricks", legalName "Infinium Consulting B.V.", parent organisation "Infinium", url https://qbricks.ai, sameAs https://infinium-technology.com/. (src/app/layout.tsx, L42 to L63)
- Amsterdam office: Infinium Consulting BV, Edge Olympic, Fred. Roeskestraat 115, Amsterdam, The Netherlands. (src/app/contact/page.tsx, L99 to L104)
- Dubai office: Level 02, Innovation One, Dubai International Financial Centre, UAE. (src/app/contact/page.tsx, L113 to L115)
- Contact email: sales@infinium.consulting. (src/app/contact/page.tsx, L125; src/app/layout.tsx, L49)
- Mission: "To fix the layer the market skips: the governed data management foundation that makes AI, analytics and regulatory reporting trustworthy." (src/app/about/page.tsx, L43)
- About headline: "The platform behind trustworthy AI." (src/app/about/page.tsx, L31)
- Quantexa is named as "our partner". (src/app/solutions/data-products/data.ts, L79)
- Commercial model mentioned: a "gain share". (src/components/interactive/EosEngine.tsx, L98; src/app/resources/cost-calculator/Calculator.tsx, L262)
- Site plumbing: contact form goes through Formspree; analytics is Vercel Web Analytics; video is hosted by Mux. (src/app/privacy/page.tsx, L24, L30, L36)
- The privacy notice is a draft: "Drafted 19 Oct 2026 from the website review (QB-022). Legal to confirm before this goes live: lawful bases, retention, transfer safeguards and the contact address." (src/app/privacy/page.tsx, L3 to L4)
- Top navigation: Product, EOS, Solutions, Why QBricks, Resources, plus a "Request a demo" button. Integrations and Sustainability are footer-only. (src/components/layout/Navbar.tsx, L11 to L17, L85; src/components/layout/Footer.tsx, L18 to L19)

## Message and positioning statements (verbatim lines that say what QBricks is)

- Site title: "QBricks | Governed, AI-Ready Data Without Hand-Built Pipelines". (src/app/layout.tsx, L22)
- Site description: "QBricks turns systems of record into governed, AI-ready data products in hours. Works with Databricks, Microsoft Fabric, Snowflake or your own database." (src/app/layout.tsx, L17)
- Share card: "QBricks, No more hand-built data pipelines." and "Governed, AI-ready data products, in hours, not years." (src/app/layout.tsx, L29 to L30)
- Homepage H1: "Significantly reduce your compute costs." (src/components/interactive/Hero.tsx, L55)
- Homepage sub-line: "QBricks combines a high-performance SQL engine with the tools to manage, govern and provide AI ready data." (src/components/interactive/Hero.tsx, L59)
- Homepage banner: "No more hand-built data pipelines." (src/components/interactive/Hero.tsx, L93)
- Homepage problem heading: "Everyone is racing to deploy AI. The issue? The underlying data is not ready." Closing line: "A different approach is needed. QBricks." (src/components/interactive/Metrics.tsx, L26, L64)
- Three homepage value cards: "Regulatory confidence", "Speed without chaos", "Provable data lineage". (src/components/interactive/Metrics.tsx, L8 to L10)
- "Trusted data should not cost this much." (src/components/interactive/ProofBand.tsx, L43)
- "What QBricks is": "A governed, secure Data Platform for your organisation, powered by a best in class SQL engine." (src/components/interactive/FeaturesBento.tsx, L82 to L84)
- "QBricks is a streaming data-management platform that enforces governance at the point of ingestion, so the data landing in your lakehouse or database is already trusted, governed and AI ready." (src/components/interactive/FeaturesBento.tsx, L87)
- Six "What QBricks is" capability cards: "Streaming & incremental"; "Local compute"; "Governance enforced by contract"; "Agentic metadata, human in the loop"; "Knowledge graph & lineage"; "Auditable and secure". (src/components/interactive/FeaturesBento.tsx, L12, L18, L24, L30, L36, L42)
- Product H1: "The platform that governs data at the source." (src/app/product/page.tsx, L52)
- Product intro: "QBricks brings high-performance SQL execution and data management into one platform." (src/app/product/page.tsx, L55)
- Product meta description: "AI-enabled metadata management built for governed enterprise data, Data Contracts, Data Products and auditable deployment." (src/app/product/page.tsx, L13)
- FAQ: "What exactly is QBricks? An AI-enabled metadata management platform that builds and deploys data quality and ETL workflows through Data Contracts and Data Products." (src/app/resources/page.tsx, L57)
- FAQ: "How fast can we deploy? Hours, not weeks. Single-file deployment covers both infrastructure and workloads." (src/app/resources/page.tsx, L58)
- FAQ: "What results can we expect? Fewer data-quality issues, deployment in hours, lower compute cost on local compute, and end-to-end auditability." (src/app/resources/page.tsx, L61)
- FAQ: "How secure is it? Enterprise-grade security applying your organisation's own standards, full auditability and human-in-the-loop control over agentic automation." (src/app/resources/page.tsx, L60)
- Structured data description: "AI-enabled metadata management platform delivering governed, contract-enforced data products." (src/app/layout.tsx, L56)
- About: "QBricks is an AI-enabled data management platform built for secure, governed enterprise data and auditable delivery." (src/app/about/page.tsx, L48)
- Footer: "AI-enabled data management for your organisation. Built for governed, secure, auditable enterprise data." (src/components/layout/Footer.tsx, L65)
- Diagram hub card: "Data management platform. Governed, AI-ready data, in hours, not years." with five bullets: Automatic pipeline building, Local compute, Lightning speed, Materialised views, Catalogue of catalogues. (src/components/diagrams/flow.tsx, L237 to L241, L259 to L261)
- Integrations: "QBricks, the Data Management Platform, accelerates the platforms you already run, streaming governed, AI-ready data from your systems of record straight into production use cases." (src/components/diagrams/EcosystemDiagram.tsx, L90)
- "Accelerate any AI use case in hours." (src/components/diagrams/EcosystemDiagram.tsx, L87)
- "QBricks streams governed, contract-enforced data forward, every use case inherits the same trusted foundation." (src/components/diagrams/EcosystemDiagram.tsx, L175 to L176)
- "Works with the platforms your organisation already runs on." "Cloud-agnostic data governance for Databricks, Microsoft Fabric, Snowflake and your own on-premise databases." (src/app/integrations/page.tsx, L31, L34)
- "Trusted data, wherever it lands." (src/components/interactive/PlatformSpotlights.tsx, L126)
- Why QBricks H1: "Can 'one platform' really fix your AI-ready data problem?" Eyebrow "The category problem". (src/app/why-qbricks/page.tsx, L30 to L32)
- Why QBricks differentiator chips: "Data Contracts & Data Products", "Single-file deployment", "Agentic + human-in-the-loop", "Ontologies & knowledge graphs", "Local compute", "End-to-end auditability". (src/app/why-qbricks/page.tsx, L19)
- "The QBricks approach: From system of record to AI use case, in hours." (src/components/diagrams/DataJourneyDiagram.tsx, L95 to L99)
- 10 reasons video blurb: "See how QBricks turns governed data into an AI-ready foundation, no hand-built pipelines, no runaway compute, delivered in open, portable formats." (src/app/why-qbricks/page.tsx, L62)
- Agentic section: "Secure agentic metadata management. Automate the heavy work. Audit everything." (src/components/interactive/Agentic.tsx, L92 to L94)
- Capability overview H1 pattern: "Trusted data, before it reaches [partner]." Eyebrow "No more hand-built pipelines" (Quantexa: "No more mapping projects"). (src/components/resources/CapabilityOverview.tsx, L91; src/app/resources/qbricks-databricks/page.tsx, L17; src/app/resources/qbricks-quantexa/page.tsx, L18)
- Capability overview outcome: "AI-ready data in hours, not months of pipeline building." (src/app/resources/qbricks-databricks/page.tsx, L71)
- EOS H1: "Meet EOS." Section lines: "From system of record to data product in minutes." "A new era in Data Management." "Large scale data ingestion in. Data products out." (src/components/interactive/EosEngine.tsx, L109, L160, L163; src/components/interactive/IngestFlow.tsx, L351 to L353)
- Sustainability H1: "Less Compute. Less Carbon." "The cheapest megawatt is the one you never need." "Emissions the grid never sees". (src/components/interactive/Sustainability.tsx, L73, L81, L89)
- Resources H1: "Make data your competitive edge." (src/app/resources/page.tsx, L139)
- ML page headline: "Machine learning where your governed data already lives". Agents page headline: "Agents that work on governed data, not around it". (src/app/product/machine-learning/page.tsx, L15; src/app/product/agents/page.tsx, L15)
- Calls to action in use: "Request a demo", "Evaluate your workload", "Explore the benchmarks", "Explore the platform", "Contact Us", "Talk to us about your use case". (src/components/interactive/Hero.tsx, L72, L76; src/app/about/page.tsx, L80; src/app/solutions/data-products/page.tsx, L140)

## Decisions from the October 2026 review

Source: `Context/website-review-oct-2026/PROMPT.md` (task prompt) and `TRIAGE.md` (triage dated 19 Oct 2026, branch `website-review-fixes`). The triage records work "Nothing merged, pushed or deployed" at the time of writing; the wording it describes is present in the current main checkout.

- Pipelines wording. Decision: "QBricks does not remove pipelines. It builds them automatically from data contracts and runs them on EOS". So "No more data pipelines" became "No more hand-built data pipelines", and every "no pipeline build" or "replace pipelines" line says "hand-built". Why: the old line contradicted the site's own "automated pipeline builds" and "Complex pipeline builds 14.5 s". Status: "David needs to confirm this." (PROMPT.md, L25 to L29; TRIAGE.md, QB-005, QB-010, QB-023)
- The pipelines fix was applied to "the homepage, EOS, Why QBricks, Resources, five capability-overview pages, the site title, share-card text and two diagrams." (TRIAGE.md, QB-010)
- Homepage banner now reads "No more hand-built data pipelines." with the line "QBricks builds them for you from data contracts and runs them on EOS, at a fraction of the compute." (TRIAGE.md, QB-005)
- "SQL prompts replace hand-built pipelines", the Python SDK card and the diagram label were aligned with "runs the pipeline estate". (TRIAGE.md, QB-023)
- Still says "no more pipelines" outside the code: `public/og-image.png` (also says "A.I.", which breaks the brand rule), the 10 reasons video voice-over, and the capability-overview PDFs. "These need re-exporting by hand." (TRIAGE.md, "Found while fixing")
- MIT statistic. Decision: name the report (MIT NANDA, The GenAI Divide: State of AI in Business 2025) and quote it accurately. Why: "Our copy also misstated it: MIT blamed a 'learning gap' (tools that don't fit how the business works), not data quality." The data point is now made "as our own view". Not linked because the PDF URL redirects; "Marketing to add a stable link." (TRIAGE.md, QB-004; PROMPT.md, L12 to L14)
- "Say goodbye to cloud compute" became "Far less cloud compute." Why: it "contradicted the site's own figures, which put QBricks on an Azure VM." (TRIAGE.md, "Found while fixing")
- "Industry is stuck" was removed. Why: "David vetoed 'stuck' language." Now "The value of AI is now under scrutiny." (TRIAGE.md, "Found while fixing")
- One list of six solutions with the same labels in hero, cards and footer. (TRIAGE.md, QB-017)
- One demo label: "Book a demo" became "Request a demo" on EOS and Sustainability. Both hero buttons go to /contact, so the reviewer's claim that they lead to different places was rejected. (TRIAGE.md, QB-001, QB-024)
- Product page was cut from 8 sections and 19 cards to 6 sections and 11 cards; duplicated "constructs" and Agentic cards removed; "Each capability is now stated once, in the six 'What QBricks is' cards". "What QBricks is" moved to sit directly below the hero. Not split into subpages: "a bigger IA change to agree first." (TRIAGE.md, QB-012 to QB-014)
- Why QBricks page restructured to run as one argument: question, "Today" (both slow), "The QBricks approach", 10 reasons video, compute, CTA. The two near-identical "today" sections were merged into one diagram. (TRIAGE.md, QB-026, QB-027)
- Third homepage card renamed to the noun phrase "Provable data lineage". (TRIAGE.md, QB-006)
- "Trusted data should not cost this much." chosen as a seven-word, one-line heading. (TRIAGE.md, QB-007)
- Brand constraints held: the red Q word mark cannot change; red accent words are house style shared with Infinium; brand stays white-only with at most a light grey tint (#f8f8fa); no em dashes in new copy; no named competitors; reuse existing section patterns; no new animation. (TRIAGE.md, QB-002, QB-003; PROMPT.md, L17 to L19)
- Sustainability sums corrected. Kept David's "~300" pipeline count and corrected the totals to "~5.3 GWh and ~2,000 tCO₂e (300 × 17.7 MWh; 300 × 6.6 t)". Why: the earlier totals were the 100-pipeline figures. "David to confirm"; the same error is said to be in David's source file. (TRIAGE.md, QB-030)
- The 40% pipeline share is now disclosed as "our impact model's internal estimate, not an external figure", stated consistently as "working assumption 40%, stress-tested at 20 to 30%". (TRIAGE.md, QB-031, QB-032)
- Privacy notice and form notice added in code; "needs Legal before deploy". (TRIAGE.md, QB-022)
- Parked for David: restructuring the EOS page (it "follows David's own revision of 28 Sept"; moving benchmark detail and the ingestion demo to subpages is his call). (TRIAGE.md, QB-025)
- Parked for Jack and David: adding Integrations and Sustainability to the top navigation. (TRIAGE.md, QB-016, QB-029)
- Parked for Jack/Web: differentiating 20+ resource thumbnails, because brand rules require the red-glass imagery. (TRIAGE.md, QB-020)
- EOS layout fixes only (no figure changes): the lengthened heading now wraps; "12.08 TB" and "86.6 BN" no longer overflow at phone width. (TRIAGE.md, "Found while fixing")
- Working rule set for that review: verify each observation against the code, re-do every sum, fix the root cause across all pages, do not overreach the brief, park business calls with an owner. (PROMPT.md, L8 to L23)

## Disagreements

- What QBricks is, in one phrase. "An AI-enabled metadata management platform" (src/app/resources/page.tsx, L57; src/app/layout.tsx, L56) vs "an AI-enabled data management platform" (src/app/about/page.tsx, L48) vs "a streaming data-management platform" (src/components/interactive/FeaturesBento.tsx, L87) vs "combines a high-performance SQL engine with the tools to manage, govern and provide AI ready data" (src/components/interactive/Hero.tsx, L59) vs "the governed metadata foundation" (src/app/why-qbricks/page.tsx, L35).
- Lead message. Homepage H1 leads on cost: "Significantly reduce your compute costs." (src/components/interactive/Hero.tsx, L55). Site title and share card lead on pipelines and governance: "Governed, AI-Ready Data Without Hand-Built Pipelines" (src/app/layout.tsx, L22). Product H1 leads on governance: "The platform that governs data at the source." (src/app/product/page.tsx, L52).
- Pipelines. The agreed line is "hand-built" pipelines go, automated ones stay (Context/website-review-oct-2026/PROMPT.md, L26 to L29). But five capability pages still say "no pipelines to build" in the hero intro (for example src/app/resources/qbricks-databricks/page.tsx, L19), directly under the eyebrow "No more hand-built pipelines" (L17). The cost calculator says "No movement or remediation pipelines to design, build or test." (src/app/resources/cost-calculator/CostLines.tsx, L22).
- How fast. "in hours" (src/app/layout.tsx, L17) vs "in minutes" ("From system of record to data product in minutes", src/components/interactive/EosEngine.tsx, L160; "From record to lakehouse in minutes.", src/app/resources/qbricks-databricks/page.tsx, L103) vs "hours to days" for migration (src/app/product/page.tsx, L114). The comparison point also varies: "in hours, not years" (src/app/layout.tsx, L30), "Hours, not weeks" (src/app/resources/page.tsx, L58), "in hours, not months of pipeline building" (src/app/resources/qbricks-databricks/page.tsx, L71), "months or years, not hours" (src/components/diagrams/DataJourneyDiagram.tsx, L91).
- Cloud. "Low compute costs. No cloud requirement" (src/components/interactive/BeforeAfter.tsx, L13) and "no cloud dependency" (src/app/resources/qbricks-databricks/page.tsx, L32) vs benchmarks run on Azure VMs (src/components/interactive/EosEngine.tsx, L98) and "very low cloud overhead. Minimal cloud compute." (src/components/interactive/ComputeCost.tsx, L29). The October review already changed "Say goodbye to cloud compute" for this reason (Context/website-review-oct-2026/TRIAGE.md, "Found while fixing").
- One VM vs nine workers. "The whole pipeline estate runs on one right-sized VM" (src/components/interactive/EosEngine.tsx, L90) and "1 VM ... replaces the cluster (for pipelines)" (L67) vs the ingestion benchmark basis "on nine Azure D64ds_v5 workers (576 vCPU)" (L98). The EOS page limits the one-VM claim to pipelines; the unused `PipelineGraphic` says "Ingestion, pipeline and extraction all run on one right-sized VM" (src/components/interactive/flowGraphics.tsx, L426).
- Size of the saving. "−85% Compute per migrated workload" and "up to 85%" engineering estimate (src/components/interactive/EosEngine.tsx, L65, L98) vs "−90% Cost per workload vs managed Spark" (L66) vs "Est. compute cost 99% lower*" on the Product page routing graphic (src/components/interactive/flowGraphics.tsx, L511) vs "−96% Annual platform cost, same workload" (src/components/interactive/Sustainability.tsx, L18). These measure different things, but a reader sees four different headline percentages.
- Cost shown or not shown. The EOS basis says "Cost savings are subject to the QBricks gain share and aren't shown here." (src/components/interactive/EosEngine.tsx, L98) while the same page shows "−90% Cost per workload vs managed Spark" (L66) with no basis line of its own.
- Cost of the same VM. EOS page: single Azure D32als_v6 "≈ $31/day at the $1.286/hr US baseline" (src/components/interactive/EosEngine.tsx, L98). Sustainability page: QBricks on Azure D32als_v6, "Annual platform cost $7,300" (src/components/interactive/Sustainability.tsx, L26, L48). The sources do not say how the two relate.
- Spark comparison wording. "1.81× Spark's speed", "just over half of Spark's estimated time (0.55×)" and "81% faster" are all used for the same result (src/components/interactive/EosEngine.tsx, L54), and the hero card states "1.81× Spark's speed" (L22) without the condition in the basis that "the Spark time (≈483.6s) is an estimate, not a measured run" (L98).
- Throughput rounding. "71 TB an hour" (src/components/interactive/EosEngine.tsx, L30) vs "71.2 TB / hour" (src/components/interactive/IngestFlow.tsx, L33).
- Run size rounding. "12.08 TB" (src/components/interactive/EosEngine.tsx, L30) vs "a single 12 TB run" (L93).
- Works-with list. "Databricks, Microsoft Fabric, Snowflake or your own database" (src/app/layout.tsx, L17) vs logo strip Databricks, Microsoft Fabric, Snowflake, Cloudera, Oracle, Alteryx (src/components/interactive/Integrations.tsx, L8 to L13) vs spotlight list Databricks, Microsoft Fabric, Snowflake, Quantexa, Cloudera, Alteryx (src/components/interactive/PlatformSpotlights.tsx, L135). Quantexa has no logo in the strip; Oracle has no capability overview.
- Shared foundation between data products. "use cases 1, 2 and 5 reuse the same entity resolution, lineage and data quality controls" (src/app/solutions/data-products/page.tsx, L65) vs use case 05 described as "the reference layer under use cases 1 and 3" (src/app/solutions/data-products/data.ts, L93).
- Solutions count. "Six solutions" (src/app/solutions/page.tsx, L25) and "Five banking use cases" (L37) sit on the same page with overlapping but different lists.
- Governance location. The generic two-routes diagram says governance is "Compared in Unity Catalog, auditable" (src/components/diagrams/DualFlowDiagram.tsx, L26), which names a Databricks product, while the same page calls QBricks "Cloud-agnostic" (src/app/integrations/page.tsx, L34).
- EOS naming. The triage says labels should read "EOS", not "EOS Engine" (Context/website-review-oct-2026/TRIAGE.md, QB-016) but the EOS page title is still "EOS Engine" (src/app/eos/page.tsx, L5).
- Engineers. "Small engineering team (at set-up)" (src/components/interactive/BeforeAfter.tsx, L10) vs "no wait on engineering" (src/components/interactive/EosEngine.tsx, L92) vs the calculator's "Rules maintained by the business, not re-engineered each time" (src/app/resources/cost-calculator/CostLines.tsx, L38). Not a direct contradiction, but the role of engineers is stated three ways.
- Product page vs triage. The triage says the architecture section "now leads straight into a closing" section (Context/website-review-oct-2026/TRIAGE.md, QB-015); the current page has an extra "On the platform: Models and agents on governed data" section in between (src/app/product/page.tsx, L125 to L146), added with David's 25 Oct 2026 copy.

## Drafts, placeholders and internal-only material found

- `src/app/privacy/page.tsx`: draft pending Legal sign-off (L3 to L4).
- `src/app/resources/cost-calculator/CostLines.tsx`: bracket placeholders such as "[N]", "[n]", "[X]", "[Y]" appear in live copy (L13 to L14, L21 to L22, L29, L37).
- `src/components/interactive/flowGraphics.tsx`: `PipelineGraphic` (L313 onwards) is not used by any page and carries older figures ("10TRN records · 90 min", "Est. 99% lower*"). Its own footer calls it an "Illustrative flow".
- `src/components/interactive/CommandCentre.tsx`: the "Data Command Centre" window is "shown flat as a product illustration" (L28); its counters are mock values.
- `src/components/interactive/IngestFlow.tsx`: the data product card (owner "Jon Smith", "payments_settled") is illustrative.
- `Context/website-review-oct-2026/TRIAGE.md` and `PROMPT.md`: internal working notes, not public copy. Several items are marked as awaiting confirmation from David, Jack or Legal.
- Files whose names end in " 2" or " 3" before the extension were ignored as iCloud duplicates.
