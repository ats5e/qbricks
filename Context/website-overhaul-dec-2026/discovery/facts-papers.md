# Product truth facts: white papers and insights

Sources read (main checkout, working copy, 2 Dec 2026):

- WP = `src/app/resources/whitepapers/data.ts` (381 lines, 13 white papers)
- IN = `src/app/resources/insights/data.ts` (195 lines, 6 insight articles)

Notes on reading this file:

- **[UNPUBLISHED]** marks a fact that appears only in the two not yet published papers, slugs `agents-break-the-bank` (WP lines 21 to 47) and `agents-next-demand` (WP lines 48 to 74). These exist only as an uncommitted change to WP in the working copy. Their PDFs and images are untracked files. Treat them as not yet public.
- The other 11 white papers and all 6 insights are committed and read as finished, published copy. No placeholder or lorem text was found in either file.
- The insights file never uses the name QBricks in any article body. It describes an approach (contract-first, streaming, incremental ingestion) in general terms and speaks as "our experience" once (IN line 16). Facts from IN are therefore about the approach, not explicit product claims. They are tagged (approach, not named as QBricks).
- Numbers are quoted as written. The sources use en dashes in ranges and a typographic minus sign; these are shown here with a plain hyphen (for example the range at WP line 149 is written 47-59 percent and the stat at WP line 165 is written -80%).
- Nothing here is inferred. Where a heading has little or nothing in these two sources, it says so.

## What goes in (sources, formats)

- Data comes from "systems of record"; QBricks moves data "from systems of record into a governed lakehouse" (WP line 95)
- A bank has "hundreds of systems of record" to ingest; the stat is "100s" (WP lines 244, 250)
- Source systems named as examples: core banking, payments and risk systems (WP line 252); the ERP (WP line 371)
- What is ingested is incremental change, not full tables: "Automated, streaming ingestion moves only incremental change" (WP line 203)
- Streams of change named: sanctions deltas, customer updates and transactions (WP line 89). This is stated as a regulatory requirement, not as a QBricks connector list.
- QBricks connects to Databricks, Microsoft Fabric, Snowflake and on-premises platforms as places to read from, and "pushes SQL down where that is cheaper, without moving or copying data" (WP line 68) **[UNPUBLISHED]**
- Rules go in as well as data: machine-readable data contracts under the Open Data Contract Standard (ODCS), agreed before data lands (WP line 258)
- A contract holds schema, semantics, quality thresholds and ownership (WP line 371); the insights add service levels (IN line 80)
- For financial crime the sources fused are core banking, payments and onboarding systems and watchlists (IN lines 110, 117) (approach, not named as QBricks)
- For credit models the sources fused are core banking, collateral, payments and reference data (IN line 154) (approach, not named as QBricks)
- For RWA the inputs are positions, ratings and collateral (IN line 185) (approach, not named as QBricks)
- Table formats on the landing zone: Iceberg or Delta tables (WP line 176)
- No list of file formats, connectors, databases or protocols on the source side appears in either file.

## What happens (what QBricks does to the data, step by step)

1. Rules are agreed first, as ODCS data contracts covering schema, quality thresholds, ownership and lineage (WP line 258)
2. QBricks streams incremental change from the system of record, change by change, in place of nightly full reloads (WP lines 95, 223, 280)
3. Every record is compared against "a pre-agreed governance framework before it lands" (WP line 95); elsewhere "Every record is validated against an ODCS data contract before it lands" (WP line 203)
4. Records that fail their contract are stopped at ingestion, with a human in the loop (WP line 340); "Bad data is rejected before it consumes downstream compute" (WP line 224)
5. A human is in the loop for exceptions (WP lines 258, 281, 315); "a human in the loop on every exception" (WP line 371)
6. Before-and-after files keep "every accepted and rejected record with the rule that decided it" (WP line 95)
7. Data is registered in the governance catalog (WP line 203), named as Unity Catalog on Databricks (WP lines 95, 258), "or the equivalent on Fabric and Snowflake" (WP line 95), with full lineage (WP line 225)
8. Record-level contract validation can run on local compute the client already owns, at fixed cost, "applying each platform's security standards" (WP line 338)
9. Agents improve metadata and quality rules "while isolated from the data lake, and a person approves every change" (WP line 95); "agents isolated from the data lake" (WP line 344)
10. QBricks "returns governed data products to the landing zone" (WP line 176)
11. Workload routing: QBricks routes roughly 70 percent of workloads to EOS; large joins, streaming and ML stay on Spark (WP lines 149, 176)
12. Agents are attached to data products and their queries run on EOS, in-process next to the data product (WP lines 41, 68) **[UNPUBLISHED]**
13. Incremental materialised views "keep the results agents ask for most already up to date" (WP line 41) and are used "in place of rescanning raw data on every step" (WP line 68) **[UNPUBLISHED]**

