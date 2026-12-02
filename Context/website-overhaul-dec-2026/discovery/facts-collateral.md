# QBricks product truth: facts from collateral and context files

Discovery output, 2 Dec 2026. Read-only extraction. Nothing here is inferred or taken from outside knowledge. Every bullet carries its source.

## Sources and how to read them

All paths are relative to the main checkout `/Users/jackhenrydonaldson/Documents/Alliance TS/QBricks/qbricks-next`.

| Short name | File | File date | Status |
|---|---|---|---|
| ONE-PAGER | `collateral/qbricks-one-pager.html` | 3 Nov 2026 | Most recent statement of the message. Finished, print-ready (a PDF of it sits beside it). Treat as the lead source. |
| WEBSPEC | `Context/qbricks-website-content.md` | 26 Jun 2026 | Older content specification for the site. Contains internal "Note for the team" and "Guardrail" lines that are not for publication (lines 132, 258, 302, 337). |
| TRANSCRIPT | `Context/QBricks Video Audio Transcript.docx` | 26 Jun 2026 | Transcript of a product walkthrough video. Cut off at both ends (starts "...has been followed by", ends "We have..."). Spoken, so wording is loose. Paragraph numbers (P1 to P19) count non-empty paragraphs. |
| AI-INFRA PDF | `Context/QBricks_AI_Infrastructure.pdf` | 26 Jun 2026 | 15 page image-only slide deck with a NotebookLM watermark on every page. Looks like an auto-generated draft: page 15 still has "[Website URL Placeholder]" and "[Contact Email Placeholder]" and a stray word "Inter". Text read from page images. |
| OLD ONE-PAGER | `Context/QBricks - One Pager.pptx` | 26 Jun 2026 | Single slide, older one-pager. Text order in the file is scrambled, so headings are matched to body text by meaning. Platform logos are images and could not be read as text. |
| GTM | `Context/QBricks_UAE_GTM_Strategy.pptx` | 26 Jun 2026 | 15 slides. Marked "STRICTLY CONFIDENTIAL · Q3 2026" on every slide. Internal only. Names partners, target banks and competitors. Not for the public site. |

Conventions: quotes are verbatim. Where a quoted source line contained an em dash, it is shown here as a comma. Numbers are copied exactly as written.

The older five sources (all dated 26 Jun 2026) describe QBricks as "AI-enabled metadata management" for banks. The ONE-PAGER (3 Nov 2026) describes it as streaming data for AI. See Disagreements.

---

## What goes in (sources, formats)

- QBricks starts from "systems of record". (ONE-PAGER, line 79)
- Data sources that can be connected are Databricks, Microsoft Fabric or OneLake, Snowflake, or "another internal database that you wish to pull data from". (TRANSCRIPT, P5)
- QBricks "has been engineered to support structured and unstructured data". (TRANSCRIPT, P5)
- Data is displayed in QBricks "without any of it ever leaving the system of record or data management platform". (TRANSCRIPT, P5)
- A customer that has already invested in Databricks, Fabric or Snowflake does "not have to touch anything"; it is "as simple as pressing the connect button". (TRANSCRIPT, P6)
- In the demo the Databricks bronze layer is shown as "a direct look through of the connected DataBricks lakehouse". (TRANSCRIPT, P7)
- If the organisation uses Quantexa, QBricks can ingest the Quantexa trust score. (OLD ONE-PAGER, slide 1; AI-INFRA PDF, page 10; WEBSPEC, line 114)
- EOS takes in "raw data" (1 TB in 50.6 s is the quoted figure). (ONE-PAGER, line 90)
- GTM one-line summary of the input: QBricks "connects to the data banks already hold". (GTM, slide 4)

## What happens (what QBricks does to the data, step by step)

Latest statement (ONE-PAGER):

- Systems of record "become governed data products, built from metadata, not hand‑built pipelines". (ONE-PAGER, line 79)
- Data scientists "can design their own" data products. (ONE-PAGER, line 79)
- EOS "streams changes as they land". (ONE-PAGER, line 84)
- The problem it removes: "Data scientists wait for IT to pull the data, test their models, find what is missing and go back to IT. Each loop is slow." (ONE-PAGER, line 74)

