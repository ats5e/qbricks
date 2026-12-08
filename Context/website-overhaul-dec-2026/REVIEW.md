# Website overhaul, December 2026: review

Branch `site-overhaul-dec-2026`, cut from `main` at 37bfcdb. Committed locally in logical groups. Not pushed, merged or deployed.

Supporting files, all in this folder: `STRATEGY.md` (the agreed story), `PRODUCT-TRUTH.md` (every claim with its source), `BASELINE-COLD-READ.md` (the old homepage scores), `discovery/` (raw findings and builder reports) and `review/` (the full output of both review rounds, plus the rendered text of every page as reviewed).

## 1. The one sentence

> QBricks is a streaming data management platform: it turns the data in your systems of record into governed data products for AI, in hours, not months, on far less compute.

Headline, from David's one-pager: "Accelerate AI adoption with streaming data."

## 2. Sitemap, old to new

One page removed. Every other URL is unchanged.

| Old URL | New | Note |
|---|---|---|
| `/` | `/` | Rebuilt |
| `/product` | `/product` | Now "How it works" in the navigation |
| `/product/machine-learning` | same | |
| `/product/agents` | same | |
| `/eos` | same | Kept in the top navigation |
| `/solutions` | same | Now "Use cases" in the navigation |
| `/solutions/data-products` | same | |
| `/why-qbricks` | **removed, 301 to `/product`** | Redirect in `deploy/siteground.htaccess` and `next.config.ts`; removed from sitemap, navigation, footer and all links |
| `/integrations` | same | |
| `/sustainability` | same | |
| `/resources` | same | |
| `/resources/cost-calculator` | same | |
| `/resources/10-reasons-why` | same | |
| `/resources/qbricks-databricks`, `-snowflake`, `-fabric`, `-cloudera`, `-alteryx`, `-quantexa` | same | |
| `/resources/whitepapers/[slug]`, `/resources/insights/[slug]` | same | Templates only; article text untouched |
| `/about`, `/contact`, `/privacy` | same | Privacy text untouched |

Navigation: How it works · EOS · Use cases · Resources · About · Request a demo.

## 3. Homepage first screen, before and after

**Before**

> Significantly reduce your compute costs.
> QBricks combines a high-performance SQL engine with the tools to manage, govern and provide AI ready data.
> Powered by EOS, designed to reduce unnecessary decoding, data movement and join processing.
> [Evaluate your workload] [Explore the benchmarks]

**After**

> Accelerate AI adoption with streaming data.
> QBricks is a streaming data management platform. It takes the data in your core systems, such as core banking and payments, checks it, and delivers it to your AI teams as governed data products, in hours, not months, on far less compute.
> For banks and financial institutions. It runs alongside Databricks, Microsoft Fabric, Snowflake or your own database. Nothing to rip out.
> [Request a demo] [See how it works]
> Or test it on your own data: give us one real data job and we will show you the compute bill before and after.

### What each persona said QBricks is, after the first screen only

Fresh agents each time, given only the homepage text. Full answers are in `BASELINE-COLD-READ.md` and `review/round-2.json`.

| Persona | Before | After | Clarity before | Clarity after |
|---|---|---|---|---|
| Bank CEO or COO | "Some sort of database software that is supposed to lower IT computing costs and help with AI data, probably something for my technology people rather than me." | "Software for banks that takes information out of our main banking systems, checks it, and hands it to our AI people faster and more cheaply than we do it today." | 2 | 3 |
| CFO | "Some sort of database software that says it will cut my data processing bill by an unstated amount." | "Software that sits next to the data platform a bank already has, pulls data out of core banking and payments, checks it, and hands it to the AI teams faster and supposedly using much less paid-for computing power." | 2 | 3 |
| Chief data officer | "A SQL engine with some governance tooling attached that claims to cut my compute bill, though I cannot tell whether it replaces or sits on top of what I already run." | "A streaming data pipeline layer that pulls data out of a bank's core systems, validates it and hands it to AI teams as governed data sets, sitting beside the lakehouse I already have and claiming to do so on much less compute." | 2 | 4 |
| Enterprise data architect | "Some sort of SQL query engine with governance tooling attached … I cannot tell what it runs on, what it replaces, or what EOS is." | "A streaming data pipeline and data-quality layer for banks that pulls changes from core systems, validates them, and lands them as governed data sets beside your existing lakehouse or warehouse, claiming to do it faster and on much less compute." | 2 | 3 |

**Pass test:** all four state what QBricks is in one sentence that matches the strategy after the first screen alone, and all four name a next step. Passed. Before, the CEO's next step was "close the tab"; now the CEO and CFO would forward it and take up the one-job test, and the CDO and architect would click "See how it works".

