# Outside view: how clear platform sites explain a technical product

Discovery note for the December 2026 website overhaul. Researched 2 December 2026.

## Scope and method

Eleven public homepages were read on 2 December 2026 across data platforms, streaming, data integration, data governance, developer infrastructure and B2B fintech infrastructure. Only structure was recorded: section order, sentence shapes, navigation grouping, call to action placement and proof format. No wording has been carried over, and the sites are referred to generically so that no outside company name reaches our own pages.

Limits to bear in mind:

- Pages were read as extracted text, not as rendered screens. Visual hierarchy, animation and exact fold position are inferred from order, not seen.
- For four sites the header menu was not in the extracted text, so navigation findings rest on the other seven.
- One cloud data warehouse homepage refused the fetch and is excluded.
- For Site I only a developer-oriented text version was returned, so it describes that product page and not the full marketing homepage.
- Homepages change often. This is a snapshot of one day.

## The sites

| Ref | Type | Primary buyer the page is written for |
|---|---|---|
| Site A | Data streaming platform | Mixed, with separate executive and practitioner pages |
| Site B | Data integration (pipelines and connectors) | Mixed, leaning data leaders |
| Site C | Large data and AI platform | Mixed, leaning enterprise buyers |
| Site D | Payments and financial infrastructure | Business first, developers in a dedicated lower section |
| Site E | Open banking infrastructure | Business buyers, developers via menu only |
| Site F | Data transformation tooling | Practitioners first, leaders second |
| Site G | Core banking platform sold to banks | Bank executives first, architects second |
| Site H | Real-time data integration and change capture | Mixed |
| Site I | Developer cloud and edge platform | Engineers |
| Site J | Live data layer for applications and agents | Engineers and engineering leaders |
| Site K | Data and AI governance platform | Executives first |

Site G is the closest match to our own buyer (senior bank executives first, architects second). Sites E and K are the next closest.

## 1. Order of homepage sections

The most common skeleton, in order:

1. Optional slim announcement bar (analyst recognition, event or news). Seen on 5 of 11.
2. Hero: headline, one sentence subhead, one or two buttons.
3. Proof strip directly under the hero. Usually customer logos (Sites B, D, F, G, J, K). Site A replaces logos with three value statements, each tied to a named customer metric. Site H uses a rotating case study strip.
4. The explanation block. This is where sites differ most:
   - three pillars or three benefit cards (Sites A, B, F)
   - product or capability cards, often tabbed (Sites C, D, H, K)
   - a problem framing block before the product is introduced (Sites J, K)
5. Segmentation by use case, industry or institution type, usually as tabs or tiles (Sites A, D, G, H, J, K).
6. Deeper proof: case study cards, quotes, stats band, analyst badges.
7. Technical or architecture block for the second audience (Sites D, G, J).
8. Deployment or getting started options as two or three cards (Sites D, H, J).
9. Closing call to action band that repeats the hero buttons.
10. Optional FAQ accordion that defines the product and its key terms in plain language (Sites A, C, K).
11. Footer with link columns that mirror the navigation.

Observations:

- Proof comes early. On 8 of 11 sites some form of proof sits in the second or third block, before any feature detail.
- Sites aimed at executives put outcomes and proof above architecture. Site G runs: hero, logos, quotes, benefits, products, architecture, who we serve, close. Architecture is sixth.
- Sites aimed at engineers invert this: mechanism, code and latency figures arrive before customer quotes (Sites I, J).
- Page length varies from 8 blocks (Site E) to 14 (Sites D, J). The shorter pages are the ones written for a single senior buyer.

## 2. How the first screen defines the product

Three headline shapes were seen.

| Shape | Sites | What carries the definition |
|---|---|---|
| Category noun plus outcome or audience, in one line | C, D, E, F, J | The headline itself. A stranger knows what the thing is after one line. |
| Short abstract or rhythmic tagline (two fragments, or a brand statement) | A, G, H, K | The subhead has to do all the defining work. |
| Verb plus object, leading with the outcome | B | Subhead explains the job the product does. |

Details that recur:

- Headlines are short: 4 to 9 words in every case.
- Where the headline is abstract, the subhead is always one sentence that names the category in plain terms and then states the outcome. Site K adds a label style line between headline and body to pin the category down.
- Subheads are one sentence, roughly 9 to 20 words. Several use a three part parallel list (three verbs, or three or four capability areas).
- Site A adds a credibility clause to the subhead (origin of the underlying technology). Site E puts a market position claim in the headline.
- Sites G and E, both sold into banks, name the buyer range in or near the hero (which kinds of institution it is for).
- No site puts more than two buttons in the hero. No site puts a paragraph of body copy in the hero beyond one or two sentences.

The clearest first screens were the category noun plus outcome ones. The abstract taglines only work because the subhead rescues them, and on a quick skim the reader may not get that far.