Walkthrough order in the product (TRANSCRIPT):

1. The homepage "presents a registry and is a single shelf for every data catalog that you trust". (TRANSCRIPT, P4)
2. Connections tab: connect all the organisation's data sources. (TRANSCRIPT, P5)
3. Q Studio: view the connected data tables; "Q Studio enables users to create data contracts, data streams and materialized views". (TRANSCRIPT, P6 and P7)
4. Create a data contract "quickly using the SQL prompt". (TRANSCRIPT, P7)
5. Contracts are created using the Open Data Contract Standard (ODCS), "which means that every data product or data asset that is created is done so against a predetermined standard". (TRANSCRIPT, P7 and P15)
6. Quality rules are applied; they are "out of the box and fully user configurable". (TRANSCRIPT, P7)
7. Quality rules are "stored as materialized views in the catalogs tab". Materialized views "have a significant impact on how fast data contracts and products can be maintained and kept up to date". (TRANSCRIPT, P8)
8. Drilling into a materialized view shows "a complete history relating to how the data contract has been created, as well as the table joins and lineage". (TRANSCRIPT, P8)
9. Observatory: shows schema drift, quality audit, stale data insights and when data was last updated. (TRANSCRIPT, P9)
10. Capstone: "our catalog of catalogs feature", bringing "all of the data across all of your systems of record" into one place, with drill down to field level, lineage and table joins. (TRANSCRIPT, P11)
11. Knowledge Hub: options "ranging from the vocabulary, to taxonomies to graphs and ontologies". (TRANSCRIPT, P12)
12. Discovery module: an "agentic mesh, home to more than 60 agents", "led by our lead agent Stanley", which can help with data management and contract creation and give AI generated insights, "should your organization allow the use of AI for this purpose". (TRANSCRIPT, P13)
13. Agents "can be deployed as per your organization's AI guidelines, and can be enabled once approval has been received". (TRANSCRIPT, P14)
14. Data products are built, then posted or streamed to a lakehouse or database. (TRANSCRIPT, P16)
15. "QBricks records every transformation and every quality rule adjustment. A detailed log is available to view online for each and every step of the process." (TRANSCRIPT, P17)

Older five-step flow (WEBSPEC):

- Define: express data quality and ETL logic as Data Contracts; each contract is "explicit, owned and versioned". (WEBSPEC, line 158)
- Compose: assemble contracts into Data Products. (WEBSPEC, line 159)
- Deploy: "A single file deploys both the infrastructure and the workloads". (WEBSPEC, line 160)
- Automate: agents "take on routine metadata management, learn from your environment and continually improve", with a human always in the loop. (WEBSPEC, line 161)
- Audit: "Every decision and its lineage is tracked." (WEBSPEC, line 162)

Other mechanism facts:

- Single file deployment "Deploys infrastructure, workloads, and configuration in one step". (AI-INFRA PDF, page 8)
- QBricks "requires only a single file to deploy everything, including infrastructure and workloads". (OLD ONE-PAGER, slide 1)
- QBricks uses ontologies and knowledge graphs "to provide a structured and interconnected view of your data". (OLD ONE-PAGER, slide 1; AI-INFRA PDF, page 12)
- Agents "learn, track decision lineage and continually improve the process. Everything is auditable and the human remains in the loop." (OLD ONE-PAGER, slide 1; AI-INFRA PDF, page 7)
- The heavy processing is done "locally, without Spark". (GTM, slide 4)
- ODCS "is a YAML based open standard that is now governed by Bitol, a Linux Foundation AI and Data project". (TRANSCRIPT, P15)
- A data contract "is the agreement between a data product's producer and its consumers". (TRANSCRIPT, P15)

## What comes out