Other process facts:

- Ingestion is one automated, governed process: "One automated, governed ingestion process replaces thousands of notebooks and duplicate pipelines" (WP line 225)
- Data is "ingested once and reused by everyone" (WP line 282)
- Contracts are enforced "at ingestion in Unity Catalog or the equivalent on Fabric and Snowflake" (WP line 95)
- A new regulatory obligation "becomes a change to a contract, not a new engineering project" (WP line 95)
- "Data quality, contracts, lineage and agent execution run in one place" (WP line 41) **[UNPUBLISHED]**
- Validation is described in the insights as "a property of the pipeline": every record compared to its contract before it lands, exceptions routed to a human (IN line 81) (approach, not named as QBricks)

## What comes out

- A governed lakehouse: "from system of record to a governed lakehouse in hours, with every record contract-checked and a human in the loop" (WP line 97)
- Governed data products, returned to the landing zone (WP line 176)
- A data product is "a versioned, contract-bound publication" with schema, semantics, quality thresholds and ownership agreed in an ODCS contract (WP line 371)
- "In QBricks the unit of work is the data product: a governed dataset defined by an ODCS data contract" (WP line 68) **[UNPUBLISHED]**
- "a single governed estate that is already clean, deduplicated and lineaged" (WP line 122)
- Audit evidence: before-and-after files, lineage and versioned contracts (WP line 371); a supervisor's request "can be traced to source without reconstruction" (WP line 95)
- Trusted data registered in the catalog with full lineage, to be "found and reused, not re-ingested by every team that needs it" (WP line 225)
- Compute consumption "attributable per source and per contract", giving ESG teams "a defensible number for the data platform's footprint" (WP line 226)
- "One auditable process, one place to measure cost" (WP line 282)
- Data products that any agent vendor or in-house agent can read from (WP line 41) **[UNPUBLISHED]**
- From the insights: a data product "bundles governed, contract-validated data with its lineage, documentation and quality guarantees, discoverable in the catalog, versioned like software, and reusable by every downstream team" (IN line 94) (approach, not named as QBricks)
- From the insights: "entity-ready data products", "delivered field-mapped to the decision platform's data model, with full lineage from system of record to alert" (IN line 117) (approach, not named as QBricks)

## What it replaces or sits beside (works-with platforms)

Sits beside:

- "QBricks runs natively on Databricks, Microsoft Fabric and Snowflake with local compute options" (WP line 203; same three platforms at WP lines 283, 344)
- Databricks, Microsoft Fabric or Snowflake "remain the governed landing zone" (WP line 149)
- A fourth platform is named once: "Your lakehouse, whether Databricks, Microsoft Fabric, Snowflake or Oracle, remains the governed landing zone on Iceberg or Delta tables" (WP line 176)
- "QBricks connects to Databricks, Microsoft Fabric, Snowflake and on-premises platforms" (WP line 68) **[UNPUBLISHED]**
- "ODCS-native on Databricks" (WP line 260); "running natively on Microsoft Fabric" (WP line 317)
- Catalog: Unity Catalog (WP lines 95, 258)
- Spark stays for large joins, streaming and ML (WP lines 149, 176)
- "heavy batch stays on the lakehouse" (WP line 41); "Existing lakehouse investments keep doing the heavy batch work they are good at" (WP line 68) **[UNPUBLISHED]**
- The container "inherits the host platform's identity, encryption and access controls, and data never leaves your tenancy" (WP line 122)
- The Databricks paper states "The problem is not Databricks. It is how the data gets there." (WP line 242)
- Partner logos referenced in the file: Databricks and Microsoft Fabric (WP lines 263 to 264, 320 to 321)

Replaces:

- The nightly full reload (WP lines 223, 280)
- Hand-built pipelines and notebooks: "Automated ingestion replaces thousands of hand-built pipelines, and the engineering armies that maintain them" (WP line 282)
- "One process replaces thousands of pipelines" (WP line 339); stat "1 governed process replacing thousands of pipelines" (WP line 332)
- "1 governed publication replacing a thousand private extractions" (WP line 358)
- Spark clusters for most of the work: "keep the lakehouse, keep the governance, drop the cluster for most of the work" (WP lines 151, 178)
- The metered warehouse for agent traffic: "Take agent traffic off the metered warehouse" (WP line 39) **[UNPUBLISHED]**
- Copying data out to vector stores, caches and side databases for agents is named as the problem QBricks avoids (WP lines 64, 68) **[UNPUBLISHED]**

