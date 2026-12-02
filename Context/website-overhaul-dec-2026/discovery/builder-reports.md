# Builder reports (phase 3)

One agent per page group. Raw reports, used to write REVIEW.md.


## product

Rebuilt /product as "How it works" (plain server component, no animation): centred hero with the one sentence and Request a demo, the shared HowItWorks picture with what "hours" measures said once, four step sections (top-layer sentence from STEPS, then hairline depth rows answering the objections the strategy assigns to this page), "Where it runs", "What you can run on the data" (two cards plus one line to the 10 reasons video), and ClosingCta with no secondary. CopyPage (Machine learning, Agents) now has the "How it works" breadcrumb, a text "next" link and the shared ClosingCta; David's copy is untouched. Six components that carried old positioning or unsupported figures were deleted after confirming nothing else imports them. npx tsc --noEmit and npx eslint src/app/product are clean; no em or en dashes, no "A.I.", no plain-text QBricks in visible copy, no link to /why-qbricks. Not checked in a browser (next dev and build were off limits), so layout at 390 wide and the word mark at display size in the H1 are unverified visually.


### Page changes

- **/product**: Full rewrite. Hero: eyebrow "How it works", H1 "How QBricks works." (word mark), the strategy's one sentence, Request a demo button, hero-product.webp band. Then the HowItWorks picture with an intro that defines a data product and says once what the hours measure ("in hours, not months of waiting on pipelines") and what streaming means. Then four sections, "Step 1 · Connect" to "Step 4 · Deliver" (anchors #connect, #check, #build, #deliver), each with a plain heading, the STEPS sentence, a one-line intro and hairline rows of depth. Metadata title is now "How it works" with a four-step description. Why: The old page led with a jargon paragraph, a different five-step list and "Evaluate your workload"; cold readers could not say what the product does. The page now follows the homepage pattern and the same four step names.
- **/product (depth rows)**: Connect: what streams (only what has changed after the first load, in place of the nightly full reload; no latency claim) and the two routes in. Check: who agrees the rules (data contract, ODCS expanded, what a contract holds), what happens when a record fails, what Risk and Audit can see (before-and-after files). Build: the ETL layer explained, first mention "EOS, the engine inside QBricks", data products built from metadata (explained), lineage explained, what agents inside QBricks may change (a person approves every change). Deliver: open formats into Databricks, Fabric or Snowflake with the governance catalog explained, your own database, the Python SDK. Why: These are the objections the strategy assigns to /product (sections 3 and 6); every statement is taken from the sources cited there.
- **/product (lower sections)**: "Where it runs": container inside your environment, data never leaves your tenancy, the standard works-with line, the pipeline work you choose moves to EOS, "up to 85% less compute per job moved to EOS (our estimate)", text links to /integrations and /eos. "What you can run on the data": intro separating agents inside QBricks (metadata only, approved by a person) from agents you run on delivered data, two premium-card cards to Machine learning and Agents with text links, and one text link "Watch the 10 reasons video". Ends with ClosingCta, no secondary. Why: Answers "does it replace what I run, and where does it run" and places Machine learning and Agents as things you run on delivered data. Removed: FeaturesBento, the five-step "contract to audit trail" grid, the Agentic section, the routing and migration graphics and the bespoke closing block with "Explore use cases".
- **/product/machine-learning**: David's copy unchanged. Breadcrumb link reads "How it works"; old closing block replaced by a text link "Read about agents" and ClosingCta (with the secondary "See how it works"). En dash removed from the code comment only. Why: One call to action and one closing block sitewide; nav label alignment.
- **/product/agents**: David's copy unchanged. Breadcrumb link reads "How it works"; closing block replaced by a text link "Read about machine learning" and ClosingCta with the secondary. En dash removed from the code comment only. Why: Same as Machine learning.

### Decisions taken without asking

- Deleted all six candidate components rather than reuse any: FeaturesBento and CommandCentre carried "Real-time", "60+ governed agents" and "100% auditable" in a mock screen; flowGraphics carried "Est. compute cost 99% lower*", "10TRN records · 90 min" and "incremental CDC"; Agentic used "Governed Agentic Mesh" (a banned top-layer term) and animation; ComputeCost and DataJourneyDiagram belonged to the deleted /why-qbricks and repeat what the HowItWorks picture now says. A grep of src confirmed no other importer before each rm.
- Step sections use h-sub headings and hairline definition rows (the homepage use-case list pattern) so depth is scannable without cards or new graphics; the picture section and the two lower sections use h-section.
- No sentence says "we make no latency claim"; the page simply states what streams and promises no timing. Stating a missing figure in copy seemed worse than leaving it to the demo; listed for David instead.
- "Who agrees the rules" is answered "You do, up front, before any data lands", following STEPS ("rules you agreed in advance") and WP L258. Who drafts them is not in any source and is not stated.
- ODCS is described as "an open standard" only; the Bitol and Linux Foundation detail is from the June transcript only and was left out.
- Schema is written as "the structure of the data" and lineage is glossed as "the record of where the data came from and what was done to it"; governance catalog is glossed as "the place your organisation lists and controls its data". These are plain definitions of terms, not product claims.
- The Python SDK row drops the source's "in seconds" (no timing promises) and uses the truth sheet's safer wording "no waiting on engineering for each new data set" (D28).
- On /product the Agents card text is my own wording (build your own, connect your platform, and the page also introduces the crew inside QBricks) rather than David's standfirst, because his standfirst leads with the Agentic Crew, which is the inside-QBricks kind and would blur the distinction the brief asked for. Card titles remain his headlines.
- CopyPage keeps the "next" link as a text link above the closing block, relabelled "Read about agents" and "Read about machine learning" (plain verb naming the destination, replacing "Explore ..."). ClosingCta on the two sub-pages takes the secondary prop so readers can get back to How it works.
- The 85% estimate appears once on /product, in "Where it runs", in the required form, tied to "one machine in place of a cluster" for pipeline work only. No benchmark figures are repeated on this page; "Read about EOS" links to /eos.

### Claims removed or softened

- src/app/product/page.tsx: "A migration that once took 12 to 18 months becomes a matter of hours to days" removed with the migration section (no evidence, PRODUCT-TRUTH section 7).
- src/components/interactive/flowGraphics.tsx (deleted): "Est. compute cost 99% lower*" (asterisk with no footnote), the 70% / 30% workload split, "10TRN records · 90 min", "Est. 99% lower*" and the "incremental CDC" label.
- src/components/interactive/FeaturesBento.tsx (deleted): "Real-time, change-focused updates" and "enterprise scale on your desktop or container app".
- src/components/interactive/CommandCentre.tsx (deleted): mock screen claims "60+ governed agents across structured and unstructured data", "100% auditable", and the Capstone / Catalogue of Catalogues labels.
- src/components/interactive/Agentic.tsx (deleted): "Governed Agentic Mesh. Learns, recommends and executes with human approval"; replaced by the sourced, narrower statement that agents propose metadata and quality rule changes while isolated from the data and a person approves every change.
- src/components/interactive/ComputeCost.tsx (deleted): "blazing fast compute speed with very low cloud overhead. Minimal cloud compute. Major AI acceleration."
- src/app/product/page.tsx: old hero claims "difficult queries finish sooner", "local compute gets more useful analytics from your infrastructure", "SQL push-down" and "one right-sized node" removed; old step "Use a single file to deploy infrastructure and workloads in hours" removed (single-file deployment is a banned top-layer term and is not part of the four steps); old description "AI-enabled metadata management" removed from metadata.
- src/app/product/page.tsx: Python SDK wording softened from the source's "pull governed data products in seconds" to no timing.