- "governed, streaming data products in hours". (ONE-PAGER, line 63)
- "Every data product carries its contract, quality score and lineage, so models and agents work on approved data." (ONE-PAGER, line 102)
- Outputs are in "open, portable formats". (ONE-PAGER, line 103)
- "The main output of QBricks is the data products." (TRANSCRIPT, P16)
- Data products "can be posted directly into a lake house or database for use in development, testing and modeling". They can be "manually uploaded" or "streamed directly". (TRANSCRIPT, P16)
- The result is "governed, trusted data for your downstream users". (TRANSCRIPT, P16)
- Data Products are "governed, discoverable assets the business can rely on, assembled from contracts and carrying their quality guarantees and lineage with them". (WEBSPEC, line 168)
- A detailed, viewable log of every transformation and quality rule adjustment. (TRANSCRIPT, P17)
- Where Quantexa is used, the Quantexa trust score is embedded in the data assets and data products "for use across the organisation". (OLD ONE-PAGER, slide 1)

## What it replaces or sits beside (works-with platforms)

- "Nothing to rip out": "Works with Databricks, Microsoft Fabric, Snowflake or your own database, in open, portable formats." (ONE-PAGER, line 103)
- What it replaces in the latest message is "hand‑built pipelines" and "clusters to pay for". (ONE-PAGER, lines 79 and 84)
- EOS is described as "Streaming, no Spark". (ONE-PAGER, line 83)
- "QBricks does not use spark for processing and offers a local compute option if you wish to take advantage of it." (TRANSCRIPT, P11)
- Platforms listed on the older site spec: "Databricks · Microsoft Fabric · Snowflake · Quantexa." (WEBSPEC, line 123 and line 310)
- QBricks is described as "cloud-agnostic". (WEBSPEC, line 97; OLD ONE-PAGER, slide 1; AI-INFRA PDF, pages 4 and 11)
- The AI-INFRA PDF integration page shows only Fabric and Databricks logos. (AI-INFRA PDF, page 11)
- The older one-pager says QBricks can be used "through our intuitive app interface or deploy it using Databricks' native tools". (OLD ONE-PAGER, slide 1)
- Internal positioning rule: "Position as an ALLY, not a replacement" and "Never 'rip and replace'". (GTM, slide 4. Internal only)
- Internal competitor framing names Collibra, Microsoft Purview, native Databricks / Fabric tooling and consultancy "data fabric" builds. (GTM, slide 14, internal only; WEBSPEC, lines 251 to 256, with a team note at line 258 to keep competitor references factual)
- The older site spec says QBricks "sits underneath all of them: the governed, automated metadata foundation that makes the rest work". (WEBSPEC, line 245)

## The engine (EOS)

- EOS is named only in the ONE-PAGER. None of the five older sources uses the name EOS. (checked across all six sources)
- EOS is "the engine inside" QBricks. (ONE-PAGER, line 82)
- "EOS streams changes as they land, with no clusters to pay for. The same work runs on far less compute." (ONE-PAGER, line 84)
- Card heading for EOS: "Streaming, no Spark". (ONE-PAGER, line 83)
- Jobs are described as being "moved to EOS". (ONE-PAGER, line 93)
- Older sources describe the same idea without the name: "Local, Spark-free processing". (GTM, slide 2. Internal only)
- For security, processing "can be done locally on your organization's infrastructure, and on your desktop machine". (TRANSCRIPT, P11)

## Cost and savings

- QBricks delivers data products "on far less compute". (ONE-PAGER, line 63)
- "up to 85%" less compute per job moved to EOS, labelled "Our estimate, yours to test". The footnote calls it "QBricks engineering estimate, up to 85%". (ONE-PAGER, lines 93 and 112)
- 1 TB of raw data taken in "at €0.48 of compute". (ONE-PAGER, line 90)
- "A compute bill you can forecast": "One committed line item, forecastable to the euro, in place of costs that rise each time you add work." (ONE-PAGER, line 101)
- "no clusters to pay for". (ONE-PAGER, line 84)
- Offer: "Give us one real data job. We will run it and show you the compute bill before and after." (ONE-PAGER, line 109)
- Older claim: "~70% lower cost than manually built workflows". (WEBSPEC, line 52)
- Older claim: "70% Cost reduction". (OLD ONE-PAGER, slide 1; AI-INFRA PDF, page 5)
- Older internal claim: "~70% lower compute cost". (GTM, slide 4. Internal only)
- The video promises "significantly less time and compute costs, smaller, focused data remediation teams, a reduction in engineering costs". (TRANSCRIPT, P18)
- The video claims AI acceleration "for a fraction of the cost, and a minimal environmental footprint". (TRANSCRIPT, P3)
- The older one-pager says QBricks "provides significant time savings when compared to manually developed and deployed workflows". (OLD ONE-PAGER, slide 1)
- No prices or licence fees appear in any of the six sources. WEBSPEC line 337 says not to publish pricing.

