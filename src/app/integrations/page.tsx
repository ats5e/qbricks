import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { QBricksText, brand } from "@/components/ui/QBricksText";
import { Reveal } from "@/components/ui/Reveal";
import { pageMeta } from "@/lib/seo";
import { CTA, SECONDARY_CTA } from "@/lib/story";

export const metadata = pageMeta({
  title: "How it fits your platform: Fabric and Snowflake",
  description:
    "QBricks runs alongside Microsoft Fabric, Snowflake or your own database. The pipeline work you move runs on one machine, at a capped, fixed compute cost.",
  path: "/integrations",
});

// Division of labour as on the homepage, sourced from the platform pages
// (the platform pages under src/app/resources). Each platform page keeps its own list.
const takesOn = [
  "Connecting to your core systems",
  "Checking every record against its data contract",
  "Building the pipelines and the data products",
  "Running that work on low-cost compute",
];
const stays = [
  "Hosting and cataloguing your data",
  "BI and analytics",
  "Large-scale engineering and your own event streaming",
  "Machine learning and generative AI",
];

// One sentence each on how the data is handed over, from that platform's own page.
// The last card is the bank's own database, which has no page of its own: it links to the delivery step.
const platforms: { name: string; href: string; link?: string; logo: string; logoClass: string; text: string }[] = [
  {
    name: "Microsoft Fabric",
    href: "/resources/qbricks-fabric",
    logo: "/assets/partners/Fabric-dark.png",
    logoClass: "h-10 max-w-[12rem]",
    text: "Data products land as open Delta Parquet in OneLake, where Fabric stores its data, ready for Power BI and Copilot.",
  },
  {
    name: "Snowflake",
    href: "/resources/qbricks-snowflake",
    logo: "/assets/partners/Snowflake.png",
    logoClass: "h-8 max-w-[10rem]",
    text: "Data products arrive as Apache Iceberg tables, which Snowflake reads natively.",
  },
  {
    name: "Cloudera",
    href: "/resources/qbricks-cloudera",
    logo: "/assets/partners/Cloudera_logo.webp",
    logoClass: "h-6 max-w-[10rem]",
    text: "Data products are delivered as Apache Iceberg tables and can be registered through Apache Polaris, an open catalogue.",
  },
  {
    name: "Alteryx",
    href: "/resources/qbricks-alteryx",
    logo: "/assets/partners/Alteryx.png",
    logoClass: "h-8 max-w-[9rem]",
    text: "Data products land in the stores your Alteryx workflows already read: warehouse tables, databases or files.",
  },
  {
    name: "Quantexa",
    href: "/resources/qbricks-quantexa",
    logo: "/assets/partners/Quantexa-dark.png",
    logoClass: "h-7 max-w-[10rem]",
    text: "Data products are delivered already mapped, field by field, to the Quantexa data model, ready for entity resolution: working out which records refer to the same person or company.",
  },
  {
    name: "Oracle",
    href: "/product#deliver",
    link: "See the delivery step",
    logo: "/assets/partners/Oracle.png",
    logoClass: "h-7 max-w-[10rem]",
    text: "Your own database. QBricks also delivers data products to a database you run yourself, such as an Oracle database on your own premises.",
  },
];

const textLink = "inline-flex items-center gap-2 text-sm font-semibold text-q-brand-deep underline-offset-4 hover:underline";