## The engine (EOS)

- EOS is "the SQL engine that powers QBricks" (WP line 176)
- EOS is "a hardened fork of Apache DataFusion with Arrow-native streaming and the Vortex columnar format, built in Rust" (WP lines 149, 176)
- It runs "the pipeline estate on one right-sized VM, with no Spark and low compute" (WP line 176)
- It is described as "a Spark-free engine" (WP line 161)
- Spark "parallelises across many executors, each holding a slice of the dataset in RAM, billed per executor-hour. EOS ... inverts that trade" (WP line 176)
- Roughly 70 percent of workloads are routed to EOS in a typical estate, "up to 90 percent in the upside case" (WP line 176)
- EOS is "QBricks' embedded columnar engine, inside the client's own estate" (WP line 41) **[UNPUBLISHED]**
- EOS is "QBricks' embedded columnar SQL engine, which executes in-process next to the data product: no cluster spin-up, no shuffle" (WP line 68) **[UNPUBLISHED]**
- With EOS "concurrency does not trigger new warehouse clusters" and "a 5-second lookup costs 5 seconds of a small engine, not a billed minute" (WP line 41) **[UNPUBLISHED]**
- EOS uses incremental materialised views (WP lines 41, 68) **[UNPUBLISHED]**
- A single VM runs QBricks EOS through the TPC-H suite for "$31" a day (WP line 30) **[UNPUBLISHED]**. No scale factor, VM size, cloud or timing is given for this TPC-H run in these files.
- Not named as EOS but describing the engine: QBricks' "query and ingestion engine runs as a container inside your environment, including on local compute where residency demands it" (WP line 122)

## Cost and savings

- Pricing claim 1, fixed fee: querying at scale is delivered "for a fixed, containerised fee" (WP lines 107, 122)
- "Capacity is sized once, to the estate, and the price does not move with the number of queries run, the terabytes scanned or the day of the month" (WP line 122)
- "€0" is the "marginal cost of a query on a QBricks container" (WP line 111)
- Pricing claim 2, gain-share: "The commercial model is gain-share: QBricks is paid from audited savings, so the hedge funds itself" (WP line 176); "gain-share means the hedge pays for itself" (WP line 149)
- Ingestion compute: "€0.48" is "QBricks compute per TB ingested, measured 29 September 2026" (WP line 138); "ingestion cost €0.48 per terabyte" (WP line 149)
- Modelled saving: "the routed estate runs 47-59 percent below the unhedged cost every year" against a volatile compute index (WP line 149). This is a modelled figure, not a measured one.
- Modelled exposure cut: QBricks cuts the memory price exposure "by roughly 80 percent" (WP line 161); "-80%" is the "QBricks compute index at the same point: 140 vs 700 for memory-indexed Spark" (WP line 165). Modelled, at the 2027 peak.
- Compute "scales with what actually changed today, not with the size of tables you already hold" (WP line 280)
- Heavy ingestion and validation can run "on infrastructure you own at fixed cost, so premium platform compute is reserved for the analytics that earn revenue" (WP line 283)
- "Fixed cost for heavy ingestion on infrastructure you own" (WP line 276); "Fixed cost for validation on compute you already own" (WP line 333)
- Outcome claim: "a compute bill that finally has a ceiling" (WP line 344)
- Outcome claim: "a platform whose footprint tracks business change, not data volume" (WP line 344)
- "0 nightly batch peak left to size clusters for" (WP line 331)
- Agent cost claim: "the bank's data bill no longer scales with its agents' success" (WP line 41) **[UNPUBLISHED]**
- Agent layer "moves to a small, predictable compute footprint" (WP line 68) **[UNPUBLISHED]**
- "$31 a day for the single VM that runs QBricks EOS through the TPC-H suite" (WP line 30) **[UNPUBLISHED]**
- Comparison cost used in the unpublished paper: "At list prices, keeping 1,000 agents served around the clock costs roughly $13 to 15 million a year in warehouse compute alone" (WP lines 26, 28) **[UNPUBLISHED]**. No source is named for this figure in the data file; it reads as the paper's own calculation.
- "200 agents, roughly where feeding them data costs more than a published $2.5M agent contract" (WP line 29) **[UNPUBLISHED]**. The contract is not identified in the data file.
- No price list, licence fee, or named customer saving appears in either file.