### Needed from David

- Streaming evidence: /product step 1 says only that changes stream as they land and that only what has changed moves after the first load. A measured freshness or lag figure, and how change is captured from a system of record, would let the page answer an architect properly.
- How rules get written: the page says the customer agrees the rules up front as an ODCS data contract. Who drafts a contract, how long it takes, and what the quality score is made of are not in any source.
- Exactly what agents inside QBricks may change: the page says they propose improvements to metadata and quality rules, isolated from the data, and a person approves every change (one published paper). Please confirm that scope.
- "In hours, not months": the page says the hours measure the time to a new governed data product for the AI team. What starts and stops the clock, and is there a measured example?
- "Data never leaves your tenancy" and "the engine runs as a container inside your environment" rest on one published paper; please confirm for the product page.
- Delivery to "your own database, including one on your own premises": the only named example in the sources is Oracle. Which databases are supported?
- Machine learning page (his verbatim copy, not changed): "EOS, the QBricks SQL engine" differs from the sitewide "EOS, the engine inside QBricks"; "ODCS" is used without expansion; "the time to test and iterate falls significantly" has no figure; graph neural networks and prediction sets have no other source.
- Agents page (his verbatim copy, not changed): "a human in the loop", "governed foundation" and "governed layer" are terms the glossary retires elsewhere; "ODCS" unexpanded; "from day one"; Wonderful is named as a third-party platform (in the works-with sense); the QBricks API has no other source. The page also mixes the crew inside QBricks with agents run on delivered data; /product now explains the difference, but he may want the page itself to say it.
- The 10 reasons video is still linked from /product; its voice-over reportedly says "no more pipelines" (October triage), which conflicts with the hand-built pipelines rule.

### Requests for shared files

- src/components/sections/ClosingCta.tsx renders id="demo" and a border-t; fine as is. No change needed, noted only because /product's last section therefore has no border-b of its own.
- src/components/layout/Footer.tsx (not mine): please check it links Machine learning and Agents under Product as the strategy says, since the top navigation no longer reaches them and /product is otherwise their only entry point.
- src/app/sitemap.ts: no route changes from this group (/product, /product/machine-learning, /product/agents all stay). /product now has anchors #four-steps, #connect, #check, #build, #deliver, #where-it-runs and #on-the-data if other pages want to deep link (for example the homepage "See each step in detail").
- src/app/resources/10-reasons-why/page.tsx (another group): its title and description still read "10 Reasons Why QBricks" and "no runaway compute"; /product links to it as "Watch the 10 reasons video".

## eos