## Proven numbers and benchmarks (exact figures, units, conditions)

From the ONE-PAGER (the only source with measured benchmark conditions):

- "50.6s" "to take in 1 TB of raw data, at €0.48 of compute". Condition: "Ingestion: 12.08 TB run, 86.6 BN records, single run, 29 Sept 2026." (ONE-PAGER, lines 90 and 112)
- "14.5s" "of machine time to build complex data sets across 866M records". Condition: "Pipeline builds: full 22-query TPC-H-derived suite on one VM." (ONE-PAGER, lines 91 and 112)
- "1.81×" "Spark's query speed: the same 99 queries in just over half the time". Condition: "all 99 TPC-DS-derived queries at 1 TB, best of two runs, 266.7s; the Spark time is an estimate, not a measured run." (ONE-PAGER, lines 92 and 112)
- "up to 85%" "less compute per job moved to EOS. Our estimate, yours to test". Condition: "QBricks engineering estimate, up to 85%." This is an estimate, not a measurement. (ONE-PAGER, lines 93 and 112)
- Disclaimer that applies to all of the above: "Workloads are derived from the TPC-H and TPC-DS benchmarks; results are not audited and are not comparable to published TPC-H or TPC-DS results." (ONE-PAGER, line 112)
- Time to value: governed data "in hours, not months of waiting on pipelines". (ONE-PAGER, line 100)

From the older sources (no test conditions given unless stated):

- "a recent 5 million record test": records "which included complex joins" were "processed into pipelines and data products" "in just over a minute on a 16 gigabyte laptop". (TRANSCRIPT, P11)
- The same test restated internally as "5m records in ~1 minute on a laptop". (GTM, slide 5. Internal only)
- "95% fewer data issues". No conditions or source given. (WEBSPEC, line 50; OLD ONE-PAGER, slide 1; AI-INFRA PDF, page 5; GTM, slide 4)
- "Deploy in hours, not weeks". No conditions given. (WEBSPEC, line 51; GTM, slide 4)
- "~70% lower cost than manually built workflows". No conditions given. (WEBSPEC, line 52)
- "99% data matching accuracy with Quantexa", via the embedded Quantexa Trust Score. No conditions given. (WEBSPEC, line 114; OLD ONE-PAGER, slide 1; AI-INFRA PDF, page 10)
- "100% auditable, end to end". (GTM, slide 4. Internal only)
- "more than 60 agents" in the agentic mesh. (TRANSCRIPT, P13)
- Data products built "in minutes, not months or years". (TRANSCRIPT, P16)
- Third party statistic: "In 2025, an MIT report showed that as many as 95% of A.I. related use cases were failing. The primary reason? Poor data quality and a lack of metadata management." No report title or link is given in any source. (OLD ONE-PAGER, slide 1; also WEBSPEC, line 62; AI-INFRA PDF, pages 2 and 3; GTM, slide 3)
- Market figures used internally: "AED 370m+ in CBUAE financial-crime fines levied in 2025 alone" and ">25% of the world's 50 largest banks already run Quantexa". No source given. (GTM, slide 3. Internal only)
- WEBSPEC instructs: "Use the proof points exactly as stated and only as stated: 95% fewer data issues · deploy in hours · ~70% cost reduction · 99% data matching accuracy with Quantexa · the 2025 MIT ~95% AI-failure statistic." (WEBSPEC, line 333)

## Who it is for and use cases

Latest statement (ONE-PAGER), no industry or region named:

- The people who wait today are "the people building models" and "Data scientists". (ONE-PAGER, lines 63 and 74)
- "Data science teams test and iterate on governed data in hours". (ONE-PAGER, line 100)
- "models and agents work on approved data". (ONE-PAGER, line 102)
- The setting is "most organisations". No sector is named. (ONE-PAGER, line 63)

