import { PRODUCT_GROUPS } from "@/lib/productNav";
import { ArrowDown, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { QBricksText, brand } from "@/components/ui/QBricksText";
import { Reveal } from "@/components/ui/Reveal";
import { pageMeta } from "@/lib/seo";
import { CTA, STEPS, WORKS_WITH } from "@/lib/story";

export const metadata = pageMeta({
  title: "How it works: connect, check, build, deliver",
  description:
    "How QBricks gets your data ready for AI in four steps: connect, check, build and deliver. The pipeline work runs on one machine in place of a cluster.",
  path: "/product",
});

// Depth for each step, in plain words. Wording and sources follow
// Context/website-overhaul-dec-2026/STRATEGY.md section 3; nothing here goes further than its source.
// The top-layer sentence of each step (STEPS in src/lib/story.ts) is shown once, in the picture above;
// each step chapter opens with its depth, not the summary again.
const depth = [
  {
    heading: "It starts with the systems you already record your data in.",
    points: [
      {
        title: "What streams",
        text: "Change. After the first load, QBricks moves only what has changed, not the whole table again each night. It takes the place of the nightly full reload.",
      },
      {
        title: "Two ways in",
        text: "Directly from your core systems (your systems of record), or from a governed database you already land data in. Either way, every record is processed and governed in the same way.",
      },
    ],
  },
  {
    heading: "Rules agreed first. Every record checked against them.",
    points: [
      {
        title: "Who agrees the rules",
        text: "You do, up front, before any data lands. The rules are written down as a data contract in the Open Data Contract Standard (ODCS), an open standard. A contract sets out the structure of the data, the quality thresholds it must meet and who owns it.",
      },
      {
        title: "When a record fails",
        text: "It is stopped on the way in, before it lands, and shown to a person. Bad data is rejected before it uses any compute further down the line.",
      },
      {
        title: "What Risk and Audit can see",
        text: "Before-and-after files keep every accepted and rejected record, with the rule that decided it. Every transformation and exception can be tracked and viewed by Risk, Compliance and Internal Audit.",
      },
    ],
  },
  {
    heading: "Pipelines generated from the rules you agreed.",
    points: [
      {
        title: "The ETL layer",
        text: "This is the ETL layer, the pipelines that move and shape your data. QBricks generates them from the data contracts and runs them on EOS, our engine.",
      },
      {
        title: "Built from metadata",
        text: "Data products are built from metadata, the description of your data and the rules it must meet, not from hand-built pipelines. Each data product carries its rules, as a data contract, its quality score and its history, known as lineage: the record of where the data came from and what was done to it.",
      },
      {
        title: "The agents built into QBricks",
        text: "QBricks has agents built in. They help with the metadata work: they propose improvements to metadata and quality rules, while isolated from the data lake. A person approves every change.",
      },
    ],
  },
  {
    heading: "Delivered to where your teams already work.",
    points: [
      {
        title: "Into your data platform",
        text: "As tables in open formats (Delta and Iceberg), so they stay portable, in Microsoft Fabric or Snowflake. They can be registered in your governance catalogue, the place your organisation lists and controls its data.",
      },
      {
        title: "Into your own database",
        text: "Data products can be delivered to your own database instead, including one on your own premises.",
      },
      {
        title: "Straight to your data scientists",
        text: "Through the QBricks Python SDK. Data science teams connect with a few lines of Python and pull data products directly, with no waiting on engineering for each new data set.",
      },
    ],
  },
];

// Card titles are the headlines of the two sub-pages, as written by David (25 Oct 2026).
const onTheData = [
  {
    label: "Machine learning",
    href: "/product/machine-learning",
    title: "Machine learning where your governed data already lives.",
    text: "Use our models, build your own in SQL, or take the data to the models you already trust.",
    link: "Read about machine learning",
    img: "/assets/brand/hero-ml.webp",
    alt: "Clear glass cubes stacked in columns of different heights, each column topped with a red cube",
  },
  {
    label: "Agents",
    href: "/product/agents",
    title: "Agents that work on governed data, not around it.",
    text: "Build agents of your own on the data QBricks delivers, connect the agent platforms you already use, or put the agents built into QBricks to work.",
    link: "Read about agents",
    img: "/assets/brand/hero-agents.webp",
    alt: "A row of clear and red glass cubes standing side by side, with one larger red cube in the middle",
  },
];

// Why the compute bill is lower: one reason from each of the first three steps.
const savings = [
  {
    step: 0,
    title: "Only changes move.",
    text: "After the first load, QBricks moves only what has changed, not the whole table again each night. Compute follows what changed today, not the size of what you already hold.",
  },
  {
    step: 1,
    title: "Bad data stops early.",
    text: "A record that fails its rules is stopped on the way in, before it uses any compute further down the line.",
  },
  {
    step: 2,
    title: "No cluster to coordinate.",
    text: "A cluster pays to split work up, pass it between machines and put it back together. EOS, our engine, runs the pipeline work on one machine and does none of that.",
  },
];

const textLink = "inline-flex items-center gap-2 text-sm font-semibold text-q-brand-deep underline-offset-4 hover:underline";

export default function ProductPage() {
  return (
    <main className="min-h-screen bg-white selection:bg-q-brand/30 selection:text-q-ink">
      {/* Hero: what this page is for, and what to do next */}
      <section className="relative overflow-hidden border-b border-black/5 page-hero pb-[max(22vw,172px)]">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-0 h-[max(19vw,150px)]" aria-hidden="true">
          <Image src="/assets/brand/hero-product.webp" alt="" fill priority className="object-cover object-bottom" sizes="100vw" />
        </div>

        <div className="container-x relative z-10 text-center">
          <p className="eyebrow mb-6">How it works</p>
          <h1 className="h-display mx-auto max-w-5xl text-balance">Four steps from your core systems to data your AI can use.</h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-q-gray-700 [text-wrap:pretty] sm:mt-8 sm:text-xl md:text-2xl">
            <QBricksText /> connects to your core systems, checks every record, builds the pipelines and delivers the data. The pipeline work runs on one machine in place of a cluster, which is where the saving comes from.
          </p>
          <Link href={CTA.href} className="btn-primary group mt-10 w-full sm:w-auto">
            {CTA.label} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <p className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-8">
            <Link href="/product/compute-savings" className={textLink}>
              See the measured results <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/resources/cost-calculator" className={textLink}>
              Model it on your own numbers <ArrowRight className="h-4 w-4" />
            </Link>
          </p>
        </div>
      </section>

      {/* The picture: what actually happens */}
      <section id="four-steps" className="section-y-sm border-b border-black/5 bg-white">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <div>
              <p className="eyebrow mb-3">The four steps</p>
              <h2 className="h-section">What happens at each step.</h2>
            </div>
            <p className="text-lg leading-relaxed text-q-gray-700 lg:pt-8">
              Four steps turn the data in your core systems into data products: clean, approved data sets that carry their rules, quality score and history. Our aim is a new data product for your AI team in hours, not months of waiting on pipelines.
            </p>
          </div>
          <div className="mt-10 lg:mt-14">
            <HowItWorks />
          </div>
        </div>
      </section>

      {/* The mechanism, tied to the money: one reason from each of the first three steps */}
      <section id="the-saving" className="section-y-sm scroll-mt-24 border-b border-black/5 bg-white">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <div>
              <p className="eyebrow mb-3">The saving</p>
              <h2 className="h-section">Where the saving comes from.</h2>
            </div>
            <div className="lg:pt-8">
              <p className="text-lg leading-relaxed text-q-gray-700">
                Three of the four steps are also the reason the compute bill for the work you move is lower. Together, our estimate is up to 85% less compute on each job you move.
              </p>
              <p className="mt-6">
                <Link href="/resources/cost-calculator" className={textLink}>
                  Model it on your own numbers <ArrowRight className="h-4 w-4" />
                </Link>
              </p>
            </div>
          </div>
          <ul className="mt-10 grid gap-4 lg:mt-14 lg:grid-cols-3 lg:gap-5">
            {savings.map((saving, i) => (
              <li key={saving.title} className="flex">
                <Reveal delay={i * 0.08} className="tile flex w-full flex-col px-6 py-8 sm:px-9 sm:py-10 lg:px-8 xl:px-10">
                  <h3 className="font-display text-2xl font-medium leading-tight tracking-tight text-q-ink xl:text-[1.75rem]">{saving.title}</h3>
                  <p className="mt-4 leading-relaxed text-q-gray-700">{brand(saving.text)}</p>
                  <p className="mt-auto pt-8">
                    <a href={`#${STEPS[saving.step].name.toLowerCase()}`} className={textLink}>
                      Step {saving.step + 1}: {STEPS[saving.step].name} <ArrowDown className="h-4 w-4" />
                    </a>
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* One chapter per step: the number and name from the picture above, then the depth. */}
      {depth.map((step, index) => (
        <section
          key={STEPS[index].name}
          id={STEPS[index].name.toLowerCase()}
          className={`scroll-mt-24 bg-white ${index === 0 ? "pt-14 md:pt-20 lg:pt-24" : "pt-4 lg:pt-5"} ${index === depth.length - 1 ? "border-b border-black/5 pb-14 md:pb-20 lg:pb-24" : ""}`}
        >
          <div className="container-x">
            <Reveal className="tile grid gap-8 px-6 py-8 sm:px-9 sm:py-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 lg:px-12 lg:py-12">
              <div>
                <p className="font-display text-[4rem] font-light leading-none tracking-[-0.04em] text-q-brand-ember md:text-[5.5rem] lg:text-[6.5rem]" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <p className="eyebrow mb-3 mt-6 md:mt-8">
                  Step {index + 1}: {STEPS[index].name}
                </p>
                <h2 className="h-sub max-w-md">{step.heading}</h2>
              </div>
              <dl className="divide-y divide-black/10 border-t border-black/10 lg:mt-3">
                {step.points.map((point) => (
                  <div key={point.title} className="grid gap-x-8 gap-y-2 py-6 last:pb-0 sm:grid-cols-[11rem_minmax(0,1fr)] md:py-7 xl:grid-cols-[13rem_minmax(0,1fr)]">
                    <dt className="font-display text-xl font-medium leading-snug tracking-tight text-q-ink">{brand(point.title)}</dt>
                    <dd className="leading-relaxed text-q-gray-700">{brand(point.text)}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </section>
      ))}

      {/* Where it runs: does it replace what I run, and where does my data go */}
      <section id="where-it-runs" className="section-y-sm scroll-mt-24 border-b border-black/5 bg-white">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-stretch lg:gap-12">
            <div className="flex flex-col justify-center lg:py-6">
              <p className="eyebrow mb-3">Where it runs</p>
              <h2 className="h-section">Inside your environment, alongside what you run.</h2>
              <p className="mt-6 text-lg leading-relaxed text-q-gray-700">
                The engine runs as a container inside your environment, and data never leaves your tenancy. {brand(WORKS_WITH)} The pipeline work you choose moves to EOS, our engine, and runs there on one machine in place of a cluster. Everything else stays where it is.
              </p>
              <p className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-8">
                <Link href="/integrations" className={textLink}>
                  See how it fits each platform <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/product/bring-your-own-cloud" className={textLink}>
                  Bring your own cloud <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/eos#benchmarks" className={textLink}>
                  Read about EOS <ArrowRight className="h-4 w-4" />
                </Link>
              </p>
            </div>
            <Reveal className="tile relative min-h-[15rem] sm:min-h-[20rem] lg:min-h-[30rem]">
              <Image
                src="/assets/brand/hero-why.webp"
                alt="One red glass cube standing on a floor of clear glass tiles"
                fill
                sizes="(min-width: 1024px) 680px, 100vw"
                className="tile-img object-cover object-[76%_100%]"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* What you can run on the data */}
      <section id="on-the-data" className="section-y-sm scroll-mt-24 bg-white">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <div>
              <p className="eyebrow mb-3">After delivery</p>
              <h2 className="h-section">What you can run on the data.</h2>
            </div>
            <p className="text-lg leading-relaxed text-q-gray-700 lg:pt-8">
              Machine learning and agents are two things you can run on the data <QBricksText /> delivers, alongside the models and agent platforms you already use. Most of the agents here are yours, working on data that has already been checked. The agents built into <QBricksText />, met in step 3, help with the work of keeping data governed, such as metadata and quality rules.
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:mt-14 lg:gap-5">
            {onTheData.map((item, i) => (
              <Reveal key={item.href} delay={i * 0.08}>
                <article className="tile group flex h-full flex-col">
                  <div className="flex flex-1 flex-col px-6 pt-8 sm:px-9 sm:pt-10 lg:px-10">
                    <p className="text-q-gray-600">{item.label}</p>
                    <h3 className="mt-3 max-w-md font-display text-2xl font-medium leading-tight tracking-tight text-q-ink md:text-[1.75rem] lg:text-[2rem]">{item.title}</h3>
                    <p className="mt-4 max-w-lg leading-relaxed text-q-gray-700">{brand(item.text)}</p>
                    <p className="mt-auto pt-6">
                      <Link href={item.href} className={textLink}>
                        {item.link} <ArrowRight className="h-4 w-4" />
                      </Link>
                    </p>
                  </div>
                  <div className="relative mt-6 aspect-[21/9] w-full overflow-hidden">
                    <Image
                      src={item.img}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 768px) 680px, 100vw"
                      className="tile-img object-cover object-bottom transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-8">
            <Link href="/resources/10-reasons-why" className={textLink}>
              Watch the 10 reasons video <ArrowRight className="h-4 w-4" />
            </Link>
          </p>
        </div>
      </section>

      {/* Every product page, grouped as in the menu */}
      <section id="explore" className="section-y-sm scroll-mt-24 border-t border-black/5 bg-white">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <div>
              <p className="eyebrow mb-3">Go deeper</p>
              <h2 className="h-section">Everything in the product.</h2>
            </div>
            <p className="text-lg leading-relaxed text-q-gray-700 lg:pt-8">
              Each page takes one part of <QBricksText /> and shows what it does, with a worked example or the measured figures behind it.
            </p>
          </div>
          <div className="mt-10 grid gap-x-10 gap-y-10 md:grid-cols-3 lg:mt-14">
            {PRODUCT_GROUPS.map((group) => (
              <div key={group.title}>
                <h3 className="border-b border-black/15 pb-4 text-q-gray-600">{group.title}</h3>
                <ul>
                  {group.links
                    .filter((link) => link.href !== "/product")
                    .map((link) => (
                      <li key={link.href} className="border-b border-black/10">
                        <Link href={link.href} className="group flex items-start justify-between gap-4 py-5">
                          <span>
                            <span className="block font-display text-[1.375rem] font-medium leading-snug tracking-tight text-q-ink transition-colors group-hover:text-q-brand-deep">{link.label}</span>
                            <span className="mt-1 block leading-relaxed text-q-gray-700">{link.summary}</span>
                          </span>
                          <ArrowRight className="mt-1.5 h-4 w-4 shrink-0 text-q-brand-deep transition-transform group-hover:translate-x-1" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta />
    </main>
  );
}