**What the scores still say.** Nobody scored 5. The remaining complaints are the same from every reader and none can be fixed with copy: no customer names, no price or net saving after the fee, "hours, not months" is an aim and not a measured result, and the terms "streaming" and "compute" still read as jargon to the CEO. See section 6.

One persona per main page, second round: `/product` 4 (CDO), `/eos` 3 (architect), `/solutions` 3 (CEO, was 2), `/integrations` 3 (architect), `/resources` 3 (CFO), `/about` 3 (CEO, was 2).

## 4. Page by page

- **Homepage.** Rebuilt as one story in eight sections: first screen, how it works in four steps (Connect, Check, Build, Deliver), three pillars, EOS figures with their basis, nothing to rip out, use cases, Infinium, closing offer. The MIT paragraph, the three industry stat tiles and the before/after band are gone: they were about the market, not about QBricks.
- **`/product` (How it works).** Rewritten around the same four steps, one section each, then where it runs and what you can do on the data. Six animated components removed. Technical depth sits here, one click below the homepage.
- **`/product/machine-learning`, `/product/agents`.** David's substance and figures kept. Glossary fixes only (EOS is "the engine inside QBricks", not "SQL engine" or "layer"), plus the sourced line that a person approves every change the agents propose.
- **`/eos`.** David's numbers and tables untouched. Added a line placing EOS inside QBricks, the shared closing block, and honest labels that match his own footnotes: "up to −85% (our estimate)", "estimated" on the Spark comparison, "derived" on the TPC workloads, nine machines beside the 50.6 s figure, and a note that the ingestion and pipeline figures come from two separate runs. Pink wash removed from the "With EOS" card.
- **`/sustainability`.** Numbers untouched. The example is now labelled as illustrative and modelled, not a client result. Table stacks into cards on a phone (it was cut off).
- **`/solutions` (Use cases).** Opens by saying what QBricks is, defines data product, data contract and lineage once, six cards each with "the aim". Card for ESG is now "Credit risk". Cards line up across a row.
- **`/solutions/data-products`.** Two unsupported phrases removed (section 7). Otherwise David's October wording.
- **`/integrations`.** Rewritten as "Nothing to rip out": what QBricks takes on, what your platform keeps, how data is handed over, then the platform cards. Diagrams and spotlights removed.
- **Six platform pages.** One shared template, titled "QBricks with <platform>": the same four steps, with only step four changing per platform. Repeated "complementary, never competing" lines removed.
- **`/resources`.** Hub reordered to lead with the data products paper. Adds a short questions section (what it is, does it replace my platform, how fast, what is a data contract) with structured data.
- **Cost calculator.** Labelled "Example inputs, not results" above the total; says the result leaves out the QBricks fee. Slider styling and alignment fixed.
- **`/resources/10-reasons-why`, white paper and insight templates.** Metadata, buttons and closing block aligned to the one call to action. Article text untouched.
- **`/about`.** Says who is behind QBricks (Infinium) without repeating the pitch three times. "Our mission" became "Why we built it" because the line is not the sourced mission.
- **`/contact`, 404.** Copy only. Form and backend untouched.
- **Shared.** `src/lib/story.ts` holds the call to action, closing block, four steps and the one-line description, so they cannot drift. New navigation and footer. New share card (`public/og-image.png`) with the new headline.

## 5. Decisions taken without asking, and why

1. **Worked in a separate git worktree** (`../qbricks-next-site-overhaul`) so the main checkout stayed on `main` with Jack's uncommitted white paper work untouched. Nothing of his is in these commits.
2. **Headline is David's one-pager line, unchanged.** It was already his words for the 3 November message.
3. **"For banks and financial institutions" on the first screen.** Every use case and paper is about banking, and all four baseline readers could not tell who it was for. His one-pager names no sector, so this is listed for him.
4. **First screen says "core systems, such as core banking and payments"** where the glossary term is "systems of record". The CEO persona did not know the term; the glossary term is used from the next section on.
5. **EOS stays in the top navigation** with its own homepage block, as supporting proof under the lead message.
6. **`/why-qbricks` removed.** It repeated the homepage and `/product`. Redirected in both places.
7. **Navigation labels:** "How it works" and "Use cases" in place of "Product" and "Solutions". URLs unchanged.
8. **One call to action, "Request a demo",** with one secondary, "See how it works". 22 wordings existed before. "Evaluate your workload" became the plain offer in the closing block.
9. **David's figures on `/eos` and `/sustainability` kept even where the fact check found no basis** (−90%, the 60M × 15M join, 16 GB per billing unit, "best-in-class", −96%, 300 pipelines, the Belgium comparison). The brief says keep his numbers intact; the reviewers said remove. They are kept, labelled no more strongly than their footnotes allow, and listed in section 6 for him to decide.
10. **"In hours, not months" is now called a stated aim** wherever it sits near the benchmarks, because no measured client timing exists.
11. **Use case lines framed as aims, not outcomes.** No customer evidence exists.
12. **Homepage MIT paragraph and industry stat tiles removed.** Restraint, and they were about someone else.
13. **Lint configuration changed.** `npm run lint` failed on `main` with about 4,000 problems because it linted build output and asset folders. Those folders are now ignored and the three real errors in source were fixed.
14. **White paper titles and bodies not edited.** They mirror the PDFs, which are out of scope, and Jack has uncommitted changes to that file.
15. **Unused animation CSS left in `globals.css`.** Nothing renders it. Removing it is safe but touches a large shared file; left as a tidy-up.