Older statements:

- Audience: "Chief Data Officers, Heads of Data Governance / Data Quality, Heads of Risk & Compliance, Financial Crime / AML / KYC leadership, and technology & architecture leadership at banks and financial institutions across the UAE and wider GCC." (WEBSPEC, line 3)
- Use cases by name: AML (Trade, Retail, Markets and Correspondent Banking), KYC / perpetual KYC / Enhanced Due Diligence, fraud and financial crime, contextual MDM and customer intelligence, credit and ESG risk. (WEBSPEC, lines 192 to 220)
- Solutions by platform: Databricks, Microsoft Fabric, Snowflake, Quantexa. (WEBSPEC, lines 228 to 231)
- Three internal buyer types: CFO / COO (cost), CRO and Head of Compliance (regulatory and trust), CDO (AI enablement). (GTM, slide 7. Internal only)
- Data products are for "use in development, testing and modeling". (TRANSCRIPT, P16)
- The Observatory is for "testing and confirming production readiness". (TRANSCRIPT, P9)
- The video frames QBricks for organisations whose AI pilots impressed but "production deployment has stalled". (TRANSCRIPT, P2)
- Named target banks appear in GTM slides 8 and 9. Internal only, not for the site.

## Company facts

- "A product of Infinium" with the line "Engineering with context." (ONE-PAGER, line 60)
- "QBricks is developed and owned by Infinium Consulting B.V., operating under the NextWave Infinium identity. It is their product and their IP". (WEBSPEC, line 296)
- "QBricks is a trademark of Infinium Consulting B.V. (pending)". (OLD ONE-PAGER, slide 1)
- Contact in the latest one-pager: "qbricks.ai/contact". (ONE-PAGER, line 110)
- Contact in older sources: "sales@infinium.consulting". (WEBSPEC, line 25; OLD ONE-PAGER, slide 1)
- Call to action in the latest one-pager: "Test it on your own data." (ONE-PAGER, line 109)
- Call to action in the older spec: "Request a demo". (WEBSPEC, line 45)
- Rule in the older spec: "No commercial or delivery partner is named anywhere on the website". (WEBSPEC, line 9, repeated at lines 302 and 335)
- Internal only: three entities work together. NextWave Infinium "Owns the product & IP"; Aspiro Management Consultants "Owns the client relationship"; ATS5E is the "Technology & delivery partner". Aspiro / ATS5E "operate under a share-of-sales agreement with Infinium". (GTM, slide 6. Strictly confidential, not for the site)
- Internal only: collateral status lists "One-pager & brochure", "Pitch & sales deck" and "8-min product walkthrough" as already existing. (GTM, slide 13)
- No founding date, headcount, office address or named customer appears in any of the six sources.
- CEO David Aston is not named in any of the six source files. (checked across all six sources)

## Message and positioning statements (verbatim lines that say what QBricks is)

Latest (ONE-PAGER):

- Page title: "QBricks: streaming data for AI" (ONE-PAGER, line 5)
- Headline, verbatim: "Accelerate AI adoption with streaming data." (ONE-PAGER, line 62. The source breaks the line after "adoption")
- Lede, verbatim: "AI is only as good as the data behind it, and in most organisations the right data takes months to reach the people building models. QBricks delivers governed, streaming data products in hours, on far less compute." (ONE-PAGER, line 63)
- Section label and heading: "Why AI stalls" / "The model waits on the data." (ONE-PAGER, lines 68 and 69)
- Three cards: "Today: Waiting on pipelines" / "QBricks: Built from metadata" / "EOS, the engine inside: Streaming, no Spark". (ONE-PAGER, lines 72 to 84)
- Section label and heading: "What changes" / "The right data, fast, at lower cost." (ONE-PAGER, lines 97 and 98)
- Four benefit headings: "AI projects that keep moving", "A compute bill you can forecast", "Governed from the start", "Nothing to rip out". (ONE-PAGER, lines 100 to 103)
- Close: "Test it on your own data." (ONE-PAGER, line 109)