export default function IntegrationsPage() {
  return (
    <main className="min-h-screen bg-white selection:bg-q-brand/30 selection:text-q-ink">
      {/* Does it replace what I run */}
      <section className="page-hero relative overflow-hidden border-b border-black/5 pb-[max(22vw,172px)]">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-0 h-[max(19vw,150px)]" aria-hidden="true">
          <Image src="/assets/brand/hero-integrations.webp" alt="" fill priority className="object-cover object-bottom" sizes="100vw" />
        </div>

        <div className="container-x relative z-10 text-center">
          <p className="eyebrow mb-6">Integrations</p>
          <h1 className="h-display mx-auto max-w-5xl">
            How <QBricksText /> fits the platform you run.
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-q-gray-700 [text-wrap:pretty] sm:mt-8 sm:text-xl md:text-2xl">
            Nothing to rip out. <QBricksText /> runs alongside Microsoft Fabric, Snowflake or your own database. The pipeline work you move runs on one machine in place of a cluster, at a capped, fixed compute cost.
          </p>
          <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
            <Link href={CTA.href} className="btn-primary group">
              {CTA.label} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href={SECONDARY_CTA.href} className="btn-secondary">
              {SECONDARY_CTA.label}
            </Link>
          </div>
        </div>
      </section>

      {/* Who does what */}
      <section id="who-does-what" className="section-y-sm bg-white">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <div>
              <p className="eyebrow mb-3">Who does what</p>
              <h2 className="h-section">
                What <QBricksText /> takes on, and what stays where it is.
              </h2>
            </div>
            <div className="lg:pt-8">
              <p className="text-lg leading-relaxed text-q-gray-700">
                You choose which pipelines move: the jobs that move and shape your data. They then run on EOS, our engine, on one machine in place of a cluster. Nothing else moves. The engine runs inside your own environment, and your data never leaves it.
              </p>
              <p className="mt-4 leading-relaxed text-q-gray-700">
                Our estimate is up to 85% less compute on each job you move. It is yours to test.
              </p>
              <p className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-8">
                <Link href="/product/bring-your-own-cloud" className={textLink}>
                  Bring your own cloud <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/eos#benchmarks" className={textLink}>
                  See the test results <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/resources/cost-calculator" className={textLink}>
                  Model it on your own numbers <ArrowRight className="h-4 w-4" />
                </Link>
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-4 lg:mt-14 lg:grid-cols-2 lg:gap-5">
            <Reveal>
              <div className="tile group flex h-full flex-col">
                <div className="px-6 pt-8 sm:px-9 sm:pt-10 lg:px-10">
                  <h3 className="font-display text-[clamp(1.75rem,2.8vw,2.5rem)] font-medium leading-tight tracking-tight text-q-ink">
                    <QBricksText /> takes on
                  </h3>
                  <ul className="mt-6 divide-y divide-black/10 border-t border-black/10 lg:mt-8">
                    {takesOn.map((item) => (
                      <li key={item} className="py-4 text-lg leading-snug text-q-gray-700">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="relative mt-auto aspect-[21/9] w-full overflow-hidden">
                  <Image
                    src="/assets/brand/eos-bar.webp"
                    alt="Many small red glass cubes gathering into one large block"
                    fill
                    sizes="(min-width: 1024px) 640px, 100vw"
                    className="tile-img object-cover object-[72%_50%] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="tile group flex h-full flex-col">
                <div className="px-6 pt-8 sm:px-9 sm:pt-10 lg:px-10">
                  <h3 className="font-display text-[clamp(1.75rem,2.8vw,2.5rem)] font-medium leading-tight tracking-tight text-q-ink">Your platform keeps</h3>
                  <ul className="mt-6 divide-y divide-black/10 border-t border-black/10 lg:mt-8">
                    {stays.map((item) => (
                      <li key={item} className="py-4 text-lg leading-snug text-q-gray-700">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="relative mt-auto aspect-[21/9] w-full overflow-hidden">
                  <Image
                    src="/assets/brand/hero-agents.webp"
                    alt="A row of clear and red glass cubes standing side by side"
                    fill
                    sizes="(min-width: 1024px) 640px, 100vw"
                    className="tile-img object-cover object-bottom transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* How the data is handed to each platform */}
      <section id="platforms" className="section-y-sm border-t border-black/5 bg-white">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <div>
              <p className="eyebrow mb-3">Platform by platform</p>
              <h2 className="h-section">
                How <QBricksText /> hands data to the platform you run.
              </h2>
            </div>
            <p className="text-lg leading-relaxed text-q-gray-700 lg:pt-8">
              <QBricksText /> delivers data products: clean, approved data sets that carry their rules, quality score and history. They arrive in open, portable formats, such as Delta and Iceberg, in the platform you already run or in your own database.
            </p>
          </div>

          {/* Six tiles, one per platform: the logo on a white card, how the data arrives, the link. */}
          <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-5">
            {platforms.map((platform, i) => (
              <li key={platform.name}>
                <Reveal delay={(i % 3) * 0.08} className="h-full">
                  <div className="tile flex h-full flex-col px-6 py-6 sm:px-7 sm:py-7">
                    <div className="flex h-24 items-center rounded-[1.25rem] bg-white px-6 shadow-[0_1px_2px_rgba(0,0,0,0.05),0_8px_24px_-12px_rgba(0,0,0,0.12)]">
                      <Image src={platform.logo} alt={platform.name} width={220} height={56} className={`w-auto object-contain object-left ${platform.logoClass}`} />
                    </div>
                    <p className="mt-7 px-1 leading-relaxed text-q-gray-700">{brand(platform.text)}</p>
                    <p className="mt-auto px-1 pb-2 pt-7">
                      <Link href={platform.href} className={textLink}>
                        {platform.link ?? `Read how it fits ${platform.name}`} <ArrowRight className="h-4 w-4" />
                      </Link>
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingCta secondary />
    </main>
  );
}