## Proven numbers and benchmarks (exact figures, units, conditions)

Measured (stated as measured):

- €0.48 compute per TB ingested, "measured 29 September 2026" (WP lines 138, 149). No hardware, platform or dataset conditions given in this file.
- $31 a day for the single VM that runs QBricks EOS through the TPC-H suite (WP line 30) **[UNPUBLISHED]**

Modelled or designed targets (not measurements):

- 47-59 percent below the unhedged cost every year, "Modelled against a volatile compute index" (WP line 149)
- -80%: QBricks compute index 140 vs 700 for memory-indexed Spark, at the modelled 2027 peak (WP lines 164 to 165)
- Roughly 70 percent of workloads routed to EOS in a typical estate, up to 90 percent in the upside case (WP lines 149, 176)
- "1TB+" is an "interactive query target for screening, link analysis and replay" (WP line 109); the paper speaks of "querying 1 TB and more in seconds" as an operating condition (WP line 107). It is stated as a target, with no measured query time.
- €0 marginal cost of a query on a QBricks container (WP line 111). A pricing statement, not a benchmark.
- "Hours" from system of record to lakehouse, "not quarters" (WP lines 246, 258, 360). No measured duration is given.

Not found in these two files: query latency figures, rows per second, TPC-H scale factor or run time, customer results, or named reference clients.

## Who it is for and use cases

- Sector: financial institutions, banks and insurers (WP lines 53, 80, 107, 242)
- Roles named: the CFO (WP lines 270, 272), the CDO (WP line 371), the sanctions team, the fraud team and the data office (WP line 122), ESG teams (WP line 226), treasury and platform teams (WP line 144)
- Banks stuck at the Bronze layer of a Databricks medallion architecture (WP lines 240 to 258)
- Organisations running Microsoft Fabric that need to control Capacity Unit consumption (WP lines 297 to 315)
- Full-population sanctions screening, multi-year link analysis and supervisory replay (WP lines 107, 122)
- "the sanctions team screens everyone every time, the fraud team joins five years instead of ninety days, and the data office answers the supervisor on the spot" (WP line 122)
- Regulatory compliance with hard clocks: Instant Payments Regulation, Singapore's Shared Responsibility Framework, DORA, T+1, AMLR, BCBS 239, the ECB Guide, AI Act Article 10 (WP lines 88 to 95)
- Regulations also named: GDPR (WP line 251), CSRD-grade reporting (WP line 215)
- ESG and emissions reporting for the data platform (WP lines 215 to 230)
- Hedging rising compute and memory prices (WP lines 132 to 181)
- AI readiness: fixing the cost and quality of trusted data beneath AI (WP lines 203, 367)
- Serving AI agents at volume without adding clusters (WP lines 26, 41, 53, 68) **[UNPUBLISHED]**
- AML and KYC: entity-ready data products for a decision platform (IN lines 103 to 128) (approach, not named as QBricks)
- Credit risk models: PD, LGD, EAD, IFRS 9 staging and stress testing (IN lines 133 to 159) (approach, not named as QBricks)
- Regulatory capital: RWA under CRR3 and the output floor, BCBS 239 (IN lines 164 to 190) (approach, not named as QBricks)
- Lakehouse migration governance, avoiding a data swamp (IN lines 44 to 68) (approach, not named as QBricks)
- Consumers of data named: BI, ML, agents, regulators (WP line 366)

## Company facts

- Neither file gives company facts: no founding date, location, headcount, ownership, parent company, customers, partners programme or certifications.
- The only statements about the company's intent are design claims: "QBricks was designed from these requirements rather than retrofitted to them" (WP line 95) and QBricks "was designed for this next stage" (WP line 53, **[UNPUBLISHED]**)
- The commercial model is stated as gain-share, paid from audited savings (WP line 176), and separately as a fixed, containerised fee (WP line 122). See Disagreements.
- The insights use "In our experience" once, with no named author or organisation (IN line 16)
- One white paper scene carries the badge "Q Agent" (WP line 207). No description of Q Agent is given in the file.

## Message and positioning statements (verbatim lines that say what QBricks is)