Older (all dated 26 Jun 2026):

- "QBricks is the governed, secure metadata management platform that turns ungoverned lakehouse sprawl into auditable, AI-ready data, deployed in hours, not weeks." (WEBSPEC, line 43)
- Eyebrow: "AI-enabled metadata management for financial services". Headline: "Your AI is only as trustworthy as the data beneath it." (WEBSPEC, lines 37 and 40)
- "QBricks fixes the layer everyone else skips, the governed metadata foundation that makes AI, analytics and regulatory reporting trustworthy." (WEBSPEC, line 68)
- FAQ answer: "An AI-enabled metadata management platform that builds and deploys data quality and ETL workflows through Data Contracts and Data Products, automating much of the metadata process." (WEBSPEC, line 308)
- "QBricks enables the development and deployment of data quality and ETL workflows via the use of Data Contracts. It is an enterprise grade, cloud agnostic, and agentic enabled solution". (OLD ONE-PAGER, slide 1)
- "A.I. enabled metadata management" (OLD ONE-PAGER, slide 1)
- "Introducing QBricks: Your Comprehensive Metadata Management Solution" (OLD ONE-PAGER, slide 1)
- "QBricks enables Perpetual Metadata Management" (OLD ONE-PAGER, slide 1)
- "QBricks: AI-Enabled Metadata Management. The infrastructure for high-quality, governed, and trusted data." (AI-INFRA PDF, page 1. Draft)
- "An enterprise-grade, cloud-agnostic, and agentic-enabled solution." (AI-INFRA PDF, page 4. Draft)
- "Make Enterprise AI viable with QBricks." (AI-INFRA PDF, page 15. Draft, page has placeholders)
- "QBricks is your single source of truth when it comes to the data you use for development and testing." (TRANSCRIPT, P11)
- "QBricks really does represent a revolution in data management." (TRANSCRIPT, P18)
- Internal one line: "An AI-enabled platform that connects to the data banks already hold, builds governed, quality-checked data products against open Data Contracts, and does the heavy processing locally, without Spark." (GTM, slide 4. Internal only)
- Internal category claim: "The governed metadata layer that de-costs the lakehouse and makes AI safe to ship." (GTM, slide 10. Internal only)

---

## Disagreements

