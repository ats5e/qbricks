# QBricks website strategy (December 2026 overhaul)

Final (draft 3), 2 Dec 2026, revised twice after adversarial review (see section 10). Sources: `PRODUCT-TRUTH.md` (cited as PT plus section), `BASELINE-COLD-READ.md`, `discovery/inventory-main.md`, `discovery/inventory-resources.md`, `discovery/outside-view.md`, and `collateral/qbricks-one-pager.html` (OP, 3 Nov 2026). File and line references are to the main checkout; WP line numbers refer to the working copy of `src/app/resources/whitepapers/data.ts` there, and every WP line cited falls in a published paper. The lead message and its attribution to David Aston (3 Nov 2026) come from the brief for this work, as relayed by Jack; the one-pager itself does not name him.

Every claim below is one of three kinds, and only the first two may appear in a hero:

- **Measured**: from our own test runs, with the basis stated beside it. Not independently audited.
- **Estimated**: QBricks engineering estimate, always labelled "our estimate".
- **Stated**: said in our own current collateral or live site, with no measurement behind it. Allowed in body copy in the source's own wording; listed for David where it carries weight.

## 0. What discovery found, in five lines

1. The site describes QBricks in more than 30 different ways across 10 category labels (`discovery/inventory-main.md` section b, `discovery/inventory-resources.md` section b). The homepage headline, tab title and banner each lead a different pitch: compute cost, governed data, pipelines.
2. All four cold readers scored the first screen 2 out of 5 (`BASELINE-COLD-READ.md`). None could say what QBricks is, who it is for, or whether it replaces what they already run. The CEO and CFO would close the tab or forward it.
3. There are 22 call to action wordings (`discovery/inventory-main.md` section a). "Evaluate your workload" is a button a senior executive cannot press.
4. The facts are consistent once dug out: systems of record in, every record checked against agreed rules, pipelines built automatically, governed data products out, on an engine (EOS) with benchmark runs that state their basis.
5. No source gives a customer, case study, price or streaming latency figure. The site must be clear without them and must not imply them.

## 1. The one sentence

**QBricks is a streaming data management platform: it turns the data in your systems of record into governed data products for AI, in hours, not months, on far less compute.**

How an executive would repeat it to a colleague: "QBricks gets the right data to our AI projects in hours instead of months, on far less compute."

Sources: "streaming data management platform" (live site FeaturesBento L87; published paper WP L95; PT D1). "turns systems of record into governed, AI-ready data products in hours" (layout.tsx L17). "governed, streaming data products in hours, on far less compute" (OP L63). "in hours, not months of waiting on pipelines" (OP L100). The sentence is sector neutral, as the one-pager is.

What "hours" measures, said once on the homepage and once on `/product`: the time to a new governed data product for your AI team, in place of months of waiting on hand-built pipelines. It is a stated claim, not a measured one (PT section 6), and is listed for David. "Streaming" is how changes arrive after that: as they land, in place of a nightly batch.

### 10 second version (the homepage first screen)