## 6. Needed from David

The site is written without each of these. Grouped; the full lists are in `STRATEGY.md` section 9 and `review/fix-round-1.json`.

**Asked for by every reader, absent from every source**
1. Customers, case studies or references. None exist in any source.
2. Price and commercial model. The site says only that the fee is separate and savings are subject to the gain share. Readers cannot work out a net saving.
3. "In hours, not months": what starts and stops the clock, and any measured client timing.
4. Streaming evidence: every benchmark is a batch test. No latency or freshness figure exists.
5. Terms of the one-job test: where it runs, on what data, how long, at what cost.
6. Security certifications, support terms, supported source systems and how change is captured.
7. Who the customer contracts with (QBricks or Infinium), and anything about the team.

**His own figures that the fact check could not source (kept, his decision)**
8. `/eos` "−90% cost per workload vs managed Spark": no basis anywhere, and it is a cost percentage beside a note that cost savings are not shown.
9. `/eos` "60M × 15M rows in less than a second": no hardware, data set or date.
10. `/eos` "Every Spark billing unit comes with a fixed 16 GB of DRAM": one vendor's unit in one paper line.
11. `/eos` "Best-in-class ingestion" and "Best-in-class pipeline builds": no measured comparison exists.
12. `/eos` Spark comparison ("No Spark", "1.81× Spark's estimated speed"): a named comparison on his own page, against an estimated Spark time. Keep, or numbers only?
13. `/eos` "From system of record to data product in minutes": the page now notes this adds up separate engine timings.
14. `/eos` rounding: 71 against 71.2 TB an hour, 12 against 12.08 TB. May we use the precise figures throughout?
15. `/sustainability` −96% annual platform cost: $7,300 does not match the same machine at about $31 a day on `/eos`.
16. `/sustainability` "a typical tier-2 bank runs ~300 pipelines", the Belgium comparison, "a fifth of forecast capacity" and "1.4 passenger cars": no source for any.
17. Baseline for "up to 85% less compute": relative to what, on what hardware.

**Wording to confirm**
18. "For banks and financial institutions" on the first screen.
19. "One committed line item": committed to whom? Readers took it as a commitment they make.
20. Agents page: does the crew "run your data governance", or propose while a person approves? Both are now on the page.
21. Machine learning page: are graph neural networks, prediction sets and production models shipped? Is Wonderful content to be named on the agents page?
22. Partner status for the seven logos (now captioned "Platforms and tools QBricks works with"), and whether "our partner, Quantexa" is confirmed.
23. Three white paper titles on the hub name a partner as the problem, and one uses "stuck": the Databricks Bronze layer paper, the Microsoft Fabric paper and the Spark hedge paper. Retitling means changing the PDFs.
24. `/solutions/data-products`: the page says both "use cases 1, 2 and 5" and "1 and 3" share the foundation.
25. AMLR spelled out on first use; card order on `/solutions` (it opens on a regulation deadline).
26. The 10 reasons video: its voice-over is recorded as saying "no more pipelines", which the site no longer says.
27. Cost calculator opening inputs (30 people to 1, €300,000 to €30,000): a source, or open at zero.
28. A stable link to the MIT report.

## 7. Claims removed for lack of a source

- "Cuts false positives, often by 30 to 60 percent" (data products). Now "aims to cut".
- "Within minutes" for DORA incident classification. A latency promise with no source.
- "Our partner, Quantexa" on the KYC and Fraud cards. Sourced for one use case only; now one "works with" line.
- "Apache Polaris, the open catalog Cloudera has adopted". A statement about someone else's product decision.
- "Open formats, which any platform can read". Now "open, portable formats, such as Delta and Iceberg".
- "Forecastable to the euro". No price is published.
- "Benchmarked against recognised industry standards" and "Results available on request". No independent validation exists.
- "86.6 BN records validated". The basis says eight of eight tables validated; now "ingested".
- Flat "−85%". Now "up to −85%, our estimate", as his footnote says.
- "A bank's FCRM pipeline". Implied a client; now an illustrative example.
- "Why 95% of AI use cases fail" (insight title). Now the wording of the report it cites.
- "Your compute bill becomes one committed line item". Narrowed to the compute bill for pipeline work.
- Agents "only help with metadata" and "isolated from your data". Now the source wording.
- "We built QBricks for banks". Now "Today we focus on banks and financial institutions."
- "Complementary, never competing" on six platform pages, and "the five places banks get the most" as an asserted fact.
- From the old site: "no cloud requirement", "small engineering team", the $650B, 100x and 2x industry tiles.