- What QBricks is. ONE-PAGER: "QBricks delivers governed, streaming data products in hours, on far less compute" under the title "QBricks: streaming data for AI" (lines 5 and 63). Older sources: "the governed, secure metadata management platform" (WEBSPEC, line 43) and "A.I. enabled metadata management" (OLD ONE-PAGER, slide 1). The ONE-PAGER uses the word metadata once ("built from metadata", line 79) and never calls QBricks a metadata management platform.
- Who it is for. ONE-PAGER names no sector or region, only "most organisations" and "data scientists" (lines 63 and 74). WEBSPEC is written for "banks and financial institutions across the UAE and wider GCC" (line 3) and GTM is a UAE banking plan (slide 1).
- Size of the saving and what it is a saving of. ONE-PAGER: "up to 85%" "less compute per job moved to EOS", an estimate (line 93). WEBSPEC: "~70% lower cost than manually built workflows" (line 52). GTM: "~70% lower compute cost" (slide 4). OLD ONE-PAGER and AI-INFRA PDF: "70% Cost reduction" with no basis stated. So the older 70% is described both as cost against manual build and as compute cost.
- Speed claim wording. WEBSPEC and GTM: "Deploy in hours, not weeks" (WEBSPEC, line 51; GTM, slide 4). AI-INFRA PDF: "Deploy in Hours, Not Months" (page 4) and "Hours to Deploy (vs. months of manual effort)" (page 5). TRANSCRIPT: "minutes, not months or years" (P16). ONE-PAGER: "in hours, not months of waiting on pipelines" (line 100). GTM also says "value in hours, not quarters" (slide 14).
- Works-with list. ONE-PAGER: "Databricks, Microsoft Fabric, Snowflake or your own database" with no mention of Quantexa (line 103). WEBSPEC: "Databricks, Microsoft Fabric, Snowflake and Quantexa" (line 310). AI-INFRA PDF page 11 and OLD ONE-PAGER body text mention only Databricks and Microsoft Fabric.
- Quantexa. Five older sources lead on the embedded Quantexa Trust Score and "99% data matching accuracy". The ONE-PAGER does not mention Quantexa or the 99% figure at all.
- The engine. ONE-PAGER names "EOS, the engine inside" and describes it as streaming (lines 82 to 84). No older source names EOS. Older sources describe "local compute" and "Spark-free processing" (TRANSCRIPT, P11; GTM, slide 2) and do not describe the engine as streaming, although TRANSCRIPT P7 mentions "data streams" and P16 says data products can be "streamed directly".
- Benchmark evidence. ONE-PAGER gives dated, conditioned figures (50.6s per TB, 14.5s, 1.81×, run of 29 Sept 2026). Older sources give only "5 million record test" "in just over a minute on a 16 gigabyte laptop" (TRANSCRIPT, P11) and unconditioned headline numbers (95%, 70%, 99%). The older headline numbers (95% fewer data issues, ~70%, 99%) do not appear in the ONE-PAGER.
- Spark comparison inside the ONE-PAGER. The stat reads "1.81× Spark's query speed" (line 92) while the footnote says "the Spark time is an estimate, not a measured run" (line 112). Both are in the same file; anyone reusing the stat needs the footnote.
- Call to action and contact. ONE-PAGER: "Test it on your own data" and "qbricks.ai/contact" (lines 109 and 110). WEBSPEC: "Request a demo" and "sales@infinium.consulting" (lines 45 and 25).
- Company name. ONE-PAGER: "A product of Infinium" (line 60). WEBSPEC: "Infinium Consulting B.V., operating under the NextWave Infinium identity" (line 296). GTM footer: "QBricks · NextWave Infinium".
- Naming competitors and partners. WEBSPEC says "No commercial or delivery partner is named anywhere on the website" (line 9) yet includes a comparison table naming "Collibra, Purview" (line 251). GTM names Aspiro, ATS5E and competitors throughout, and is marked strictly confidential.
- Length of the walkthrough video. TRANSCRIPT says "In the next five minutes" (P4) and later "In 8 minutes we have shown you" (P18). GTM calls it the "8-min product walkthrough" (slide 13).
- Security wording. WEBSPEC: "Databricks- and Microsoft-level security" (line 103). AI-INFRA PDF: "Adheres to Databricks & Microsoft Level Security standards" (page 9). The ONE-PAGER makes no security claim.

## Draft, placeholder and internal-only flags

- AI-INFRA PDF is a NotebookLM generated deck (watermark on every page). Page 15 contains "[Website URL Placeholder]", "[Contact Email Placeholder]" and a stray word "Inter". Treat as a draft, not as approved copy.
- TRANSCRIPT P9 says "For our Contoso clients, you can really understand data readiness for use in the Contoso models." The name Contoso appears nowhere else in the six sources. It may be a transcription error or a stand-in name. Unverified; do not reuse.
- TRANSCRIPT is cut off at the start and the end, and it is a spoken script ("lightningly fast", "DataBricks"). Good for product flow and feature names, weak for exact claims.
- GTM is marked "STRICTLY CONFIDENTIAL · Q3 2026". Slide 9 calls its bank list "Indicative, partner-built list, to be confirmed". Nothing in it is cleared for public use.
- WEBSPEC lines 132, 258, 302 and 337 are notes to the team, not site copy. Line 288 says to "flag any prospect-specific or new statistic for verification before publishing".
- OLD ONE-PAGER: the trademark is stated as "(pending)". The heading "Flexible Deployment Options" has no clearly matching body text in the extracted slide, and the slide spells "Embeded Quantexa Trust Score" with one d.
- ONE-PAGER: the 85% figure is labelled an estimate twice, and the footnote says results "are not audited". The figures are real runs with stated conditions but are self-reported.
- Feature and module names that appear only in TRANSCRIPT (Q Studio, Observatory, Capstone, Knowledge Hub, discovery module, agent "Stanley") are not confirmed by any other of the six sources. "Observatory" also appears once in GTM slide 11 ("a free Observatory data-quality audit").