## 3. How "how it works" is shown

The most striking finding: a numbered, step by step explanation is rare. Only 2 of 11 sites show one on the homepage.

| Approach | Sites | Notes |
|---|---|---|
| Three step sequence tied to a diagram or code panel, with timing labels on each step | J | The clearest mechanism explanation in the set. Steps are written as what happens to the data, not as features. |
| Four step numbered getting started list with commands | I | Engineer only. Explains adoption, not mechanism. |
| Three pillars standing in for a process (for example move, model, use) | A, B, F | Reads as a sequence but is not labelled as one. |
| Before and after comparison | K | Two columns: the world without the product and with it. |
| Animated replay comparing the old way and the new way on time and cost | J, K | Effective for cost and speed claims because the saving is watched, not asserted. |
| Problem framing that lists the alternatives and what each lacks, with one diagram | J | Generic categories of alternative, not named rivals. |
| Tabbed feature summaries with short videos | H | Explains features, not the flow. |
| Choice of integration paths (three options) plus a time to set up figure | D | Answers "how hard is it" instead of "how does it work". |
| No mechanism on the homepage at all | C, E, G | Left to product sub-pages. |

Where steps exist there are three or four, never more. Diagrams are simple left to right flows: sources, the product, consumers.

For most of these sites the absence of a mechanism section is a gap, not a choice to copy. Executive readers are told the outcome but not given a picture of what the product does to their data.

## 4. Layering depth for executives and engineers

No site uses a toggle on the homepage to switch audience. Depth is layered in five ways:

1. Vertical order on one page. Outcome language at the top, technical detail lower down. Site D is the cleanest example: business sections first, one clearly labelled developer block near the bottom with throughput figures and docs links. Site G does the same with a benefits block above an architecture block.
2. Separate role pages reached from the navigation. Site A offers one page for executives and one for practitioners under its "why us" menu. The homepage stays outcome led.
3. A Developers menu item that holds everything technical (docs, API reference, quickstart, libraries, status, changelog). Sites D, E and J. Site E keeps all code and technical detail off the homepage entirely.
4. Tabs by use case or product inside one section, with a short bulleted panel and one deeper link per tab. Sites A, C, H, J, K. This lets a reader self select without leaving the page.
5. Plain language FAQ at the foot of the page that defines the product and its vocabulary. Sites A, C, K. This serves executives and search engines at once.

Within sections, a common device is the paired sentence: an outcome line for the senior reader, followed by one line of mechanism for the technical reader. Site G's architecture rows and Site J's capability blocks both work this way.

Segmentation by institution type (Site G: large banks, regional banks, fintechs) or by industry (Sites A, H) is used more often than segmentation by job title.

## 5. Navigation grouping

Seven sites exposed their menus. The pattern is stable:

- 4 to 6 top level groups.
- The usual set: Product (or Platform or Solutions), Use cases or Who we serve, Developers or Learn, Resources, Pricing, Company.
- One persistent button on the right, sometimes two (one sales, one self serve), plus a quiet sign in link.

Variations worth noting:

- Site J has only three groups (Product, Learn, About) and tucks customer stories and pricing under Product.
- Site G, selling to banks, drops Pricing and Developers entirely and uses: Solutions, Who we serve, Our approach, About us, Contact. "Our approach" holds case studies, insights and partners. This is a navigation built for an executive buyer.
- Site E splits Resources into two labelled columns by audience.
- Site A has a "Why us" group as the first item, holding the role pages and comparison content.
- Site H has eight top level items, which is noticeably harder to scan than the others.
- Product menus on multi product sites are grouped by capability area with short sub links (Sites D, E), not as a flat list.
- Footers mirror the top navigation almost exactly on every site.

## 6. Call to action wording and repetition

- One primary action is chosen and repeated in three places: header, hero and closing band. This holds on 9 of 11 sites.
- Sales led sites use a demo or conversation request as the primary action (Sites E, G, K). Self serve sites use a free start (Sites A, B, D, F, H, J). Site G uses a single demo action everywhere and nothing else.
- Where there are two hero buttons, one is the commitment action and the other is a lower effort look (see the platform, explore the product, watch a demo). Sites C, K.
- Button labels are two to four words, verb first.
- Section level links use a small fixed vocabulary of verbs per site (read the story, learn more, explore, view case study), so the reader learns what each kind of link does.
- Site E ends the homepage with the contact form itself, not a button that leads to a form.
- Site F offers a specific consult tied to a cost saving claim, placed next to that claim. A specific offer in context, not a generic contact button.
- Site A closes with three parallel options (try, talk to a specialist, explore demos) so different readers each have an exit.
- Inconsistency is a visible flaw where it occurs: Site J words the same secondary action two different ways, and Site A uses three different primary labels across header and hero.

## 7. How proof is presented