## 8. What was checked, and the results

About 60 agent runs across discovery (11), strategy review (5), build (6), review round one (16), fixes (7), rendered check (4) and review round two (12).

| Check | Result |
|---|---|
| `npx tsc --noEmit` | Pass |
| `npm run lint` | Pass: 0 errors, 2 warnings, both in old helper scripts at the repository root (`fix_newlines.mjs`, `fix_use_client.mjs`) |
| `STATIC_EXPORT=1 npm run build` | Pass, `.htaccess` emitted |
| Internal links and anchors | 1,439 checked in the export, 0 broken |
| Redirect for `/why-qbricks` | Present in `.htaccess` and `next.config.ts`; absent from sitemap and all links. Not tested on a live server |
| Cold read retest | Pass on all four personas (section 3) |
| Fact check | Round one: 9 must-fix, about 30 should-fix. Round two: all fixed or kept by decision 9; six wording items found and fixed |
| Consistency | One story, one call to action, glossary held. Round two clean apart from items fixed |
| Rules | No dashes, no plain-text QBricks, no "A.I.", no DAVE, no new scroll animation in main pages. Round two: no must-fix or should-fix |
| Rendered check | Every route at 1440, 1280, 1024 and 390: no overflow, no blurred or broken images, no console errors except the Vercel analytics script, which does not exist on a local server. Reviewers looked at every screenshot; their findings were fixed and the main pages re-captured at 1440, 1024 and 390 |

### Still open

1. **Two unlinked files are served from `public/` on `main` today and on this branch:** `public/assets/qbricks-gainshare-calculator_6.html` (an internal gain share negotiation calculator) and `public/assets/Website graphics /_ds/` (design system files). Nothing links to them, but they are reachable by URL. Not moved, because they predate this work. Worth removing from `public/`.
2. **White paper thumbnails are not all on white.** About half sit on grey gradients. Needs the images re-exported.
3. **The EOS ingest diagram scrolls sideways below 1280px** so its labels stay readable. A stacked version would mean rebuilding the graphic.
4. **Snowflake page:** the Deliver card is longer than its three neighbours at wide widths.
5. **The fixes after the second rendered capture** (a few sentences and the secondary button on four closing blocks) were checked by build and link check, not by a third full screenshot sweep.
6. **White paper article text** still contains five en dashes and the word "stuck" in one title. Out of scope with the PDFs.
7. **Preview config.** A hook stops this session editing `.claude/launch.json` in the main checkout, so no preview entry was added for the worktree. To run it: `cd ../qbricks-next-site-overhaul && npm run dev`.

## 9. Changes after David's meeting, 7 December 2026

Detail is in `STRATEGY.md` section 11.

- **Databricks off the site.** Removed: homepage logo, `/resources/qbricks-databricks` (301 to `/integrations` in both redirect files, out of the sitemap), the platform cards on `/integrations` and `/resources`, the named platform lists in page copy and metadata, and the pill in the EOS ingest graphic. Left as asked: white paper and insight articles, including the white paper card on the resources hub whose title names Databricks.
- **Compute leads.** Headline back to "Significantly reduce your compute costs." Homepage, tab title, share card, footer line and the top of `/product`, `/solutions`, `/integrations`, `/about` and the resources questions now lead with capped, fixed compute, then speed as an aim.
- **Simpler first landing.** Homepage cut to hero, the cost in three points, how it works, nothing to rip out, use cases, Infinium and the closing offer. The four-figure EOS block and the two lists moved off the homepage.
- **Imagery and motion.** Two brand images on the homepage and a gentle fade as sections scroll in.
- **Cold read, two fresh readers on the new homepage.** CEO: "Something that prepares our data for AI on one computer instead of many, so the processing bill is smaller and fixed." First screen 3 of 5, whole page 3.5, "short and easy to skim". CFO: first screen 3.5, whole page 3. After their reads the 85% estimate moved onto the first screen, the nine-machine test figure came off the homepage, and the gain share card now says the fee is separate from the capped compute cost.
- **What the CFO still cannot work out:** the gain share percentage, who measures the saving and against what, and whether the $31 a day is paid to the cloud provider. None of this is in any source. Needed from David before the model can be stated more firmly.
- **Checks:** tsc pass, lint 0 errors, static export pass with `.htaccess`, 1,403 internal links with none broken. Screens checked by eye on desktop and phone for the homepage only; the full four-width screenshot sweep was not rerun.


