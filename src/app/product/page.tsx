import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { QBricksText, brand } from "@/components/ui/QBricksText";
import { pageMeta } from "@/lib/seo";
import { CTA, STEPS, WORKS_WITH } from "@/lib/story";

export const metadata = pageMeta({
  title: "How it works",
  description:
    "How QBricks gets your data ready for AI at a lower, capped and fixed compute cost, in four steps: connect to your core systems, check every record, build the pipelines automatically and deliver the data.",
  path: "/product",
});

// Depth for each step, in plain words. Wording and sources follow
// Context/website-overhaul-dec-2026/STRATEGY.md section 3; nothing here goes further than its source.
// The top-layer sentence of each step (STEPS in src/lib/story.ts) is shown once, in the picture above;
// each step section opens with its depth, not the summary again.
const depth = [
  {
    heading: "It starts with the systems you already record your data in.",
    intro: "Exactly what streams, and from where:",
    points: [
      {
        title: "What streams",
        text: "Change. After the first load, QBricks moves only what has changed, not the whole table again each night. It takes the place of the nightly full reload.",
      },
      {
        title: "Two ways in",
        text: "Directly from the system of record, or from a governed database you already land data in. Either way, every record is processed and governed in the same way.",
      },
    ],
  },
  {
    heading: "Rules agreed first. Every record checked against them.",
    intro: "Who agrees the rules, what happens when a record fails, and what Risk and Audit can see:",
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
    intro: "How the pipelines are built, what a data product carries, and what the agents inside QBricks do:",
    points: [
      {
        title: "The ETL layer",
        text: "This is the ETL layer, the pipelines that move and shape your data. QBricks generates them from the data contracts and runs them on EOS, the engine inside QBricks.",
      },
      {
        title: "Built from metadata",
        text: "Data products are built from metadata, the description of your data and the rules it must meet, not from hand-built pipelines. Each data product carries its rules, as a data contract, its quality score and its history, known as lineage: the record of where the data came from and what was done to it.",
      },
      {
        title: "The agents inside QBricks",
        text: "QBricks has agents built in. They help with the metadata work: they propose improvements to metadata and quality rules, while isolated from the data lake. A person approves every change.",
      },
    ],
  },
  {
    heading: "Delivered to where your teams already work.",
    intro: "Three ways the data arrives:",
    points: [
      {
        title: "Into your data platform",
        text: "As tables in open formats (Delta and Iceberg), so they stay portable, in Microsoft Fabric or Snowflake. They are registered in your governance catalogue, the place your organisation lists and controls its data.",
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
    title: "Machine learning where your governed data already lives",
    text: "Use our models, build your own in SQL, or take the data to the models you already trust.",
    link: "Read about machine learning",
  },
  {
    label: "Agents",
    href: "/product/agents",
    title: "Agents that work on governed data, not around it",
    text: "Build agents of your own on the data QBricks delivers, connect the agent platforms you already use, or put the agents built into QBricks to work.",
    link: "Read about agents",
  },
];

const textLink = "inline-flex items-center gap-2 text-sm font-semibold text-q-brand-deep underline-offset-4 hover:underline";

export default function ProductPage() {
  return (
    <main className="min-h-screen bg-white selection:bg-q-brand/30 selection:text-q-ink">
      {/* Hero: what it is, in one sentence, and what to do next */}
      <section className="relative overflow-hidden border-b border-black/5 page-hero pb-[22vw]">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-0 h-[19vw]" aria-hidden="true">
          <Image src="/assets/brand/hero-product.webp" alt="" fill priority className="object-cover object-bottom" sizes="100vw" />
        </div>

        <div className="container-x relative z-10 text-center">
          <p className="eyebrow mb-6">How it works</p>
          <h1 className="h-display mx-auto max-w-5xl font-black tracking-tight text-q-ink">
            How <QBricksText /> works.
          </h1>
          <p className="mx-auto mt-8 max-w-3xl text-xl leading-relaxed text-q-gray-700 [text-wrap:balance] md:text-2xl">
            <QBricksText /> gets the data in your core systems, such as core banking and payments, ready for AI. It does the work on one machine in place of a cluster, which keeps the cost of compute, the processing power you pay for, capped, fixed and far lower. Our aim: data ready in hours, not months.
          </p>
          <Link href={CTA.href} className="btn-primary group mt-10">
            {CTA.label} <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
          <p className="mt-6">
            <Link href="/eos" className={textLink}>
              See the test results <ArrowRight className="h-4 w-4" />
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
              A data product is a clean, approved data set that carries its rules, quality score and history. The hours in our claim are the time to a new data product for your AI team, in place of months of waiting on pipelines. That is our stated aim, not a measured result at a client. After that, changes stream in as they land, in place of a nightly batch.
            </p>
          </div>
          <div className="mt-12">
            <HowItWorks />
          </div>
        </div>
      </section>

      {/* One section per step: straight to the depth. The plain sentence is in the picture above. */}
      {depth.map((step, index) => (
        <section key={STEPS[index].name} id={STEPS[index].name.toLowerCase()} className="section-y-sm scroll-mt-24 border-b border-black/5 bg-white">
          <div className="container-x">
            <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
              <div>
                <p className="eyebrow mb-3">
                  Step {index + 1} · {STEPS[index].name}
                </p>
                <h2 className="h-sub">{step.heading}</h2>
              </div>
              <div className="lg:pt-1">
                <p className="text-lg font-semibold leading-relaxed text-q-ink">{brand(step.intro)}</p>
                <dl className="mt-4 divide-y divide-black/10 border-y border-black/10">
                  {step.points.map((point) => (
                    <div key={point.title} className="grid gap-x-6 gap-y-1 py-4 sm:grid-cols-[11rem_minmax(0,1fr)]">
                      <dt className="font-black leading-snug tracking-tight text-q-ink">{brand(point.title)}</dt>
                      <dd className="text-[15px] leading-relaxed text-q-gray-600">{brand(point.text)}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Where it runs: does it replace what I run, and where does my data go */}
      <section id="where-it-runs" className="section-y-sm scroll-mt-24 border-b border-black/5 bg-white">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <div>
              <p className="eyebrow mb-3">Where it runs</p>
              <h2 className="h-section">Inside your environment, alongside what you run.</h2>
            </div>
            <div className="lg:pt-8">
              <p className="text-lg leading-relaxed text-q-gray-700">
                The engine runs as a container inside your environment, and data never leaves your tenancy. {brand(WORKS_WITH)} The pipeline work you choose moves to EOS, and everything else stays where it is.
              </p>
              <p className="mt-5 text-lg leading-relaxed text-q-gray-700">
                On EOS, that pipeline work runs on one machine in place of a cluster: up to 85% less compute per job moved to EOS (our estimate).
              </p>
              <p className="mt-7 flex flex-col gap-3 sm:flex-row sm:gap-8">
                <Link href="/integrations" className={textLink}>
                  See how it fits each platform <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/eos" className={textLink}>
                  Read about EOS <ArrowRight className="h-4 w-4" />
                </Link>
              </p>
            </div>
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
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {onTheData.map((item) => (
              <article key={item.href} className="premium-card flex flex-col p-7 md:p-8">
                <p className="text-sm font-semibold text-q-gray-500">{item.label}</p>
                <h3 className="mt-3 text-[1.35rem] font-black leading-snug tracking-tight text-q-ink">{item.title}</h3>
                <p className="mt-4 leading-relaxed text-q-gray-700">{brand(item.text)}</p>
                <p className="mt-auto pt-6">
                  <Link href={item.href} className={textLink}>
                    {item.link} <ArrowRight className="h-4 w-4" />
                  </Link>
                </p>
              </article>
            ))}
          </div>
          <p className="mt-10">
            <Link href="/resources/10-reasons-why" className={textLink}>
              Watch the video: 10 reasons why <QBricksText /> <ArrowRight className="h-4 w-4" />
            </Link>
          </p>
        </div>
      </section>

      <ClosingCta />
    </main>
  );
}