Both pages in my group are done in the worktree. `npx tsc --noEmit` and `npx eslint` are clean for my five files; nothing was built or rendered in a browser, so layout is unchecked visually. No en or em dashes, no "A.I.", no /why-qbricks links and no plain-text QBricks in visible copy remain in these files (the minus sign U+2212 in David's figures such as "−85%" is left as it is).

/eos keeps David's copy and every figure, label, basis line and footnote. The only changes are the placing line, the closing block, the retired /contact link, the animation placeholder and the metadata. /sustainability got a light edit: a plain opening sentence, a hero button, the EOS first mention with the approved saving wording, ranges without dashes, the shared closing block and aligned metadata. All modelled figures and the "modelled scenarios, not predictions" labelling are unchanged.

No components were deleted: EosEngine, IngestFlow and Sustainability are each still used, and only by my pages.


### Page changes

- **/eos**: Added a plain eyebrow above "Meet EOS.": "EOS is the engine inside QBricks." (word mark, no animation). Why: A first-time reader now knows what EOS is before David's technical paragraph.
- **/eos**: Replaced the closing section ("See EOS on your own workload", plus the "Less compute, less carbon" button) with <ClosingCta secondary />. The full basis footnote that sat in that section now sits, unchanged, at the foot of "Why EOS is different". Why: One closing block and one call to action sitewide; the basis line must stay on the page.
- **/eos**: "Results available on request" is now plain text after "Benchmarked against recognised industry standards"; the link to /contact is gone. Why: It is a retired call to action; the only route to /contact is "Request a demo".
- **/eos**: In the ingest animation the throughput placeholder "–" (shown for the first 0.3 s before 71.2 TB/h appears) is now "0.0", matching the neighbouring counters that start at 0.0 and 0.00. Why: No en dashes in visible copy; no measured figure changed.
- **/eos**: Metadata title "EOS Engine" became "EOS". Description now says EOS is the engine inside QBricks and keeps only 50.6 s per TB of CSV (single run, nine cloud machines) and 14.5 s for 866M records (22 TPC-H-derived queries, one machine), with "our own test runs, not independently audited". Why: Glossary bans "EOS Engine" as a name; the old description said "SQL engine that powers QBricks", "right-sized VM" and gave figures without their conditions.
- **/sustainability**: Hero: H1 to sentence case ("Less compute. Less carbon."); the paragraph now reads "QBricks runs the same pipeline work on far less compute. Less compute means less energy, and less energy means less carbon. This page shows how much, in modelled scenarios, not predictions." A "Request a demo" button replaces the tagline "Emissions the grid never sees". Why: The top now says in plain words what the page is about and how it follows from less compute, and follows the H1, sentence, call to action pattern.
- **/sustainability**: "The quiet 40%" paragraph: "QBricks removes up to 85% of that layer's compute for every workload that migrates" became "Our estimate is up to 85% less compute per job moved to EOS, the engine inside QBricks." "Spark clusters" became "clusters". Added a text link "Read the EOS benchmarks" to /eos#benchmarks. Why: The saving claim is only allowed in its approved form with "our estimate"; EOS gets its first-mention wording; top-layer copy does not name Spark; the old closing button to /eos became a text link.
- **/sustainability**: "10–42 GW" became "10 to 42 GW" and "stress-tested at 20–30%" became "20 to 30%" in the basis line. No figure changed. Why: No en dashes; ranges written with "to".
- **/sustainability**: Closing block ("Cut the compute. Cut the carbon." with two buttons) replaced by <ClosingCta />. Why: One closing block sitewide.
- **/sustainability**: Metadata description rewritten: same pipeline work on far less compute, 88% less energy a year in the worked example for one pipeline, "modelled scenarios, not predictions". Title stays "Sustainability". Why: The old description said "right-sized node", "over-provisioned cluster" and "−96% annual platform cost" with no modelled label.

### Decisions taken without asking

- EOS placing line is a plain <p class="eyebrow"> with no motion wrapper, so no new scroll animation was added; the existing hero animation is untouched.
- Moved the EOS basis footnote out of the deleted closing section to the end of "Why EOS is different" (same text, same styling) and dropped that section's bottom border, because ClosingCta brings its own top border.
- Kept the words "Results available on request" as plain text; the brief allowed either plain text or removal.
- Animation placeholder: chose "0.0" over a symbol because the other three counters in the same panel start at 0.0, 0.00 and €0.00. It shows for 0.3 s before the measured 71.2 TB/h appears. Say if you would prefer a blank.
- Left U+2212 minus signs ("−85%", "−90%", "−88%", "−96%", "−6.6 t") as they are: they are figures, not dashes, and the brief says not to alter them.
- Sustainability: added a "Request a demo" hero button (imported CTA from story.ts) and removed the tagline "Emissions the grid never sees", so the top follows the homepage pattern. This is slightly more than the brief's light-edit list.
- Sustainability: also removed from the hero "Energy is watts times hours", "with the memory footprint to match" and "The cheapest megawatt is the one you never need", replaced by the plain sentence.
- Sustainability: kept the existing framer-motion fade on sections I did not rewrite, the Leaf pill, the headline stat row and the worked-example table, because the brief asked for a light edit with figures kept exactly. The new text link and hero button are plain elements with no animation.
- Sustainability metadata leaves out the −96% platform cost figure (the glossary bans cost saving percentages in top-layer copy) and keeps the 88% energy figure with its modelled label.
- The text link on /sustainability uses the homepage textLink class string copied inline, since it is a local constant in page.tsx and not exported.

### Claims removed or softened

- src/components/interactive/Sustainability.tsx hero: removed "with the memory footprint to match" (no figure or source behind it).
- src/components/interactive/Sustainability.tsx: softened "QBricks removes up to 85% of that layer's compute for every workload that migrates" to "Our estimate is up to 85% less compute per job moved to EOS, the engine inside QBricks".
- src/app/sustainability/page.tsx metadata: removed "−96% annual platform cost" and "emissions the grid never sees"; the 88% energy figure now carries "modelled scenarios, not predictions".
- src/app/eos/page.tsx metadata: removed "€0.48 compute per TB", "the full TPC-H suite" (now "22 TPC-H-derived queries") and "one right-sized VM" (now "one machine"); added the single-run, nine-machine condition and "not independently audited".

### Needed from David

- Spark named on /eos (src/components/interactive/EosEngine.tsx): L21 and L52 to L57 "1.81× Spark's speed" (hero card, benchmark card title, text and fact); L120 "Streaming data. No Spark. Low compute."; L225 "Spark splits your data up..."; L247 "Today with Spark"; L258 "Every Spark billing unit comes with a fixed 16 GB of DRAM...". This is a named comparison against his own rule, and the Spark time (about 483.6 s, L97) is an estimate, not a measured run. Keep, or numbers only?
- EosEngine.tsx L65: "−90% Cost per workload vs managed Spark" has no basis line, is a cost saving percentage, and the basis at L97 says cost savings are not shown. Confirm the source or remove.
- EosEngine.tsx L228 to L229: "large scale, complex joins (60M × 15M rows) in less than a second" has no basis anywhere in the sources. Confirm the test behind it or remove.
- EosEngine.tsx benchmark cards L25 to L61: please confirm the three cards as they stand (untouched), including "Best-in-class ingestion" and "Best-in-class pipeline builds" at L93 to L94, which are superlatives with no comparison behind them.
- EosEngine.tsx L145: "Results available on request" is now plain text. Is there a results pack to send? If not, the phrase should go.
- EosEngine.tsx L148 to L150 and L160: "From system of record to data product ... in minutes" sits beside the sitewide claim "in hours, not months". Is he happy with both on this page?
- EosEngine.tsx L89: "predictable low latency" is a latency promise, which the strategy rules out elsewhere on the site. Keep on his page?
- EosEngine.tsx L276: "One committed line item, forecastable to the euro" (the glossary retires "forecastable to the euro"); L113 "at lightning speed". Left as his copy.
- Sustainability totals still open from October (TRIAGE QB-030): src/components/interactive/Sustainability.tsx L152 "A typical tier-2 bank runs ~300 of them: ~5.3 GWh and ~2,000 tCO₂e avoided every year" awaits his confirmation of the corrected totals.
- Sustainability.tsx L28 and L20: annual platform cost "$7,300" for the same Azure D32als_v6 that /eos prices at about $31 a day (about $11,300 a year). How was $7,300 derived? The "−96% annual platform cost" headline depends on it and is a cost saving percentage shown without the gain share.
- Sustainability.tsx L31 to L45: "10 to 42 GW", "420 sites", "~115 Mt CO₂ ... more than Belgium's annual emissions", "~260 TWh" and "~130 bn litres of cooling water" rest only on Infinium's own impact model (Aug 2026). Is there any outside evidence, and is the 40% pipeline share (L19, L165) still the right working assumption?
- Sustainability.tsx L125: "A bank's FCRM pipeline" uses an unexplained abbreviation, and the comparison is against "a provisioned cloud warehouse" with modelled, not measured, figures. Confirm the wording.

### Requests for shared files

- src/app/page.tsx: export the textLink class string (or add it to globals.css as a .text-link class) so other pages do not copy it inline; /sustainability currently carries a copy.
- Footer (src/components/layout/*): check the Sustainability and EOS entries match the strategy's footer list; I did not open or change the footer.
- Any page in another group that links to /eos with the label "EOS Engine" should use "EOS"; the page title is now "EOS".

## solutions

Rebuilt /solutions as "Use cases" (new top, six plain cards as a server component, one depth section, shared closing block) and aligned /solutions/data-products (placing line, hero call to action, metadata, closing block) while keeping David's copy. npx tsc --noEmit is clean and npx eslint is clean on all four files; no em or en dashes, no "A.I.", no plain-text QBricks in visible copy. Nothing was rendered in a browser (builds and dev server were off limits), so layout is unchecked visually. All work is in the worktree at /Users/jackhenrydonaldson/Documents/Alliance TS/QBricks/qbricks-next-site-overhaul; nothing committed.


### Page changes

- **/solutions**: New top: eyebrow "Use cases", H1 "What banks can use QBricks for." (word mark), one sentence ("The same four steps (connect, check, build, deliver), pointed at the data behind each of these jobs."), buttons "Request a demo" and "See how it works". Metadata title is now "Use cases" with a matching description. Why: The old top said "Solutions", "Six solutions" and "Governed data products for the use cases that matter"; the new one says what the page is for without asserting that banks already use it.
- **/solutions**: UseCases.tsx rewritten as a plain server component: six premium-card cards (ids pkyc, aml, kyc, fraud, mdm, credit-risk unchanged), each with a plain label as heading, the problem, what QBricks does, and "The aim". Removed framer-motion scroll-in, the hover glow wash, tag pills, icons, the slogan titles, the "One foundation. Six ways it pays back." heading, unused imports and the unused StoryBlock. Why: Restraint and brand rules (no scroll animation, no glow, no chips), no count language, and card claims brought into line with PRODUCT-TRUTH.
- **/solutions**: The "Five banking use cases" list and its button were replaced by one depth section, "What gets built for each use case.", which defines a data product in the glossary's words and has a text link "See the sample data products". The bespoke closing block was replaced by <ClosingCta secondary />. Why: One list of use cases on this page, with the data products page as the depth; one closing block and one call to action sitewide.
- **/solutions/data-products**: David's copy kept. Changed only: eyebrow placing line ("Use cases: sample data products for financial services", linking back to /solutions), a "Request a demo" button in the hero, metadata description, "On the solutions page:" to "On the use cases page:", and the related link labels in data.ts to match the new card labels (Perpetual KYC and AMLR, Master data, Credit risk). Why: "Use cases" not "solutions" in copy, the one call to action, and labels that match the cards they link to.
- **/solutions/data-products**: The closing card keeps David's "Build the data products once. Every use case reuses them." copy, but its two buttons ("Talk to us about your use case", "All solutions") became one text link, "See the use cases". <ClosingCta secondary /> now ends the page. Why: Retired button wordings removed; the page ends with the shared closing block.

### Decisions taken without asking

- ESG: followed the data products page (David's more recent copy, which puts ESG data "on the watch list"). The sixth card is now "Credit risk", with ESG removed from its label and problem text; the anchor id credit-risk is unchanged.
- Card labels follow the homepage's plain labels (Perpetual KYC (pKYC) and AMLR, AML, KYC, Fraud and financial crime, Master data, Credit risk), not the footer's ("pKYC / AMLR", "Contextual MDM"). MDM is expanded in the card body.
- The card outcome lines are kept word for word, because the homepage quotes them, but the label changed from "The outcome" to "The aim": no customer results are sourced, so they should not read as achieved outcomes.
- Slogan titles were dropped in favour of plain labels. This removes "Use QBricks to achieve pKYC and AMLR compliance" and "Stop fraud with data that is actually connected", both of which promised more than the sources support.
- The pKYC card uses the brief's streaming wording, explains the data contract and expands ODCS on first use, and replaces "with no data leaving your platform" with the glossary's sentence ("The engine runs as a container inside your environment, and data never leaves your tenancy.").
- /solutions hero is a plain centred hero with no image band, as it was before: no existing brand image is assigned to this page and adding one was out of bounds.
- On /solutions/data-products, the "Build the data products once" card was kept as a content section, not deleted, because it is David-approved copy; only its buttons went.
- The data products page H1 ("Five use cases. One data foundation."), intro and "The Top 5" list were left untouched as David's copy. The count contradiction is resolved by /solutions no longer counting.
- UseCases.tsx stays at src/components/interactive/UseCases.tsx although it is now a server component, so the homepage comment that references the path stays true. Only /solutions imports it.

### Claims removed or softened

- src/components/interactive/UseCases.tsx (pKYC card): "Real-time streaming" replaced with "QBricks streams every owner, sanctions and transaction change as it lands" (no latency evidence).
- src/components/interactive/UseCases.tsx (KYC card): "high matching accuracy" removed (its only basis is the unsupported "99% data matching accuracy with Quantexa" from the June sources). Added "Client data is resolved by our partner, Quantexa."
- src/components/interactive/UseCases.tsx (fraud card): "embedded trust scoring sharpens entity resolution" removed (trust score appears only in old June sources; QBricks does not do entity resolution). Replaced with the live site's wording on hierarchy, linkages, relationships and lineage, plus "Entities are resolved by our partner, Quantexa." "Ontologies and knowledge graphs" also dropped from the card.
- src/components/interactive/UseCases.tsx (AML card): "clean, resolved records" softened to records checked against the data contract and carrying lineage, since it implied QBricks resolves entities.
- src/components/interactive/UseCases.tsx (master data card): "ontologies and knowledge graphs deliver contextual master data" softened to holding metadata with hierarchy, linkages and lineage.
- src/components/interactive/UseCases.tsx: card titles "Use QBricks to achieve pKYC and AMLR compliance." and "Stop fraud with data that is actually connected." removed (compliance and fraud prevention promises with no basis).
- src/components/interactive/UseCases.tsx: "The outcome" relabelled "The aim" on all six cards, and "One foundation. Six ways it pays back." removed.
- src/components/interactive/UseCases.tsx (credit card) and src/app/solutions/page.tsx metadata: ESG risk removed as a use case, following the data products page.
- src/app/solutions/page.tsx: "Each one runs on the same trusted, contract-enforced foundation" and "five use cases crucial for the running of a financial organisation" removed from this page.

### Needed from David

- Confirm ESG is off the use case list for now (the data products page says "On the watch list: ESG data for CSRD and SFDR"), so the card is "Credit risk" only.
- Data products page H1 "Five use cases. One data foundation." and intro "these are the five places banks get the most from governed data": the glossary retires "foundation", and the intro reads as if banks already use it. Kept as his copy; does he want it reworded?
- Data products page: "use cases 1, 2 and 5 reuse the same entity resolution, lineage and data quality controls" contradicts data.ts use case 05, "the reference layer under use cases 1 and 3" (PRODUCT-TRUTH D27). Which is right? The first line also implies QBricks does entity resolution.
- "Cuts false positives, often by 30 to 60 percent" (AML one-liner in data.ts) rests on a slide and an index only. A source or conditions are needed, or the range should go.
- The six card aims ("Fewer false positives", "Faster onboarding", "Stronger detection", "lower cost") have no measurement or customer behind them. They are now labelled as aims; any evidence would let them be stated more firmly.
- Quantexa: is "our partner, Quantexa" the right description, and is it right to say on the KYC and fraud cards that Quantexa resolves client data and entities? Should the Quantexa trust score be mentioned at all?
- pKYC card: "recomputes only the customers affected" is carried over from the live site with no other source. Please confirm.
- The six use cases on /solutions and the five on the data products page are still different lists (KYC, pKYC, fraud and master data have no data products section of their own; risk data and reference data have no card). Should they become one list?

### Requests for shared files

- src/app/page.tsx: in the useCases list, change the label "Credit and ESG risk" to "Credit risk" so the homepage matches the card (ESG is now watch list only). The outcome lines still match the cards word for word.
- src/components/layout/Footer.tsx: use case labels no longer match the cards. Suggested: "Perpetual KYC and AMLR", "AML", "KYC", "Fraud and financial crime", "Master data", "Credit risk" (in place of "pKYC / AMLR", "Fraud & financial crime", "Contextual MDM", "Credit & ESG risk").
- src/app/product/page.tsx line 161 (as read during this work): a btn-secondary links to /solutions. If its wording is not "See how it works", it should be a text link such as "See the use cases".
- src/app/page.tsx line 89 comment says "Labels and outcomes as on /solutions": still true for outcomes; the pKYC label on the card is "Perpetual KYC (pKYC) and AMLR".

## integrations

Rebuilt /integrations and the six platform pages as plain server components on the homepage pattern. /integrations is now three sections plus the closing block: hero ("Nothing to rip out."), who does what, and one card per platform. The six platform pages share one rewritten template (CapabilityOverview) with the same opening sentence, the same section order and the site's four step names; only platform facts differ. All animated diagrams, the mock-screen scenes and the old logo/spotlight components in this group were deleted (eight files), which also removes the flow.tsx lint error. npx tsc --noEmit is clean and npx eslint is clean on all eight files; no em or en dashes, no "A.I.", no plain-text QBricks in visible copy, no "use client" or framer-motion left in this group. Nothing was built or run in a browser, so the layout is unchecked visually.


### Page changes

- **/integrations**: Hero keeps the existing centred pattern over hero-integrations.webp, now with H1 "Nothing to rip out.", the sentence "QBricks works with Databricks, Microsoft Fabric, Snowflake or your own database." and a Request a demo button. Then a "Who does what" section (QBricks takes on / Your platform keeps, same lists as the homepage) carrying the lines that the pipeline work you choose moves to EOS, the engine inside QBricks, and that the engine runs as a container inside your environment and data never leaves your tenancy. Then six plain premium-cards (Databricks, Microsoft Fabric, Snowflake, Cloudera, Alteryx, Quantexa: logo, one sentence on the hand-over, text link "Read how it fits <platform>") plus one full-width card for "Your own database" with the Oracle logo and no link. Ends with <ClosingCta secondary />. Metadata description rewritten. Why: The page's one job is to answer "does it replace what I run?". Removed: the ecosystem diagram, the logo grid with "via SQL push-down" descriptions, the animated spotlight cards, the two-routes diagram, "Cloud-agnostic data governance", "built to fit your modern data stack perfectly", "sits upstream", and the bare closing button. The platform set now matches the pages that exist; Oracle is "your own database".
- **/resources/qbricks-databricks, -fabric, -snowflake, -cloudera, -quantexa, -alteryx (shared template)**: New template, same on every page: (1) hero with platform logo, H1 "QBricks works with <platform>.", one opening sentence built by capabilityIntro ("QBricks turns the data in your systems of record into governed data products and <delivers them into platform>, in hours, not months of pipeline building."), the glossary definition of a data product, Request a demo and See how it works; (2) "Who does what": the page's own "QBricks handles / <platform> handles" lists in the homepage hairline pattern, with the pipeline-work-moves-to-EOS line; (3) "Why it helps": one paragraph on what the platform is built for and that QBricks takes on the preparation; (4) four steps Connect, Check, Build from src/lib/story.ts, with step 4 "Deliver to <platform>" carrying the platform's own delivery facts; (5) three plain cards: where the work runs, governance, open formats; (6) <ClosingCta />. Breadcrumb now goes back to /integrations. Titles are "QBricks with <platform>" and the description is the opening sentence. Why: Six near-identical pages had drifted by hand. One opening pattern, one set of step names (the old "Connect & fuse / Clean & validate / Enforce ODCS / Publish & deliver" did not match the site's four steps), one call to action, no animation. Removed: the mock-screen hero scene, the handoff strip with chips and "Local compute" pill, the three pillar cards with duplicate kicker and title, the red "outcome" box, the "Upstream, production / Downstream, consumption" kickers, the closing card with "From record to ... in minutes.", "Explore the platform" and "More resources" buttons.
- **/resources/qbricks-databricks**: Deliver step: open Delta and Iceberg tables registered in Unity Catalog, explained as the Databricks governance catalog, or delivered to your own database. Handles lists kept ("Systems of Record" lower-cased, ODCS expanded, "cataloguing" in British spelling). Why: Keeps the facts that are the source for the homepage lists; terms explained on first use.
- **/resources/qbricks-fabric**: Deliver step: open Delta Parquet in OneLake (explained as where Fabric stores its data), read by Power BI in Direct Lake mode with no import and no translation. "read instantly" dropped. Why: "Instant" is a banned latency word; OneLake kept out of the hero and explained in depth.
- **/resources/qbricks-snowflake**: Deliver step: open Apache Iceberg tables catalogued through Apache Polaris, or native tables through "SQL push-down: running the query where the data already sits" (explained once, in depth only). Why: SQL push-down removed from top-layer copy and defined where it is kept.
- **/resources/qbricks-cloudera**: "Your data-movement tooling" sentence replaced by one that names Cloudera. "Azure" and the "Databricks, Fabric, Snowflake" delivery list removed from the Cloudera delivery step. The diagram with the unexplained "Oracle Lakehouse" removed. "local DataFusion engine" is now EOS. Why: The slips listed in discovery/inventory-resources.md.
- **/resources/qbricks-quantexa**: "Your data-movement tooling" sentence replaced by one that names Quantexa. Diagram removed (it put Microsoft Fabric between QBricks and Quantexa, named other vendors and was headed "the layer between"). "local Rust engine" is now EOS. Eyebrow "No more mapping projects" gone with the old hero. Entity resolution explained on first use. No 99% figure. Why: Slips from discovery; "layer" is a banned category word; no unsourced dependencies or vendor names.
- **/resources/qbricks-alteryx**: "Your analysts' time stays free for what it's for" replaced by "Your analysts start from governed data, so their time goes on analysis and automation, not on cleaning the same sources again." Delivery step keeps "by way of Databricks, Fabric, Snowflake or your own database". Why: The old compute note did not follow from the sentence before it (discovery slip).

### Decisions taken without asking

- Deleted the two-routes diagram on /integrations and did not replace it with a section. The brief allowed at most one diagram if it earned its place; the same point ("Two ways in") is already made in plain words on /product step 1, and the diagram carried illustrative items with no source (SAP, Salesforce, Kafka/CDC, "Structured & unstructured data", "Compared in Unity Catalog"). ClosingCta secondary links to /product.
- Deleted the Quantexa and Cloudera flow diagrams instead of repairing them. Both introduced dependencies the page text never states (Microsoft Fabric as the lakehouse in front of Quantexa; an Oracle Lakehouse behind Cloudera), named other vendors (Camunda, Pega, Appian, NiFi, Kafka) and product labels with no source (Q Assist). With all four diagrams gone, flow.tsx had no importer and was deleted, so the react-hooks/set-state-in-effect error is removed with the file, not fixed with useSyncExternalStore.
- Deleted scenes.tsx (the animated mock screens with "Q Agent", "Live audit" badges). Only PlatformSpotlights and CapabilityOverview imported it; I checked with grep across src. The platform pages now have no hero image, only the platform logo. If the lead wants a visual there, the brand band used on /integrations is the pattern to reuse.
- Platform page H1 is "QBricks works with <platform>." on all six, with the word mark in the H1 (as the homepage EOS heading does). The old "Trusted data, before it reaches X." did not say what QBricks does.
- Steps 1 to 3 on every platform page come from STEPS in src/lib/story.ts, so the step names and wording match the homepage and /product; only step 4 is page content. The old per-page step text was identical across pages apart from two nouns.
- Kept each page's "QBricks handles / platform handles" lists. Edits only: "Systems of Record" to lower case, "to the ODCS format" expanded to "in the Open Data Contract Standard (ODCS) format", "cataloging" to "cataloguing". The "Upstream / Downstream" kickers were dropped.
- Kept the heading "Built to work with <platform>, not around it." and the "complementary, never competing" sentence on each page (existing copy, works-with sense).
- Used "in hours, not months of pipeline building" in the opening sentence of each platform page, as the brief specifies for these pages, not the glossary's "of waiting on pipelines" form. /integrations makes no speed claim.
- "Your own database" card on /integrations shows the Oracle logo and says "such as an on-premise Oracle database"; it has no link because no Oracle page exists.
- Breadcrumb on platform pages changed from "Resources / Capability overview" to "Integrations" (/integrations), since that page is now the parent that introduces them. The phrase "capability overview" no longer appears on these pages or in their titles.
- Both the hero of each platform page and its closing block carry Request a demo; the hero adds the one permitted secondary (See how it works), the closing block does not.

### Claims removed or softened

- All six platform pages: "no cloud dependency" removed; now "it can run on compute you already own" (PRODUCT-TRUTH D11).
- /integrations Oracle card: "with no cloud requirement" removed (D11).
- All six platform pages: "at any size ... a single large-memory node handles wholesale-banking volumes" removed; now "one machine in place of a cluster" for pipeline work (D10, glossary).
- All six platform pages: "From record to lakehouse / report / resolved entity / insight in minutes." removed, and "in hours" twice per page reduced to one "in hours, not months of pipeline building".
- All six platform pages: "no pipelines to build, no cluster to stand up, no mess to untangle first" removed ("no pipelines" is banned; the Build step says pipelines are built automatically, not by hand).
- All six platform pages: "it does that exceptionally well. But it assumes the hard part is already done" and the clauses that read as criticism of the partner removed: "medallion pipelines sprawl, DBUs burn on wrangling" (Databricks), "dataflows sprawl, capacity units burn on wrangling" (Fabric), "ELT jobs sprawl, credits burn on transformation warehouses" (Snowflake), "projects stall, costs climb" (Cloudera), "implementations stall, match rates suffer, and false positives climb" (Quantexa), "hundreds of workflows re-cleaning the same sources ... key-person risk grows" (Alteryx). Replaced by one neutral paragraph.
- All six platform pages: "guaranteed" ("structure, semantics, quality and ownership, guaranteed") and "QBricks guarantees quality and meaning" softened to "QBricks checks quality and meaning".
- Quantexa page: "Higher match rates in hours, not months of mapping projects", "Higher match rates, fewer false positives, full lineage" and "The result is higher match rates, fewer false positives, and alerts you can defend to a regulator" softened to "Match rates and false positives depend on clean, consistent, well-mapped inputs." No basis for a promised result.
- Fabric page and /integrations: "Read instantly by Power BI" is now "Power BI reads it in Direct Lake mode" (no latency words).
- /integrations spotlight cards: "No credits burned on transformation warehouses", "End-to-end governance with a live, streaming audit trail", "No more hundreds of workflows re-cleaning the same sources", "Trusted data, wherever it lands" removed with the component.
- /integrations: "interfaces with <platform> via SQL push-down" on every logo card removed; it contradicted "runs on EOS" and is now stated only on the Snowflake page as one delivery option, with its definition.
- /integrations: "Cloud-agnostic data governance", "built to fit your modern data stack perfectly", "The Open Data Contract Standard (ODCS) sits at the core." removed.
- Engine names "local compute engine", "local Rust engine", "local DataFusion engine" replaced by EOS on all platform pages.
- Ecosystem diagram removed with its illustrative downstream tool names (Power BI, Tableau, Qlik, Looker, MLflow, Azure ML, Hightouch, Census, Kafka, Collibra, Alation, Purview, Monte Carlo): marked illustrative in PRODUCT-TRUTH, no source.

### Needed from David

- Snowflake: the page offers delivery "as native Snowflake tables through SQL push-down" and also says Snowflake credits are kept for serving and AI. Push-down runs on Snowflake compute. Is push-down a real delivery option, and should the page say that route uses Snowflake credits?
- Quantexa: does QBricks deliver straight to Quantexa, or by way of a lakehouse (the deleted diagram showed Databricks, Fabric or Snowflake in between)? The page now says only "delivered field-mapped to the Quantexa data model".
- Quantexa: is there any measured match-rate or false-positive result that can be published with its basis? The page now makes no outcome promise. May the page call Quantexa "our partner" (as the data products page does), or stay with "works with"?
- Cloudera: is there an Oracle lakehouse downstream of Cloudera in a real deployment (the deleted diagram showed one), or was that illustrative?
- Alteryx: confirm that delivery is always by way of Databricks, Fabric, Snowflake or your own database and never directly into Alteryx.
- Partnership status for each of the six platforms. The pages claim none and use "works with" only; are the logos cleared for use?
- Oracle: is Oracle the only named "own database", and is there a list of supported databases? /integrations says "such as an on-premise Oracle database".
- "Local, low-cost compute" and "it can run on compute you already own": confirm the wording for where EOS runs when the customer is on a cloud platform (PRODUCT-TRUTH D10, D11).
- "Data products, lineage and agentic metadata" in every "QBricks handles" list: is "agentic metadata" the wording he wants, or "metadata work by agents, approved by a person"?
- "In hours, not months of pipeline building" opens all six platform pages with no measured basis (STRATEGY section 9 item 3).

### Requests for shared files

- src/app/resources/page.tsx (resources hub): the six cards are labelled "Capability overviews" / "Read the overview", and any card copy taken from the old pages (for example Snowflake "credits stay free for Cortex AI") should be aligned. The pages are now titled "QBricks with <platform>" and open with "QBricks works with <platform>."; suggested hub label "Platform pages" or "How it fits your platform", link text "Read how it fits <platform>". The platform pages' back link now points to /integrations, not /resources.
- src/components/ui/QIcon.tsx: no file in src imports it any more after the diagram deletions (grep shows only its own definition). Delete it if no other builder has started using it.
- src/app/globals.css: the keyframes cc-breathe and cc-hub-pulse (and bg-grid-pattern, if nothing else uses it) were used by the deleted spotlight cards and diagrams; check for other users and remove if dead.
- src/app/page.tsx homepage "stays" list says "Hosting and cataloguing your data"; I used the same spelling on /integrations and changed the platform pages from "cataloging" to "cataloguing" to match. No change needed, noted for consistency.
- If the lead wants /integrations and the homepage to share the takesOn / stays lists from one place, they could move into src/lib/story.ts; they are currently duplicated in src/app/page.tsx and src/app/integrations/page.tsx with identical wording.

## resources

Resources group rebuilt in the worktree. /resources now says what it holds, its FAQ is the plain glossary of the site (seven questions, JSON-LD generated from the same data), the platform cards match the six platform pages, and every page in the group ends with the shared ClosingCta. The cost calculator has a consistent H1, no bracket placeholders, a plain server-rendered cost-line list, and states beside the result that it leaves out the QBricks fee. Both lint errors in Calculator.tsx are fixed. eslint is clean on all my files; tsc shows no errors in my files (the only tsc errors are in another group's in-progress platform pages: qbricks-fabric, qbricks-quantexa, qbricks-snowflake). No dashes, "A.I.", /why-qbricks links or plain-text QBricks in visible copy in my files. Nothing was built or run in a browser, so the pages are unchecked visually.


### Page changes

- **/resources**: H1 is now "White papers, insights and plain answers." with one sentence placing QBricks (streaming data management platform, followed by what it does) and a Request a demo button. Section labels renamed (Video, How it fits your platform, Questions, in plain words). Featured white paper button became a text link. Calculator card retitled "Model the saving on your own numbers" and says the result leaves out the QBricks fee. Video card text rewritten. Platform cards retitled "QBricks with <platform>" with plain one-line texts and link label "See who does what". Ends with <ClosingCta secondary />. Metadata rewritten. Why: The old H1 said nothing about the page; old card copy used "instantly", "contract-enforced" and other retired wording; one call to action and one closing block.
- **/resources (FAQ)**: FAQ replaced by seven glossary questions: What is QBricks, data product, data contract, EOS, does it replace Databricks/Fabric/Snowflake, where does it run, how fast is it. Each answer uses STRATEGY wording; five carry a text link (/product, /solutions/data-products, /eos, /integrations, /eos#benchmarks). Each question has an id so it can be linked. JSON-LD is generated from the same array. Why: Brief: FAQ becomes the plain glossary; removes "AI-enabled metadata management platform", "Hours, not weeks", "single-file deployment", "SQL push-down", "Enterprise-grade security".
- **/resources/cost-calculator**: H1 "Model the saving on your own numbers.", one plain sentence, the illustrative note now also says savings are gross and leave out the QBricks fee, text link to #calculator. Cost-line section retitled "The four cost lines". Old closing band ("Four cost lines, one engine", "Reclaim €X", second demo button) removed; <ClosingCta /> added. Metadata rewritten (no longer "Where QBricks takes cost out"). Why: Old H1 ("Re-allocate your data remediation team") contradicted "remediation payroll removed"; one closing block per page; calculator must say what it leaves out.
- **/resources/cost-calculator (CostLines.tsx)**: Rewritten as a plain server component using native details/summary (framer-motion and "use client" removed). All bracket placeholders gone: cost drivers are now worded formulas ("number of FTE × loaded cost per FTE"). "With QBricks" copy rewritten from the strategy: records checked against the data contract, pipelines built automatically not by hand, EOS on one machine in place of a cluster with the 85% estimate labelled, container inside your environment. Saving labels say "reduced" or "avoided", not "removed". Why: Placeholders such as [N] and [Y] weeks were live; "No movement or remediation pipelines" and "SQL push-down" conflict with the agreed pipeline wording.
- **/resources/cost-calculator (Calculator.tsx)**: Both react-hooks/set-state-in-effect errors fixed: mounted flag via useSyncExternalStore, and the inputs moved into an inner CalculatorBody that reads localStorage in the useState initialiser. Formulas, storage keys and ranges unchanged. Labels tidied (sentence case, "and" for "&", "Share of compute removed" for "Share removed by push-down"). Note beside the total now leads with "What this leaves out: the QBricks fee." followed by the existing gross and gain share wording. Why: Lint must be clean; the fee exclusion has to sit near the result.
- **/resources/10-reasons-why**: Intro and metadata now give the one sentence (with "in hours, not months of waiting on pipelines") in place of "no hand-built pipelines, no runaway compute, delivered in open, portable formats". VideoResourcePage: eyebrow "Video", decorative gradient wash removed, own closing line and button replaced by <ClosingCta secondary />. Why: Intro aligned to the one sentence; one closing block.
- **/resources/whitepapers/[slug]**: Template only. Hero demo button now reads label and href from CTA. "More resources" button became the text link "Browse all resources". <ClosingCta /> added at the end. Pink gradient on the solution panel replaced with plain white. Why: One call to action, one secondary wording, no pink washes. Paper content untouched.
- **/resources/insights/[slug]**: Template only. Bottom "Request a demo" and "More resources" buttons replaced by the text link "Browse all resources" and <ClosingCta />. Pink gradient on the takeaway panel replaced with plain white. Why: Same as the white paper template. Insight content untouched.

### Decisions taken without asking

- Kept the video's name "10 reasons why QBricks" as the H1, card title and page title, because it is the title of the video itself (out of scope). It contains the phrase "why QBricks" in lower case; say if you want the page renamed, for example "Ten reasons to use QBricks".
- Changed the calculator's default "share of compute removed" from 90 to 85, so the opening figure does not exceed the sitewide "up to 85%" estimate. The slider range and formula are unchanged; returning visitors keep their saved value.
- Calculator localStorage is now read in the state initialiser of an inner component rendered only after mount, in place of an effect. Same stored values and skeleton; the one visible difference is that saved values show at once without a flash of defaults.
- CostLines became a native details/summary list (first line open) and a server component, per the rule that rewritten sections are plain server components. The red and grey alert icons and tinted panels were dropped for two premium-card panels.
- Added a Request a demo button to the /resources hero so the top follows the page pattern; kept the in-page section pills as navigation (relabelled "On this page").
- Replaced the pale pink gradient panels in the white paper and insight templates with plain white (brand rule: no pink washes). This is styling only; no content changed.
- "How fast is it?" states the hours claim in its full form, then says what is measured is engine speed, with two figures and their basis, "our own test runs, not independently audited", and a link to /eos#benchmarks. The 266.7 s and 1.81x figures are left to /eos.
- Platform card texts keep Unity Catalog, OneLake, Delta and Iceberg as named destinations (card body, not headings), taken from the previous cards and STRATEGY step 4.
- PosterVideo.tsx needed no change.

### Claims removed or softened

- src/app/resources/page.tsx FAQ: "An AI-enabled metadata management platform..." (retired category, PT D1)
- src/app/resources/page.tsx FAQ: "Hours, not weeks. Single-file deployment covers both infrastructure and workloads." (no source for single-file deployment; speed claim now "in hours, not months of waiting on pipelines")
- src/app/resources/page.tsx FAQ: "via SQL push-down" and "cloud-agnostic, delivering in open, portable formats"
- src/app/resources/page.tsx FAQ: "Enterprise-grade security applying your organisation's own standards, full auditability and human-in-the-loop control over agentic automation" replaced by the WP L122 wording (container inside your environment, data never leaves your tenancy, inherits the host platform's identity, encryption and access controls)
- src/app/resources/page.tsx FAQ: "What results can we expect? Fewer data-quality issues, deployment in hours, lower compute cost on local compute, and end-to-end auditability" (question dropped)
- src/app/resources/page.tsx platform cards: "read instantly by Power BI" (latency promise), "credits stay free for Cortex AI", "Entity-ready", "Trusted, ODCS-governed"
- src/app/resources/page.tsx hero: "Make data your competitive edge" and "field-tested thinking" (nothing in the sources shows field testing)
- src/app/resources/cost-calculator/CostLines.tsx: "Metadata-driven rules detect and resolve exceptions continuously and automatically" softened to records checked against the data contract, failures stopped and shown to a person
- src/app/resources/cost-calculator/CostLines.tsx: "Headcount falls from [N] to [n] FTE" and "remediation payroll removed" replaced by "people can move to other work" and "Remediation team cost reduced"
- src/app/resources/cost-calculator/CostLines.tsx: "applied via SQL push-down. No movement or remediation pipelines to design, build or test. Build drops to [Y] weeks." replaced by "QBricks builds the pipelines automatically, not by hand"
- src/app/resources/cost-calculator/CostLines.tsx: "Clusters scanning twice over ... Data is copied out, egress and duplicate storage on top" and "processing compute & egress removed" reduced to clusters re-scanning full data sets and "Processing compute reduced"
- src/app/resources/cost-calculator/CostLines.tsx: "Local compute, desktop or in a containerised app. A lightweight Rust engine ... Significantly reduce the cost of compute" replaced by the EOS one-machine wording and the labelled 85% estimate
- src/app/resources/cost-calculator/CostLines.tsx: "Runs on existing infrastructure, server-side ... Incremental compute is minimal. Escape the compute trap and accelerate your organisation's AI use cases" and "Opex that only grows" removed
- src/app/resources/cost-calculator/Calculator.tsx: "Reclaim €X across your data estate" band and "Four cost lines, one engine" removed; "the gross cost reduction QBricks can deliver" softened to "estimate the gross saving", with a line that the opening figures are placeholders, not results
- src/app/resources/10-reasons-why/page.tsx and VideoResourcePage.tsx: "no hand-built pipelines, no runaway compute, delivered in open, portable formats" and "Ready to turn governed enterprise data into trusted, AI-ready products?" removed

### Needed from David

- Calculator defaults: it opens with 30 FTE falling to 1, 40 person-weeks falling to 8, and run and maintain cost falling from €300,000 to €30,000. No source supports these ratios. I labelled them as placeholders; David should confirm the defaults or give ones he will stand behind.
- The QBricks fee and gain share: the calculator can only say savings are gross and subject to a gain share. A percentage or a fee model would let it show a net figure (PT D12).
- "In hours, not months of waiting on pipelines" in the FAQ is a stated claim with no measured delivery time at a client. What starts and stops the clock?
- "Where does it run?" rests on one published paper (WP L122): container inside your environment, data never leaves your tenancy, inherits the host platform's identity, encryption and access controls. No certification or residency statement exists to add.
- "What is a data contract?" cannot say who drafts the contract or how long it takes; "What is a data product?" cannot say what the quality score is made of.
- The 10 reasons video (on Mux, out of scope) still says "no more pipelines" in its voice-over per PRODUCT-TRUTH D17, and its title contains "why QBricks". Confirm whether the video stays as is or the page should be renamed.
- Remediation cost line: the old copy said exceptions are resolved automatically and headcount falls. The sources only support checking at ingestion with a person in the loop. Does David want a stronger claim, and on what basis?
- Platform card one-liners (Unity Catalog registration on Databricks, Delta tables in OneLake for Power BI, Iceberg tables for Snowflake, field mapping to the Quantexa data model) are carried over from the previous cards; confirm each is accurate.

### Requests for shared files

- src/app/resources/whitepapers/data.ts and src/app/resources/insights/data.ts (out of scope): the templates now end with the shared closing block, but paper and insight text was not checked for dashes, "A.I.", retired claims or old positioning. The /resources featured card also prints the first 220 characters of the featured paper's standfirst.
- Platform pages group: the /resources platform cards are titled "QBricks with <platform>" and linked as "See who does what". If the six platform pages settle on a different title pattern, the card heading in src/app/resources/page.tsx (platformPages) should be matched to it.
- src/components/resources/CapabilityOverview.tsx shows as modified in the worktree by another group; tsc currently fails in qbricks-fabric, qbricks-quantexa and qbricks-snowflake pages against its types ('intro' and 'diagram' props). Not my files, flagged so the lead knows tsc is not clean overall.
- src/app/sitemap.ts: confirm /resources/10-reasons-why and /resources/cost-calculator are listed and /why-qbricks is gone (I did not open it).

## company

Rebuilt /about, /contact (copy only) and the 404 page in the site-overhaul worktree to match the strategy. npx tsc --noEmit is clean for the whole tree and npx eslint is clean on all four files. Grep of the four files finds no em or en dashes, no "A.I.", no /why-qbricks links and no plain-text QBricks in visible copy (only in metadata, an aria-label and code comments). Not viewed in a browser, since dev and build runs were ruled out. No components were deleted: nothing became unused.


### Page changes

- **/about**: Kept the centred hero over hero-about.webp with the QBricks and Infinium lockups. H1 is now "The people behind QBricks." (word mark), followed by the strategy's one sentence and a "Request a demo" button. The three icon cards are replaced by two plain sections in the homepage pattern (eyebrow and heading left, paragraph right): "Our mission: The right data, fast, to accelerate AI adoption." with a "See the use cases" text link to /solutions, and "Part of Infinium: Developed and owned by Infinium." with the sourced Infinium paragraph verbatim and "Visit Infinium" as a text link. The closing "Contact Us" card is replaced by <ClosingCta secondary />. Metadata description updated. Why: The old H1 ("The platform behind trustworthy AI") and cards used retired positioning ("foundation", "layer the market skips", "AI-enabled data management platform", "every organisation"). The page now answers one question, who is behind it, without inventing team, history or customers.
- **/contact**: Copy only. H1 "Request a demo."; lead is the offer exactly (from CLOSING.line) plus "The demo is the first conversation about that job."; form heading "Tell us about your data job"; message label "The job you would like us to run"; submit button "Request a demo"; success message "Thank you. Your request is on its way. We'll be in touch shortly."; "Our offices", "Amsterdam office" and "Dubai office" in sentence case; red glow shadow removed from the three icon circles; em dashes removed from code comments. Layout metadata: title "Request a demo", description leads with the offer. No ClosingCta. Why: One action with one wording, and the button and the offer become the same thing. Form state, field ids and names, Formspree endpoint, JSON payload, honeypot, mailto fallback and analytics events are unchanged. Addresses and the email are unchanged.
- **404 (not-found)**: Secondary button "Contact us" replaced by the sitewide "Request a demo" (CTA from @/lib/story). "Back to the homepage" primary button and hero-why.webp kept. Why: Only one wording may lead to /contact.

### Decisions taken without asking

- /about mission heading is "The right data, fast, to accelerate AI adoption." and the paragraph says "on far less compute" in place of "save cost": the strategy allows only compute claims, never a cost saving, outside the one-pager's own heading.
- /about mission paragraph names the audience ("for banks and financial institutions"), following the strategy's audience line. It is already listed for David in strategy section 9 item 1.
- /about hero carries a "Request a demo" button so the top layer has H1, one sentence and the call to action, as the page pattern requires. The same button appears again in the closing block.
- /about is short on purpose: two sections plus the closing block. The "Built for regulated data" card was dropped as well as the two the brief named, because its wording was off-glossary and added no fact.
- "Visit Infinium" changed from a pill button to a text link, following the rule that links inside sections are text links. The URL is unchanged.
- Kept the existing "Part of Infinium" eyebrow on /about (already on the live page).
- /contact second lead sentence is "The demo is the first conversation about that job.", taken from strategy section 8. The old line ("where QBricks helps, where it does not, and what adoption would require") was dropped because it was built on the retired "representative workload" framing. No response time added.
- /contact success message keeps the existing "We'll be in touch shortly." (already on the page, no specific time promised).
- /contact form heading is "Tell us about your data job", not a repeat of the H1, and the message label is "The job you would like us to run". The field id "message" and the payload key are unchanged.
- /contact office headings changed to sentence case and the red glow shadow removed from the icon circles (brand rules). Address lines and the email are character for character as before.
- /contact H1, lead and submit label read from CTA and CLOSING in @/lib/story so the wording cannot drift.
- The submit button keeps its Send icon and the "Sending…" state.

### Claims removed or softened

- src/app/about/page.tsx: removed the mission line "To fix the layer the market skips: the governed data management foundation that makes AI, analytics and regulatory reporting trustworthy." (banned terms "layer" and "foundation"; unsourced claim about the market).
- src/app/about/page.tsx: removed "QBricks is an AI-enabled data management platform built for secure, governed enterprise data and auditable delivery." (off-glossary category label; "secure" has no sourced certification behind it).
- src/app/about/page.tsx: removed "Built for every organisation. Designed for the realities of data-driven organisations..." (the audience is banks and financial institutions).
- src/app/about/page.tsx: removed the H1 "The platform behind trustworthy AI." (old positioning).
- src/app/about/page.tsx: removed the closing line "Tell us your platform and priority use case, AML, KYC, fraud, MDM or risk, and we will tailor the demo." (replaced by the sitewide closing block).
- src/app/contact/page.tsx and src/app/contact/layout.tsx: removed "We will show you where QBricks helps, where it does not, and what adoption would require." (replaced by the single sitewide offer).

### Needed from David

- /about is thin by design. Anything factual he wants added: founding year, team or leadership names, how long Infinium has worked with banks, number of people, offices. None is in any source, so none is on the page.
- Confirm "Part of Infinium" and the Infinium paragraph still describe the relationship correctly (Infinium Consulting B.V., Amsterdam, owner and developer).
- Confirm the audience wording "for banks and financial institutions" on /about (same open point as strategy section 9 item 1).
- /contact: what happens after someone sends the form (who replies, how soon, what the first call covers). The page currently says only "We'll be in touch shortly."
- /contact: terms of the test offer (where the job runs, on what data, how long, at what cost), same as strategy section 9 item 7. The page leads with the offer without them.
- /contact lists a Dubai office (DIFC) while the strategy rules out UAE or GCC targeting. Address kept as it is; confirm it should stay.

### Requests for shared files

- src/lib/seo.ts: the clip() regex contains a literal en dash in its character class (/[\s,;:.–-]+$/) and appends an ellipsis character. It is code, not copy, but a sitewide grep for en dashes will flag it; consider writing it as –.
- src/app/not-found.tsx metadata is a bare { title: "Page not found" }, not pageMeta. Left as it was, because pageMeta needs a canonical path that a 404 should not have. No change requested unless the lead wants a description there.