## 10. Final pass, 7 December 2026 (third and fourth review rounds)

Jack asked for one last multi-agent pass on function, look and messaging. Twelve fresh reviewers audited the site (round 3, `review/round-3.json`), four fixers applied the findings (`review/fix-round-3.json`), nine fresh reviewers checked the result (round 4, `review/round-4.json`) and a last fixer applied what they found.

**What changed**

- **Homepage.** First screen cut to headline, one paragraph, two buttons and one line. The cost section now shows three large figures (Up to 85%, 1 machine, Fixed), gives the reason one machine costs less, and explains the two separate bills: the compute bill (capped and fixed) and the fee (a gain share). Step texts are in plain words. Motion: staggered reveals and a count-up on the 85%.
- **Hidden content bug fixed.** Every block wrapped in `Reveal` was invisible for visitors with reduced motion switched on. The server HTML is now visible by default and animation is applied only on the client.
- **Hero Q.** A still image (`public/assets/brand/hero-q.webp`) shows at once and stays if WebGL is unavailable. One instance is mounted, not two.
- **Navigation.** "Cost" added, pointing at the calculator. Active states corrected. Mobile menu finished (Escape, scroll lock, aria).
- **Claims tightened.** "One machine" is scoped to pipeline work. "$31 a day" is stated as the list price of the machine in our own test. Capped and fixed is scoped to the compute bill for the work moved. "Hours, not months" is an aim everywhere.
- **Sub-pages.** Each hero now says what that page is for. The superseded "accelerate AI adoption" heading on /about is gone. /product links mechanism to saving. FAQ has three cost questions. Contact form comes first on phones, says what happens next, and the job field is optional. The calculator has "Request a demo" beside its result and its slider is capped at 85%. /eos has a plain-words introduction in front of David's figures, which are untouched.
- **Live host.** `deploy/siteground.htaccess` no longer serves the homepage for unknown URLs: it returns the 404 page. Folder URLs without an index redirect to /resources.
- **Clean-up.** Dead CSS, the film-grain layer and hidden scrollbar removed. Focus ring, button hover contrast and metadata lengths fixed.

**Checks:** tsc pass, lint 0 errors, static export pass with `.htaccess` and `404.html`, normal build pass. No "Databricks" or "Unity Catalog" in any non-article page of the export. Screens captured at 1440, 1024 and 390 after each round; the homepage at 1024 was also checked in a real browser.

**Cold reads after the fixes.** CEO first screen 4 of 5 (was 3), whole page 3. CFO, CDO and architect 3 and 3. What they still ask for is not in any source: a worked example in money, the gain share terms, what happens if the one machine fails, the largest workload tested, named connectors.

**Left as they are**

- White paper pages keep their own titles, including the two that name Databricks or Spark (David: article mentions stay). Only the cards on /resources show display titles.
- Grey-background white paper thumbnails (image files).
- Vercel Analytics still loads on the SiteGround export, where its script does not exist (analytics was out of scope). Fix: render `<Analytics />` only on Vercel.
- Unlinked files still published from `public/`: `assets/qbricks-gainshare-calculator_6.html` (names Databricks and states gain share terms), six Databricks logo files and `assets/Website graphics /`. Removal was not permitted in this session; delete before the next upload.

**Needed from David**