- Headline (David's own, OP L62): **Accelerate AI adoption with streaming data.**
- One line: QBricks is a streaming data management platform. It turns the data in your systems of record into governed data products, ready for your AI teams in hours, not months, on far less compute.
- Audience and reassurance line: For banks and financial institutions. Works with Databricks, Microsoft Fabric, Snowflake or your own database.
- Button: Request a demo. Secondary: See how it works.
- Offer line beside the buttons: Or test it on your own data. Give us one real data job and we will show you the compute bill before and after.

"For banks and financial institutions" is a positioning decision taken here and listed for David: the one-pager names no sector, the live use case pages are written for banks and financial services (`src/app/solutions/data-products/page.tsx` L9; `src/app/product/agents/page.tsx` L28), and all four cold readers noted that the page never says who it is for. The product definition stays sector neutral; the audience line and the use cases carry the banking focus.

### 60 second version

AI is only as good as the data behind it, and in most organisations the right data takes months to reach the people building models. Data scientists wait for pipelines to be built by hand, find what is missing, and wait again.

QBricks removes the wait. It connects to your systems of record, such as core banking and payments, and streams changes as they land. Every record is checked against rules you have agreed in advance, and anything that fails is stopped and shown to a person. QBricks then builds the pipelines automatically from those rules, not by hand, and publishes data products: clean, approved data sets that carry their rules, quality score and history with them. They are delivered to the platform you already run, or straight to your data scientists.

It runs on EOS, the engine inside QBricks. In our own test runs, EOS built complex data sets across 866 million records in 14.5 seconds on one machine (a 22-query suite derived from TPC-H). In a separate single run of 12.08 TB on nine cloud machines on 29 Sept 2026, it took in raw CSV data at one terabyte every 50.6 seconds, for €0.48 of compute per terabyte. We estimate up to 85% less compute for each job you move to EOS. These are our own batch tests of engine speed; they are not independently audited and not comparable to published TPC results. On the site this prose always sits beside the figure block in section 4.

Nothing is ripped out. QBricks works with Databricks, Microsoft Fabric, Snowflake or your own database, and the engine runs as a container inside your environment. Give us one real data job and we will run it and show you the compute bill before and after.

## 2. Three pillars under David's lead

Lead (David, 3 Nov 2026): the right data, fast, to accelerate AI adoption and save cost. Focus on metadata, the ETL layer and data products. The pillar section on the homepage carries the one-pager's second heading: **"The right data, fast, at lower cost."** (OP L98). Pillar headings are the one-pager's own, verbatim (OP L100 to L102). "ETL" is the brief's term; on the live site it appears at `src/app/product/page.tsx` L18.

| Pillar | Plain promise | Support, with its kind |
|---|---|---|
| 1. AI projects that keep moving | Data science teams test and iterate on governed data in hours, not months of waiting on pipelines. | Stated: OP L100. Data products are built from metadata, not hand-built pipelines (OP L79; Hero L96). QBricks streams incremental change from systems of record (WP L223, L280; OP L84). Data scientists connect with a few lines of Python (EosEngine L92). Engine speed, measured, in our own tests: see the EOS block. The benchmark figures show engine speed; they are not proof of delivery time at a client and are not streaming results. |
| 2. A compute bill you can forecast | The same pipeline work runs on far less compute (OP L63, L84). The card says the figures are compute only and that the QBricks fee is separate. | Estimated: up to 85% less compute per job moved to EOS, our estimate (OP L93; EosEngine L98). Stated: pipeline work runs on one machine in place of a cluster (EosEngine L67, L90: "replaces the cluster (for pipelines)"); the compute bill becomes "one committed line item" (OP L101; EosEngine L276). Always "compute", never a cost saving percentage: cost savings are subject to the QBricks gain share and are not shown (EosEngine L98; PT D5). Some workloads stay on the existing platform (WP L149, L176); the homepage says "for pipeline work" every time. |
| 3. Governed from the start | Every data product carries its contract, quality score and lineage, so models and agents work on approved data. | Stated: OP L102. Every record validated against its data contract before it lands; failures stopped with a person in the loop (WP L203, L340; EosEngine L91). Before-and-after files keep every accepted and rejected record with the rule that decided it (WP L95). Risk, Compliance and Internal Audit can view every transformation and exception (Metrics L8). |

Standing reassurance, not a pillar: **Nothing to rip out** (OP L103). It has its own homepage section because every cold reader asked whether QBricks replaces what they run.

Governance and data quality are pillar 3: supporting proof, never the headline. Regulation is mentioned only inside use cases.

## 3. How it works (one picture, four steps)

One reusable picture, left to right, used on the homepage and the product page, with the same step names everywhere.

`Your systems of record` → **[ 1 Connect → 2 Check → 3 Build ] inside QBricks, running on EOS** → **4 Deliver** → `Your data platform · your data scientists · your models and agents`

| Step | Top layer (plain) | Depth layer (one click or scroll below) | Source |
|---|---|---|---|
| 1. Connect | QBricks connects to your systems of record, such as core banking and payments, and streams changes as they land. | After the first load it moves only what has changed, in place of a nightly full reload. Two routes: direct from the system of record, or from a governed database you already land data in. No latency figure is claimed. | WP L223, L280; DualFlowDiagram L49 to L55 |
| 2. Check | Every record is checked against rules you agreed in advance. Anything that fails is stopped and shown to a person. | The rules are written down as a data contract in the Open Data Contract Standard (ODCS): schema, quality thresholds and ownership. Before-and-after files keep every accepted and rejected record with the rule that decided it. | WP L203, L258, L340, L95 |
| 3. Build | QBricks builds the pipelines automatically from those rules, not by hand, and produces data products: clean, approved data sets. | This is the ETL layer, the pipelines that move and shape your data. They are generated from the data contracts (Hero L96) and run on EOS; the data products are built from metadata, not hand-built pipelines (OP L79). Each data product carries its contract, quality score and lineage. Agents help with metadata work, and a person approves every change. | Hero L96; OP L79, L102; WP L95 |
| 4. Deliver | The data arrives where your teams already work, ready for models, agents and reports. | Open formats (Delta, Iceberg) into Databricks, Microsoft Fabric or Snowflake, registered in your governance catalog, such as Unity Catalog on Databricks; or delivered to your own database; or pulled by data scientists through the Python SDK. | Integrations L59, L12; IngestFlow L527 to L553; EosEngine L92; WP L95, L203, L176 |

Rules for the picture: plain HTML and CSS, server rendered, no animation, readable at 390 wide (steps stack). Step names are verbs. No product module names.

## 4. Where EOS fits

EOS is **the engine inside QBricks** (OP L82). It is the reason for pillars 1 and 2, not a second product, and it is an asset that is named and shown.

- First mention on any page: "EOS, the engine inside QBricks". After that, "EOS".
- EOS stays in the top navigation, as "EOS". The URL `/eos` stays.
- The homepage has a named block, "EOS, the engine inside QBricks", straight after the pillars, with four figures and a "Read the benchmarks" link to `/eos#benchmarks`. Each figure carries its basis in the same card, and the block carries the lines "Our own batch tests of engine speed, not delivery time at a client. Not independently audited, and not comparable to published TPC results." and "Figures are compute only. Cost savings are subject to the QBricks gain share and are not shown here." (EosEngine L98, L138)

| Figure | Card wording | Basis line that must travel with it | Kind |
|---|---|---|---|
| 50.6 s | to take in 1 TB of raw CSV, at €0.48 of compute | Single run on nine cloud machines, 29 Sept 2026, 12.08 TB in total | Measured (EosEngine L20, L98) |
| 14.5 s | to build complex data sets across 866M records | 22 queries derived from TPC-H, on one machine (32 vCPU, 64 GiB) | Measured (EosEngine L21, L98) |
| 266.7 s | to run 99 queries across 1 TB | 99 queries derived from TPC-DS at 1 TB, with table statistics, best of two runs. No hardware claim is attached to this figure. | Measured (EosEngine L22, L98) |
| up to 85% | less compute per job moved to EOS | Our estimate, yours to test | Estimated (OP L93; EosEngine L98) |

- "One machine" is only ever attached to pipeline work and the 14.5 s figure, never to the 50.6 s ingestion figure, which ran on nine workers (PT D10).
- The "about $31 a day" figure is the list price of the single cloud VM used in the pipeline benchmark (Azure pay-as-you-go, US baseline; EosEngine L98). It stays on `/eos` with that basis and is not used on the homepage, so dollars and euros do not sit side by side there.
- Top-layer copy never names Spark; it says "in place of a cluster". The 1.81× comparison stays on `/eos` only, where the basis already says the Spark time is an estimate. `/eos` keeps David's wording and is listed for his confirmation against his no-named-comparisons rule.
- DataFusion, Arrow, Vortex and Rust stay on `/eos` only.
- The EOS page keeps David's copy and every figure exactly. Changes are limited to: one opening line that places it ("EOS is the engine inside QBricks."), the single sitewide call to action, and metadata. Anything else on that page is listed for David, not changed.

## 5. Glossary and naming

One term per concept. "Top layer" (an internal working term that never appears on the site) means hero, section headings and the first paragraph under them.

| Concept | The term we use | First use explained as | Never |
|---|---|---|---|
| What QBricks is | streaming data management platform | followed at once by what it does: "It turns the data in your systems of record into governed data products" | metadata management platform as the category, SQL engine with tools, data fabric, foundation, layer; "streaming platform" on its own |
| Who it is for | banks and financial institutions (audience line and use cases only) | n/a | every organisation, UAE or GCC targeting |
| Source systems | systems of record | "your systems of record, such as core banking and payments" | sources, operational systems |
| Metadata | metadata | "metadata: the description of your data and the rules it must meet". Used as David uses it: data products are "built from metadata, not hand-built pipelines" | metadata management platform as the category label |
| The pipelines | pipelines; once per main page "the ETL layer, the pipelines that move and shape your data" | as written | "no pipelines", "no more pipelines" (QBricks builds them, it does not remove them); always "hand-built" for what goes away |
| The agreed rules | data contract | "rules you agree in advance, written down as a data contract" | contract-enforced in a heading, ODCS without expansion |
| The standard | Open Data Contract Standard (ODCS) | depth only, expanded on first use | ODCS in a headline |
| The output | data product | "a data product: a clean, approved data set that carries its rules, quality score and history" | data asset, governed dataset, publication |
| Governed | governed | once on the homepage: "governed: every record checked, every decision recorded" | "checked and governed" as a pair |
| Movement of data | streams changes as they land, in place of a nightly batch | n/a | real-time, instant, any latency promise (no evidence, PT section 3); "replaces your streaming platform" |
| The engine | EOS, the engine inside QBricks | as written | EOS Engine as a name, "powered by" as the lead |
| Processing | compute | "compute, the processing power you pay for" once on the homepage | DBUs, capacity units in top layer |
| Machines | one machine (for pipeline work) | n/a | right-sized, node, VM in top layer |
| Speed claim | in hours, not months | at least once per page in full: "in hours, not months of waiting on pipelines" | not years, not weeks, hours to days; "in minutes" except beside the EOS benchmark it comes from |
| Saving claim | up to 85% less compute per job moved to EOS (our estimate) | always with "our estimate" | 99%, 96%, 90%, 70% in top-layer copy; any cost saving percentage; "forecastable to the euro" |
| Works with | Works with Databricks, Microsoft Fabric, Snowflake or your own database | n/a | replaces (of a named platform), sits underneath, stuck, any criticism of a named platform |
| Where it is used | use cases; "what banks can use it for" | n/a | "solutions" in copy (the URL `/solutions` stays); any heading that asserts banks already use it |
| Where it runs | "The engine runs as a container inside your environment, and data never leaves your tenancy." (the source's construction, WP L122; stated, single published source, listed for David) | always with the container condition | "never leaves the system of record" (PT D21); certifications (none sourced) |
| People in the loop | a person approves | n/a | human-in-the-loop as a noun in top layer |
| The two "before and after"s | "before-and-after files" for the audit record; "the compute bill before and after" for the offer | n/a | using one phrase for both in the same section |

Removed from top-layer copy altogether (allowed in depth, explained on first use): lakehouse, Bronze layer, materialised views, SQL push-down, notebooks, single-file deployment, ODPS, knowledge graph, ontology, agentic mesh, catalog of catalogs, DataFusion, Arrow, Vortex, JVM, shuffle, Unity Catalog, OneLake, Iceberg, Polaris.

House rules restated: QBricks always as the word mark. "AI". British English. Sentence case. No em or en dashes; ranges as "12 to 18 months". No DAVE.

## 6. Objections and where the site answers them

| Reader | Objection | Answer and where |
|---|---|---|
| CEO or COO | What is this and is it for a bank like mine? | Homepage first screen: category, what it does, audience line. |
| CEO or COO | Will this get my AI programme moving? | First line of "How it works" (the model waits on the data) and pillar 1. |
| CFO | What does it save, and how sure is that? | Pillar 2 and the EOS block: the estimate labelled as an estimate, compute only, measured figures with their basis beside them. The calculator says what it leaves out. The offer: one real job, the compute bill before and after. |
| CFO | What does it cost? | No source gives a price, and two commercial models appear in the sources (PT D12). The site invents nothing. Needed from David. |
| CDO | Does it replace Databricks, Fabric or Snowflake? Why can I not do this with what I have? | Homepage "Nothing to rip out" and `/integrations`: what QBricks takes on (connecting to systems of record, checking every record, building the pipelines and data products, on low-cost compute) and what stays on your platform (hosting and cataloguing the data, BI and analytics, large-scale engineering and streaming, machine learning and generative AI). Source: the live Databricks page, `src/app/resources/qbricks-databricks/page.tsx` L75 to L88, used as the general pattern; each platform page keeps its own list. The section also says in one line that the pipeline work you choose moves to EOS and everything else stays where it is. |
| CDO | I have heard "AI-ready data" from everyone. What actually happens? | The four-step picture on the homepage; depth on `/product`. |
| CDO | Who writes the rules, and what happens when a record fails? | `/product` step 2 depth, in the sources' own words: contracts agreed up front (WP L258); failures stopped at ingestion with a person in the loop (WP L340); agents propose metadata and rule changes while isolated from the data, and a person approves every change (WP L95). What the sources do not say (who drafts, how long, what the quality score is made of) is needed from David. |
| CDO, Risk | Can Risk and Audit see what happened to the data? | Pillar 3; `/product` depth on contracts, before-and-after files, lineage. |
| Architect | What is the engine and where does it run? | `/eos`: architecture, benchmark basis, hardware. Homepage and `/product`: the engine runs as a container inside your environment, and data never leaves your tenancy (WP L122). |
| Architect | Are the benchmarks real? | Every figure, wherever it appears, carries its basis and "our own test runs, not independently audited". `/eos` keeps the full basis. |
| Architect | Is it really streaming? | `/product` step 1 depth says exactly what streams: incremental change from systems of record, in place of a nightly reload. No latency claims. A measured figure is needed from David. |
| All | Who is behind it? | Homepage strip and `/about`: QBricks is developed and owned by Infinium Consulting B.V., based in Amsterdam, which delivers the data, AI and transformation programmes QBricks was built to accelerate (`src/app/about/page.tsx` L62). |
| All | Who else uses it? Security review, support, connectors to my core system? | No customer, case study, certification, support terms or connector list exists in any source (PT section 6). The site does not imply any. Needed from David. |

## 7. New sitemap and navigation

One job per page.

### Navigation

Top, five plain items and one button: **How it works** `/product` · **EOS** `/eos` · **Use cases** `/solutions` · **Resources** `/resources` · **About** `/about` · button **Request a demo** `/contact`. No menus.

Footer mirrors the header: Product (How it works, EOS, Machine learning, Agents, Integrations, Sustainability), Use cases, Resources, Company.

Machine learning and Agents are reached from `/product` and the footer, each introduced as something you can run on the data QBricks delivers, alongside the models and agent platforms you already use.

### Current pages

| Current route | Decision | Job after the change | Redirect |
|---|---|---|---|
| `/` | Rewrite | What QBricks is, who it is for, why care, what next. Sets the pattern. | none |
| `/product` | Rewrite, absorbs `/why-qbricks` | How it works: the four steps, each with its depth; where it runs; what you can run on the data. Nav label "How it works". | none |
| `/why-qbricks` | Delete, merged into `/` and `/product` | Its job (why this, not the usual way) is now the opening of "How it works" and the product page. The 10 reasons video stays at `/resources/10-reasons-why` and is linked from `/product` and `/resources`. | `/why-qbricks` to `/product` (301) |
| `/eos` | Keep; one placing line added | Proof for architects: the engine, the benchmarks, the basis. David's copy and figures intact. | none |
| `/product/machine-learning`, `/product/agents` | Keep (David's copy, 25 Oct 2026) | Depth: what you can run on the governed data. Call to action aligned. | none |
| `/solutions` | Rewrite the top, keep the cards | What banks can use it for. Label "Use cases". The "six solutions" and "five use cases" count language goes; data products are the depth. | none |
| `/solutions/data-products` | Keep (approved by David, recorded in project memory 14 Oct 2026) | Depth: sample data products for five banking use cases. Call to action aligned. | none |
| `/integrations` | Rewrite, simplify | Nothing to rip out: what QBricks takes on, what stays, and how it hands data to each platform. | none |
| `/sustainability` | Keep, light edit | Less compute, less carbon. Modelled figures stay labelled as modelled. Footer only. | none |
| `/about` | Light rewrite | Who is behind QBricks. "Built for every organisation" goes. | none |
| `/contact` | Light rewrite | One action: request a demo, leading with the "one real data job" offer. Form backend untouched. | none |
| `/privacy` | Untouched | Legal text out of scope. | none |
| `/resources` | Rewrite the top and FAQ | Hub for papers, insights, videos, calculator. FAQ becomes the plain glossary. | none |
| `/resources/cost-calculator` | Light edit | Model the saving on your own numbers. Says what it leaves out (the QBricks fee). Placeholder brackets removed. | none |
| `/resources/10-reasons-why` | Keep | Video page. Intro aligned. | none |
| `/resources/qbricks-{databricks,fabric,snowflake,quantexa,cloudera,alteryx}` | Keep, fix template | Depth for each platform: who does what. Same opening pattern, slips fixed, "works with" sense only. | none |
| `/resources/whitepapers/[slug]`, `/resources/insights/[slug]` | Template only | Paper and article contents are out of scope. Call to action aligned. | none |

No new pages. One top-level page removed, none added.

### Page pattern (set by the homepage)

Every main page: (1) a top layer of headline, one plain sentence, and the call to action; (2) sections that each answer one reader question, with the heading in plain words; (3) depth below or one click away, introduced by a plain sentence; (4) the same closing block.

Homepage sections, in order, each answering one question:

1. **Hero.** What is it, who is it for, what do I do next.
2. **How it works.** What actually happens. Opens with one sentence on why AI stalls (the model waits on the data, OP L71 to L75), then the four-step picture.
3. **The right data, fast, at lower cost.** What do I get. Three pillars in the one-pager's words.
4. **EOS, the engine inside QBricks.** How sure is that. Four figures, each with its basis; "Read the benchmarks".
5. **Nothing to rip out.** Does it replace what I run, and where does it run. What QBricks takes on, what stays on your platform, runs inside your environment; logos of the platforms that have a page or a place in the live logo strip: Databricks, Microsoft Fabric, Snowflake, Cloudera, Oracle, Alteryx and Quantexa, under a plain "works with" heading (no partnership is claimed).
6. **What banks can use it for.** Is it for my problem. Short list of use cases, link to `/solutions`.
7. **Who is behind it.** One line on Infinium, link to `/about`.
8. **Test it on your own data.** What next. Closing block.

Removed from the homepage: the MIT paragraph and the white paper statistics band ($650B, 100×, 2×: about the market, not QBricks, and one reads as a dig at a partner), the today and with table (jargon; its content is now the pillars), the value cards, the banner under the hero.

## 8. One call to action

- **Primary, everywhere: "Request a demo"** to `/contact`. Same words in the header, the hero, the closing block and every page.
- **Closing block heading, everywhere:** "Test it on your own data."
- **Supporting line with the closing block, and beside the hero buttons:** "Give us one real data job. We will run it and show you the compute bill before and after." (OP L109)
- The contact page leads with the same offer, so the button and the offer are one thing: the demo is the first conversation about that job.
- **One secondary: "See how it works"** to `/product`. On `/product` itself the secondary is omitted.
- Text links inside sections use plain verbs naming the destination ("Read the benchmarks", "See the use cases", "Open the calculator"). They are links, not buttons.
- Retired: Evaluate your workload, Explore the benchmarks (as a button), Explore the platform, Talk to us about your use case, Contact us, Results available on request (as an action).

## 9. Needed from David

Facts we lack or wording that needs his confirmation. The site is written without each of these.

1. **Audience.** "For banks and financial institutions" on the first screen: his one-pager names no sector (PT D3).
2. **Headline.** His one-pager headline is used unchanged. Alternative kept in reserve: "Accelerate AI adoption with the right data, fast."
3. **"In hours, not months".** No measured elapsed time at a client exists (PT section 6, D6). What starts and stops the clock?
4. **Streaming evidence.** No latency, freshness or throughput figure for streamed change exists; every benchmark is a batch test (PT section 3). What does "streaming stays on Spark" in the papers mean (PT D9)?
5. **Price and commercial model.** Fixed containerised fee and gain share both appear (PT D12). Nothing is published.
6. **Customers, case studies, references.** None in any source.
7. **Terms of the test offer.** Where the job runs, on what data (real, masked, synthetic), how long, at what cost, under what agreement.
8. **Security and assurance.** No certification, residency statement or support terms in any source. "Data never leaves your tenancy" rests on one published paper (WP L122) and holds when the engine runs as a container in the customer's environment.
9. **Connectors.** No list of supported source systems or formats; CSV is the only format stated as fact (PT D20).
10. **How rules get written.** Who drafts data contracts, how long it takes, what the quality score is made of, exactly what agents may change.
11. **Spark on `/eos`.** "No Spark" and "1.81× Spark's speed" are a named comparison on his own page; the Spark time is an estimate. Keep, or numbers only?
12. **Figures with no basis on `/eos`.** "-90% cost per workload vs managed Spark" and "60M × 15M rows in less than a second" (PT section 7). Left as they are.
13. **Hand-built pipelines.** The October review asked him to confirm "QBricks builds pipelines, it does not remove them" (PT D17).
14. **EOS in the story.** Presented as "the engine inside QBricks" with its own homepage block; kept in the top navigation.
15. **`/why-qbricks` removed.** Its content is merged; the URL redirects to `/product`.
16. **Sustainability totals** still awaiting his confirmation from October (PT, TRIAGE QB-030), and the $7,300 against $31 a day mismatch (PT D15).
17. **A stable link to the MIT report** (TRIAGE QB-004). The MIT paragraph no longer appears on the homepage.

## 10. Change log

**Draft 1 to draft 2, after three parallel reviewers (sceptical buyer, David stand-in, fact checker). All three returned "revise".**

The sceptic restated the one sentence correctly from memory ("sits between a bank's core systems and the data platform it already runs, pulls changes, checks each record against pre-agreed rules, builds the pipelines itself and hands over approved data sets for AI teams, in hours on much less compute"). The David stand-in restated it with data products and metadata, which draft 1 had left out of the sentence.

| Raised by | Finding | Change made |
|---|---|---|
| All three | The 60 second copy put "one machine" next to the 50.6 s ingestion figure, which ran on nine workers. | Figures separated; each carries its hardware and basis; a figure table with mandatory basis lines added to section 4. "$31 a day" kept to `/eos` with its list price basis. |
| David | Metadata and the ETL layer had vanished; data products were missing from the one sentence and first screen. | One sentence and first screen now name data products. Step 3 and pillar 1 say "built from metadata, not hand-built pipelines". ETL layer explained once per main page. Glossary rows added. |
| David | EOS undersold: out of the navigation, no named homepage block. | EOS stays in the top navigation. Named homepage block with four figures. The Product menu is dropped, so the navigation is five plain links. |
| David | Headline dropped "streaming" and cost. | His one-pager headline used unchanged; "The right data, fast, at lower cost." heads the pillars; pillar headings are the one-pager's own. |
| David, fact checker | "A bank's systems of record" put a sector into the product definition with no source. | One sentence is sector neutral. The audience line is separate and listed for David. |
| Sceptic | "Where banks use it" asserts customers we cannot show. | Heading is "What banks can use it for". Rule added to the glossary. |
| Sceptic | "Nothing to rip out" never says what QBricks takes over. | Homepage section 5 and `/integrations` state what QBricks takes on and what stays, from the live Databricks page. Objection added. |
| Sceptic | "Data never leaves your tenancy" buried. | Moved to the homepage, with its container condition. |
| Sceptic, fact checker | "In hours, not months" has no measurement and no clock. | Marked as stated, not measured; full phrase "not months of waiting on pipelines" required once per page; what it measures said once; listed for David. |
| Sceptic | "Streaming" as a category with no latency proof. | Kept, because it is David's lead and the site's own published definition, but as "streaming data management platform", always followed by what it does, never with a latency claim; listed for David. |
| Sceptic | Homepage order: MIT statistic is every vendor's opening slide; the picture should come second. | MIT paragraph removed from the homepage. Order is now hero, picture, pillars, EOS, nothing to rip out, use cases, who is behind it, offer. |
| Sceptic | "Forecastable to the euro" with no price; savings are compute only. | Phrase retired. Every saving says compute and "our estimate". Calculator must say it leaves out the QBricks fee. |
| Sceptic | No answer to who is behind it. | Homepage strip from the About page's sourced sentence. |
| Sceptic | Top-layer vocabulary: "right-sized", "checked and governed". | "One machine"; "governed" defined once; glossary rows added. |
| Sceptic, David | "Request a demo" against "Test it on your own data": a demo is not a test. | One button kept (October decision, David stand-in approved). The offer line now sits beside the hero buttons and leads the contact page. Test terms listed for David. |
| Fact checker | "Lower cost" and "costs far less to run" go further than the sources. | Repeatable sentence and pillar 2 say compute. "At lower cost" appears only as the one-pager's own heading. |
| Fact checker | Step 4 implied catalog registration for "your own database". | Scoped to the lakehouse platforms, PT D22 wording. |
| Fact checker | "Dated benchmark runs": only the ingestion run is dated. | Reworded. |
| Fact checker | No "needed from David" section existed. | Section 9 added. |
| Fact checker | Claims were sourced only to our own collateral. | Measured, estimated and stated kinds introduced; only the first two may appear in a hero figure. |

**Draft 2 to final, after a second pass by a fresh sceptic and a fresh fact checker.**

The sceptic passed the restate test: "software for banks and financial institutions that runs as a container inside my own environment, connects to systems of record, picks up changes incrementally in place of a nightly batch, checks every record against data contracts agreed in advance, generates the pipelines on its own engine (EOS) and delivers governed data products into Databricks, Fabric, Snowflake or my own database, claiming hours in place of months and far less compute", and named the next step (read the benchmark basis, then request the demo with one real job). The fact checker found no claim without a source and none resting on the unpublished papers; it found six places where wording went further than its source. All six are fixed:

| Finding | Change made |
|---|---|
| Pillar 2 heading was not the one-pager's. | Now verbatim: "A compute bill you can forecast". The card restricts it to compute and says the QBricks fee is separate. |
| "Pipelines built from metadata" blended two sources. | Pipelines are built from the data contracts (the rules); data products are built from metadata, not hand-built pipelines. |
| 266.7 s dropped "with table statistics". | Restored; no hardware attached. |
| 60 second prose dropped conditions. | Conditions added. |
| Tenancy wording went further than the paper. | The source's own construction is used. |
| Division of labour dropped "and streaming" and generalised one platform's list. | "and streaming" kept; presented as the general pattern from the live page. |

Also taken from the second sceptic: the EOS block says these are batch tests of engine speed and compute only; the "Nothing to rip out" section says the pipeline work you choose moves to EOS.

Not adopted from the second pass: saying the test offer "runs inside your own environment" and giving the 85% estimate a stated baseline. Neither is in any source; both are in section 9 for David.

Not adopted, with reasons:

- Sceptic: say "new product, looking for first banks". No source says whether QBricks has customers, so the site says neither. The benchmark block says the tests are our own and unaudited.
- Sceptic: replace "data product" and "data contract" in the top layer with "approved data sets" and "rules your owners sign off". Data products are David's stated focus; both terms are kept and explained in those plain words on first use.
- Sceptic: give a typical saving range, not a ceiling. No source has one.

## 11. David's changes after seeing the preview (7 December 2026)

These override the sections above where they differ.

1. **Compute is the key message.** The headline returns to "Significantly reduce your compute costs." The story under it is capped, fixed compute with a gain share: the work runs on one machine in place of a cluster, the compute bill for that work is one committed line item, and QBricks is paid through a share of what the customer saves. AI adoption, speed and governance are now supporting points, in that order.
2. **Databricks is off the site.** Homepage logo, the `/resources/qbricks-databricks` page (301 to `/integrations`), platform cards, named platform lists and the pill in the EOS ingest graphic are removed. Article mentions in white papers and insights stay.
3. **Simpler first landing.** The homepage is hero, the cost in three points, how it works, nothing to rip out, use cases, Infinium, closing. The four-figure EOS block and the "takes on / keeps" lists moved off the homepage: the figures live on `/eos`, one click away. First-screen copy explains compute in plain words.
4. **Imagery and motion (Jack, 7 December).** The homepage carries two brand images (`eos-bar`, `hero-integrations`) and a gentle fade and rise as sections scroll into view, the same motion the EOS page already uses. This relaxes the earlier "no new scroll-triggered animation" rule for the homepage only.

Still needed from David for this message: the terms of the gain share (percentage, what counts as the saving, whether a fixed fee also applies), and confirmation that "capped and fixed" may be stated as how QBricks is sold today rather than where it is heading.