- "It is a streaming data management platform that moves data from systems of record into a governed lakehouse incrementally, change by change, and compares every record against a pre-agreed governance framework before it lands." (WP line 95)
- "QBricks: from system of record to a governed lakehouse in hours, with every record contract-checked and a human in the loop." (WP line 97)
- "QBricks: automated, governed, incremental ingestion, from system of record to lakehouse in hours." (WP lines 205, 232, 289, 346)
- "QBricks ingests from system of record to governed lakehouse, automated, auditable, ODCS-native on Databricks." (WP line 260)
- "QBricks ingests from system of record to governed lakehouse, streaming, incremental, ODCS-native, running natively on Microsoft Fabric." (WP line 317)
- "QBricks: automated, governed, incremental ingestion, one publication that replaces a thousand private extractions." (WP line 373)
- "QBricks: keep the lakehouse, keep the governance, drop the cluster for most of the work." (WP lines 151, 178)
- "QBricks: one governed estate, one fixed fee, and every question worth asking." (WP line 124)
- "QBricks is the efficient fleet for the lakehouse." (WP line 149)
- "The hedge: data lands in the lakehouse, QBricks runs the workload" (WP line 174)
- "EOS, the SQL engine that powers QBricks" (WP line 176)
- "QBricks starts from the opposite premise: the work itself is wrong. Move only what changed, validate it before it lands, and the cluster you were about to double becomes a cluster you no longer need." (WP line 329)
- "Don't scale the cluster. Shrink the work." (WP line 345)
- "QBricks removes the variable from the equation." (WP line 122)
- "The return on AI is value divided by the cost of trusted data, and that denominator is where QBricks works." (WP line 203)
- "The problem is not the AI solution you are trying to implement. It is the quality of your data." (WP lines 204, 259; IN line 39)
- "Make compute a controlled cost, not a variable one." (WP line 288)
- "Stop paying to reprocess data you already trust." (WP line 316)
- "Each new regulation should be a rule to add, not a platform to build." (WP line 96)
- "The ERP still captures transactions. The data product becomes the record everyone reads." (WP line 372)
- "The greenest compute is the compute you never spend." (WP line 231)
- "QBricks: agent volume grows, the cluster count does not." (WP line 43) **[UNPUBLISHED]**
- "QBricks: agents beside governed data products, on a small embedded engine." (WP line 70) **[UNPUBLISHED]**
- "In QBricks the unit of work is the data product: a governed dataset defined by an ODCS data contract." (WP line 68) **[UNPUBLISHED]**
- "Agents beside data products, not on top of shared clusters" (WP line 66) **[UNPUBLISHED]**
- From the insights (approach, not named as QBricks): "govern the door, not the lake" (IN line 68); "Contracts are the unit of governance; data products are the unit of consumption." (IN line 94); "Governance as documentation fails at scale. Governance as an enforced contract compounds." (IN line 98)

## Third-party statistics cited

Named source given:

- Around 95% of enterprise generative AI pilots delivered no measurable return. Source named: MIT NANDA, 2025 report "The GenAI Divide: State of AI in Business" (IN line 16)
- Earning a 10% return on the AI infrastructure buildout would require roughly $650 billion of annual revenue, in perpetuity. Source named: J.P. Morgan analysts (WP lines 188, 190)
- 40%+ of agentic AI projects expected to be cancelled by the end of 2027. Source named: Gartner (WP line 57) **[UNPUBLISHED]**
- 30× the cost of an orchestrated agent interaction against a basic chat. Source named: "EY's example" (WP line 56) **[UNPUBLISHED]**
- First US-regulated compute futures planned for listing on NYMEX on 5 October 2026; review extended to 9 November 2026. Sources named: CME and the CFTC (WP lines 134, 136)
- The futures reference H100 and B200 rental rates. Source named: CME (WP lines 136, 142)

Regulatory figures (the regulation is the source):

- 10 seconds to execute a euro instant credit transfer, around the clock: Instant Payments Regulation (WP lines 80, 82, 88)
- 4 hours for a major ICT incident initial notification: DORA (WP lines 80, 83)
- One business day to settle a trade: T+1 (WP line 80)
- 2 Dec 2027: AI Act high-risk obligations apply, "weeks after T+1 and months after AMLR" (WP line 84)
- Five to seven years of retention (WP line 91). No specific regulation named for this figure.
- Legislation "has taken effect since January 2025 or applies by 2028" (WP line 80)

No named source in the data file:

- "$800BN+" hyperscaler AI infrastructure spend forecast for 2026 (WP line 55) **[UNPUBLISHED]**
- Hyperscalers "guided to roughly $700-800 billion of 2026 capital expenditure" (WP line 171)
- "$400B+" hyperscaler capex in 2025, "heading toward $700B" (WP line 191)
- Reasoning models can need over 100× the compute of single-shot inference (WP lines 192, 196)
- "+56%" move in H100 one-year contract rates between October 2025 and March 2026 (WP line 137)
- "+93-98%" conventional DRAM contract price rise in a single quarter, Q1 2026, "a record" (WP line 163); "Contract prices for server DRAM roughly doubled in Q1 2026" (WP line 161)
- "7×" modelled server-DRAM index at the 2027 peak vs September 2025 (WP line 164). Whose model is not stated.
- "1 DPU = 4 vCPU + 16 GB memory" (WP line 169)
- A DRAM fab takes two to three years to build; new capacity lands in 2027-28; every HBM bit consumes three to four times the wafer area of conventional DRAM (WP line 170)
- One EUV lithography supplier; around 90% of the most advanced logic made in Taiwan; two-thirds of DRAM made in South Korea; gap not closed before 2028-29 (WP line 172)
- Warehouses run around 8 to 10 concurrent queries per cluster (WP line 34) **[UNPUBLISHED]**
- A warehouse that bills at least 60 seconds on every resume (WP line 35) **[UNPUBLISHED]**
- Fabric F-SKUs scale in powers of two; an F128 is twice the cost of an F64; 24-hour smoothing (WP lines 302 to 303, 308 to 309)
- $13 to 15 million a year to serve 1,000 agents; 200 agents against a published $2.5M agent contract (WP lines 28 to 29) **[UNPUBLISHED]**. Appears to be the paper's own calculation; the platforms and the contract are not named in the data file.

## Disagreements

- **Commercial model.** Fixed fee: QBricks delivers querying at scale "for a fixed, containerised fee" and "the price does not move with the number of queries run, the terabytes scanned or the day of the month" (WP lines 107, 122). Gain-share: "The commercial model is gain-share: QBricks is paid from audited savings, so the hedge funds itself" (WP line 176). The two are never reconciled in these files.
- **Which platforms.** "QBricks runs natively on Databricks, Microsoft Fabric and Snowflake" (WP lines 203, 283, 344) against "whether Databricks, Microsoft Fabric, Snowflake or Oracle" (WP line 176) against "Databricks, Microsoft Fabric, Snowflake and on-premises platforms" (WP line 68, **[UNPUBLISHED]**). Oracle appears once only.
- **Does QBricks do the streaming, or does Spark?** "It is a streaming data management platform" with "Streaming ingestion" (WP line 95) against "Large joins, streaming and ML stay on Spark" (WP lines 149, 176). The two lines may mean different kinds of streaming, but the files do not say so.
- **Where EOS runs.** "on one right-sized VM" (WP lines 149, 176) and "the single VM" (WP line 30, **[UNPUBLISHED]**) against "runs as a container inside your environment" (WP line 122) against "embedded ... executes in-process next to the data product" (WP lines 41, 68, **[UNPUBLISHED]**). These may be compatible, but a visitor would read three different descriptions.
- **Size of the saving.** "47-59 percent below the unhedged cost every year" (WP line 149) against cutting the exposure "by roughly 80 percent" and "-80% ... 140 vs 700" (WP lines 161, 165). Both are modelled, against different indices (a compute index and a memory index), but they read as two different headline savings.
- **Hyperscaler spend.** "$800BN+ hyperscaler AI infrastructure spend forecast for 2026" (WP line 55, **[UNPUBLISHED]**) against "roughly $700-800 billion of 2026 capital expenditure, most of it AI infrastructure" (WP line 171) against "$400B+ hyperscaler capex in 2025, heading toward $700B" (WP line 191).
- **Mixed currencies for QBricks' own cost figures.** "€0.48" per TB ingested and "€0" marginal query cost (WP lines 111, 138) against "$31 a day" for the EOS VM (WP line 30, **[UNPUBLISHED]**). Not a contradiction, but the units differ.
- **What QBricks is, in one line.** Eleven papers frame it as ingestion ("automated, governed, incremental ingestion", WP line 205). The compute papers frame it as a workload engine ("data lands in the lakehouse, QBricks runs the workload", WP line 174). The two unpublished papers frame it as an agent serving layer ("agents beside governed data products, on a small embedded engine", WP line 70). All three appear as taglines beginning "QBricks:".
- **Catalog scope.** "registered in Unity Catalog" (WP line 258) against "Unity Catalog or the equivalent on Fabric and Snowflake" (WP line 95) against "the governance catalog" (WP line 203). Minor, but the Databricks-only wording appears alongside multi-platform claims.