- Gain share terms: the homepage says 'Our fee is a gain share: a share of what you save. We are paid from what you save.' Confirm that gain share is the whole fee, or whether a fixed fee also applies (a published white paper describes a fixed, containerised fee).
- Confirm that 'capped and fixed' (one machine, sized once, committed) is how the compute bill is sold today.
- $31 a day is about $11,300 a year, but /sustainability gives $7,300 a year for the same machine. How was the $7,300 derived? The homepage now shows the $31 figure.
- The homepage states 'Our aim is data ready in hours, not months' as an aim in the how-it-works intro. Confirm he wants this supporting point on the homepage.
- Infinium line now reads 'Infinium delivers data, AI and transformation programmes, and built QBricks for that work.' Confirm the wording.
- The closing offer promises: pick one real data job, we run it, we show the compute bill before and after, and the bank decides what happens next. Confirm QBricks will run this test for any prospect who asks.
- Hero Q: to guarantee the first screen is never half empty, the Q now appears finished at once (a still image, then the live 3D version takes over on the same frame). The opening animation where the bricks fly in and build the Q on load no longer plays; bricks still swap in and out one at a time and the Q still tilts to the pointer. Is that acceptable, or do you want the build-in back? Bringing it back means the still can only be a fallback for no-WebGL and reduced-motion visitors.
- Infinium lockup: the cube now sits flat to the left of the word, not behind the letters with a blue glow as on the Infinium site. This was needed for it to be legible at footer size on white. Please confirm Infinium is happy with this arrangement of its mark, or supply an official small-size lockup file.
- Navigation: "Cost" now links to the cost calculator, because no other cost page exists and URLs must not change. Confirm the calculator is the right landing page for a CFO clicking "Cost".
- The footer now shows sales@infinium.consulting and "Amsterdam and Dubai" on every page (both taken from the contact page). Confirm that address should be site-wide.
- Default search description is now: "QBricks runs the data pipelines that get your data ready for AI on one machine in place of a cluster. The compute bill for that work is capped and fixed." Confirm the wording.
- Is qbricks.ai served only from SiteGround, or also from Vercel? This decides whether analytics counts anything on the live site and what the privacy page should say about it.
- Streaming (PRODUCT-TRUTH D9): what does 'streaming stays on the platform' mean? /integrations now says the platform keeps 'Large-scale engineering and your own event streaming', while QBricks moves changes from core systems. Please confirm or correct.
- Data products page: which data products share the foundation? The old footnote said 1, 2 and 5; card 05 (reference data) says it is the reference layer under 1 and 3. The footnote now says 'several of the five' until you confirm.
- Data products page: are you happy with the H1 'Five data products. One data foundation.' (was 'Five use cases...'), changed so the five are not confused with the six use cases on /solutions? Also with the new line saying the outcome beside each one is an aim, not a measured result.
- May 'capped and fixed' be stated as how the compute bill is sold today? It is used in the present tense on /integrations, /about and the five platform meta descriptions. Is the QBricks fee a gain share only, or can a fixed fee also apply?
- /about needs facts only you can supply (nothing was invented): names and roles of the people leading QBricks, when Infinium was founded, the kinds of programmes it has delivered (by type, no client names unless cleared), and whether 'offices in Amsterdam and Dubai' is right to state.
- /about: the new reason for building is 'Getting data ready for AI should not need a cluster', and the text says the compute bill 'rises each time work is added'. Please confirm this is how you want the founding reason put.
- 'Up to 85% less compute on each job you move' is on /product and /integrations as our estimate, and /product now gives three reasons for it (only changes move, bad data stops early, no cluster to coordinate). Please confirm the three reasons are the right basis and that 'Compute follows what changed today, not the size of what you already hold' is fair.
- Perpetual KYC card: wording now reads 'KYC checks move towards continuous review: an event, such as a change of owner, must update the customer record. Expect supervisors to ask for the data behind each decision.' Please have compliance confirm against AMLR.
- Reader questions the site cannot answer without you: named source systems and connectors, which governance catalogues are supported, what happens if the one machine fails and its scale limits, where the 'test it on your own data' job runs and how long it takes, and whether any customer or pilot can be referred to.
- /product Step 4 now says data products 'can be' registered in your governance catalogue (was 'are'). Confirm whether registration is automatic on Fabric and Snowflake.
- Agents and machine learning pages: your headline, subhead and body are unchanged, but the hero lead is now a placing line and your subhead sits in the first section under a new heading ('Three ways to put agents on governed data.' / 'Three ways to run machine learning on governed data.'). Please confirm.
- /eos '−90% Cost per workload vs managed Spark': no stated basis, and the page footnote says cost savings are not shown. Supply a basis line or agree to drop it.
- /eos 'complex joins (60M × 15M rows) in less than a second': no stated basis. Supply the test conditions or agree to remove.
- /eos features 08 and 09 'Best-in-class ingestion' and 'Best-in-class pipeline builds': unsupported comparatives. Reviewers suggest 'Ingestion at scale' and 'Fast pipeline builds'.
- /sustainability 'Annual platform cost $7,300' against '≈ $31/day' on /eos for the same machine: $31 a day is about $11,300 a year. How was $7,300 derived?
- /eos hero line 'From system of record to data product ... in minutes.' appears twice within one screen (hero foot and the next heading). Keep both or drop the hero one?
- Two white papers show different titles on the /resources index only: 'Getting past the Bronze layer.' (paper title names Databricks and uses 'stuck') and 'A hedge against the rising cost of memory and compute.' (paper title names Spark). Approve these, or say if the papers themselves should be retitled.
- /contact now says 'We reply by email to arrange a first call' with no response time. Confirm that is the real process, and whether a response time may be promised.
- Three progress bars were removed from the /eos benchmark cards (all were full width and carried no information). Say if you want them back.
- The /contact job field is now optional, so some requests will arrive with no job named. Confirm that is acceptable for sales.