| Proof type | Where it sits | Sites |
|---|---|---|
| Customer logo strip | Directly under the hero | B, D, F, G, J, K |
| Value statements each tied to a named customer metric | Directly under the hero | A |
| Named quotes with name, job title and link to the full story | Upper middle (G, H) or lower half (D, J) | D, G, H, J |
| Case study cards that lead with one bold metric | Middle | B, D, E |
| Stats band of three to six large numbers with short labels | Middle | B, C, D, E, K |
| Analyst recognition and review badges | Announcement bar or a recognition block low on the page | B, C, K |
| Compliance and security badges | A dedicated security block or the footer | B, H |
| Video customer stories | Middle to lower | J, K |
| Use case tab with a customer result attached | Inside the tab panel | A, J |
| Investor logos | Lower | J |

Patterns:

- Proof is layered: a light signal at the top (logos), quantified results in the middle, long form stories linked out.
- The strongest format is a metric attached to a named customer and placed next to the claim it supports (Sites A, B, D, J). Free floating stats bands are common but less convincing.
- Sites selling to regulated buyers show quotes from senior named people with job titles (Site G) and give security and compliance its own block (Site B).
- Site G states reliability and recovery figures inside its architecture block, so technical proof sits where the architect is reading.
- Site K measures the product against the status quo (accuracy gained, cost avoided), not against a rival.
- Some sites show no numbers at all on the homepage (Site H) and lean on logos and quotes alone.

## 10 patterns worth using

For a product that turns bank systems of record data into governed, AI-ready data quickly and cheaply, sold to senior bank executives first and architects second.

1. **Define the product in the headline as category noun plus outcome.** One line, under ten words, that says what it is and what the bank gets. If the headline has to be a tagline, the subhead must name the category in plain terms. A stranger should be able to repeat what the product is after reading the first screen only.
2. **One sentence subhead with a three part shape.** Source, what happens, result: bank systems of record in, governed and AI-ready data out, with speed and cost as the qualifier. One sentence, no more than about 20 words.
3. **Name the buyer on or near the first screen.** The bank facing sites say which institutions they serve. Saying "for banks" early lets a senior reader decide in seconds that the page is for them.
4. **Put proof in the second block, and prefer numbers tied to a claim.** Since we lead with numbers only, use three value statements each carrying one figure (time, cost, coverage), placed directly under the hero. Attach each number to the claim it supports instead of collecting them in a separate stats band.
5. **Show the mechanism as three steps with one left to right diagram.** Sources, the product, consumers. Write each step as what happens to the data, and label each with a time or cost figure. Almost no site does this well, so it is a cheap way to be clearer than the field.
6. **Use a before and after block for the cost and speed case.** Old way against new way, measured against the status quo in generic terms (batch pipelines, manual mapping), never against a named rival. This suits a "quickly and cheaply" message and keeps to our rule on competitor names.
7. **Layer depth by vertical order, then by sub-page.** Outcomes, proof and the three step picture at the top for executives. One clearly labelled architecture block lower down for architects, written as paired lines: outcome first, mechanism second. Full technical depth lives on sub-pages. No audience toggle.
8. **Keep navigation to four or five groups built for an executive buyer.** Modelled on the bank facing site: Platform, Who we serve or Use cases, How it works or Our approach, Resources, Company. Technical material sits under one clearly named item, not spread across the menu. Footer mirrors the header.
9. **One primary call to action, worded identically in header, hero and closing band.** For a sales led bank product this is a conversation or demo request. Offer one lower effort secondary action (see how it works) and keep a small fixed set of verbs for section links.
10. **Give security, governance and compliance their own block, and close with a plain language FAQ.** Regulated buyers look for this before they read features. A short FAQ at the foot that defines the product and its terms serves executives who skipped the detail and helps search.

## 5 patterns to avoid

1. **An abstract or rhythmic tagline that leaves the product undefined.** Four sites lead with a short slogan and rely on the subhead to explain. A senior reader skimming the first line learns nothing about what the product is.
2. **Feature cards and tabs standing in for an explanation.** Most sites list capabilities without ever showing what happens to the data. Tabs also hide content from anyone who does not click. Do not let a tabbed capability grid replace the three step picture.
3. **Announcement bars, event banners, news carousels and resource rows near the top.** They push the definition and the proof down the page and serve the vendor's calendar, not the reader. Several sites place two or three of these above the first real explanation.
4. **Many competing calls to action, or the same action worded differently.** Three different primary labels across header and hero, or a secondary action that changes wording between the top and the bottom of the page, makes the next step unclear. Likewise eight top level navigation items.
5. **Engineer first material on the homepage, and proof with no numbers.** Code panels, query plans and command line steps before any business outcome lose the executive on the first scroll. At the other extreme, logo walls and stats bands that float free of any claim, or proof made of analyst badges alone, do not persuade. For us a logo wall is also unlikely to be available, so quantified claims have to carry the weight.