## 11. Visual redesign, 7 December 2026

Jack: the four-step diagram "doesn't look good", the site should look "as slick as possible", take what works from the Infinium site (infinium-technology.com).

Carried over from Infinium: Outfit as the display face at light to medium weight with tight tracking (body stays Plus Jakarta); very large light figures and 01 to 04 numerals on hairline rows and columns in place of grey boxed cards; the pill button with its arrow in a white disc; a lighter white navigation bar and footer. Not carried over: upper-case letter-spaced labels and dark or tinted bands (brand rules).

The four steps (`HowItWorks.tsx`) are now a route line (core systems, QBricks, your teams) above four numbered columns. The same language was then applied to every page by four agents, visual only: no copy, numbers or links changed, apart from the "1." and "2." markers on the homepage fee panel becoming 01 and 02 numerals. Checked at 1440, 1024 and 390 in captures, and in a real browser for the homepage, /eos and the buttons.

## 12. David's eight new product pages, 8 December 2026

Source: David's draft "QBricks new site pages" (claude.ai artifact, eight pages: CLEAR, Bring your own cloud, Compute savings, Agentic Crew, Streaming data, Custom agents, Bring your own model, Built-in ML models). Jack: add it all where it fits and make it better.

Where it went:

- Eight pages under `/product/` (`clear`, `compute-savings`, `streaming-data`, `bring-your-own-cloud`, `agentic-crew`, `custom-agents`, `built-in-ml-models`, `bring-your-own-model`). Content is in `src/app/product/features.ts`, one layout in `src/app/product/FeaturePage.tsx`, one route in `src/app/product/[slug]/page.tsx`.
- Menu: "How it works" opens a panel listing every product page in three groups (`src/lib/productNav.ts`). "Cost" now opens Compute savings, which leads to the calculator. The same groups are indexed at `/product#explore` and in the footer.
- Homepage: a short CLEAR section (five letters) after the four steps; the cost section links to the measured results.
- Agents and Machine learning pages link down to the four new pages beneath them. Platforms and How it works link to Bring your own cloud.

Changed from the draft, and why:

- Databricks left out, following David's instruction of 7 December. "Analysts keep working in Databricks, Microsoft Fabric or Snowflake" became "Microsoft Fabric, Snowflake or your own database". The section "Query Unity Catalog tables without starting a SQL warehouse" is not on the site: it cannot be written without naming Databricks. Needs David's decision.
- "Capped compute, less the gain share" reworded to the cost canon: a capped compute bill for the work you move, and a fee that is a share of what you save.
- "If your compute bill does not fall, we do not earn" became "If your compute bill does not fall, there is no gain to share", because the homepage says compute is paid for separately from the gain share.
- "Infrastructure and workloads come up together from a single file, in hours" became "Our aim is hours, not months".
- The 50.6 seconds per TB headline now says it is the loading step alone, and gives the full run with checks (723.878 seconds, about 60 seconds per TB).
- Plainer wording for "no serialisation between stages", "separate streaming stack", "ML platform to stand up".
- The draft's "New in QBricks" strip and "New" footer column were scaffolding and are replaced by related-page links and the grouped menu. Calls to action follow the site: "Request a demo", with text links to the calculator and benchmarks.
- Every benchmark caveat in the draft is kept beside the figures, and both "Illustrative example" labels are kept.

For David:

- The new figures differ from the /eos page, which was left as it is: pipeline builds "about 15 seconds" (best 14.790) against 14.5 seconds on /eos; queries 144 to 210 seconds on three workers against 266.7 seconds on /eos. Say which set /eos should show.
- Absolute claims taken from the draft as written: "Your data never leaves your account", "QBricks does not train on your data and does not send it to a third party", "no per-token provider fees". Confirm each.
- The Agentic Crew page says verified actions may run unattended. The older Agents page says a person approves every change. Say which is right.
- New product names on the site: QCrew Workflows and QLabs.

## 13. Customer-friendly pass and full check, 8 December 2026

Jack: double check everything before the link goes to David and Ben, and make the site more digestible. Technical detail must not bog down the sale; the essence must carry through.

What changed:

- The eight new pages were rewritten for a senior, non-technical reader at a bank. One short paragraph per point. Terms such as ODCS, Parquet, Iceberg, SDK, JSON, point-in-time features and prediction sets are replaced with plain words.
- Compute savings now opens on the customer outcome ("A smaller compute bill, and one you can forecast."), keeps the three measured figures, and folds the full test detail and caveats under "How we measured". A short caveat stays visible beside the figures.
- Plain-language edits on How it works (steps 1 to 4), Agents, Machine learning, Use cases, Data products, Platforms, the questions on Resources, Contact and the homepage fee wording. "Runs as a container" and "tenancy" are now "runs inside your own environment".
- Checks: 1,649 internal links and anchors, titles, descriptions and the sitemap by script; a customer-read review and a fact and consistency audit by independent reviewers; all 28 pages captured at three widths.

Left for David (his /eos and /sustainability pages were not rewritten):

- /eos and /product/compute-savings show different results for the same tests (14.5 against about 15 seconds; 266.7 against 144 to 210 seconds). The "1.81x Spark" line is calculated from the older figure.
- /eos: "-90% cost per workload vs managed Spark" has no stated basis and no "our estimate" label; "in minutes" sits against "our aim is hours, not months"; "Best-in-class", "lightning speed", "A new era" are stronger than the rest of the site; Spark is compared by name throughout.
- $31 a day (about $11,300 a year) against "$7,300 annual platform cost" on /sustainability for the same machine.
- Agentic Crew: "waits for your decision" against "verified actions may run unattended". The older pages say a person approves every change.
- "Your data never leaves your account" against the option of an approved hosted model.
- Whether "such as Wonderful" should stay on the Agents page.

## 14. EOS page rewritten for customers (8 Dec 2026, at Jack's request)

The EOS page now reads like the rest of the site. Layout and the ingestion diagram are unchanged.

- Figures now match David's 8 Dec results on Compute savings: 50.6 seconds per TB (nine machines and a coordinator), about 15 seconds (best 14.790, median 15.852), 144 to 210 seconds (three machines and a coordinator). The older 14.5 s and 266.7 s are gone, including from the diagram and the Resources question.
- Removed, for David to restore with a basis if he wants them: "1.81× Spark's estimated speed" (derived from the old 266.7 s), "−90% cost per workload vs managed Spark" (no basis), "complex joins (60M × 15M rows) in less than a second" (no basis), "9.5% gain from table statistics", "Best-in-class", "lightning speed", "A new era in data management", and "in minutes" (now "Our aim is hours, not months").
- Spark is no longer named. The comparison is with "a cluster".
- Nine technical tiles became six plain ones. DataFusion, Arrow, Vortex, Rust and the contract standard sit in an "Under the bonnet, for your engineers" fold. Exact test figures sit in a "How we measured" fold.
- Not changed: the Sustainability page ($7,300 a year against $31 a day is still open).

## 15. David's updated draft (8 Dec 2026, afternoon)

David edited the artifact again. The update is wording only: no new facts, figures, pages or sections. About 30 lines changed, mostly replacing "build/built" and a few idioms. The matching lines on the site now follow his new wording (for example "gathers the evidence", "every figure that depends on it", "You choose what moves", "train a model", "as confidence grows"). Lines the site had already rewritten in plainer words were left as they were. The Databricks and Unity Catalog lines are still held back.

## 16. The 85% estimate removed (David, 8 Dec 2026, 14:24)

David asked to drop the 85% estimate and say "significantly less compute". He expects a higher figure but does not want a percentage published at this stage. The figure is gone from every page: homepage hero and cost tile, How it works, Platforms, EOS, Sustainability, the Resources questions and the cost calculator copy. The calculator slider still runs from 0 to 85 and starts at 85, now labelled "your assumption". The white paper PDFs and articles were not changed.

## 17. Effectiveness review and "one machine" dropped (8 Dec 2026)

Four independent reviews (bank buyer, CFO, message discipline, sceptical evaluator) all said the site had partly lost its way: the hero held the compute lead, the middle had become a feature catalogue. David then asked to drop the single-machine claim.

- "One machine in place of a cluster" is gone as a claim on every page, in the meta descriptions and in the footer. The line is now "on EOS, our own engine, which needs significantly less compute than a cluster". Machine counts stay only in the "How we measured" test notes.
- Compute savings opens on the bill and the fee; "The budget" cards sit above the test results.
- The menu has three groups, cost first: Lower compute cost, Data you can trust, AI on your data (7 links, was 11). Agent and model detail pages stay on the How it works index and in the footer.
- The homepage CLEAR section is replaced by one link under How it works.
- How it works now says "You decide which changes need a person to approve them", matching Agentic Crew.
- "Not audited" said once per page; the seven-query point is only under How we measured.
- EOS no longer says QBricks "builds the pipeline in about 15 seconds and writes the data contract".

Still for David: sustainability −96% and $7,300; white papers (Databricks, −80%, 70%, fixed fee, audited savings); calculator headcount defaults; what happens if the engine's machine fails; a trust page (team, entity, certifications, pilots); one rule for data leaving the account (Quantexa, hosted models).
