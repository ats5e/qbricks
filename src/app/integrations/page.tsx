import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { QBricksText } from "@/components/ui/QBricksText";
import { pageMeta } from "@/lib/seo";
import { CTA, SECONDARY_CTA } from "@/lib/story";

export const metadata = pageMeta({
  title: "Works with Databricks, Microsoft Fabric and Snowflake",
  description:
    "Nothing to rip out. QBricks works with Databricks, Microsoft Fabric, Snowflake or your own database. It runs alongside your platform, inside your own environment. See who does what.",
  path: "/integrations",
});

// Division of labour as on the homepage, sourced from the platform pages
// (src/app/resources/qbricks-databricks/page.tsx). Each platform page keeps its own list.
const takesOn = [
  "Connecting to your systems of record",
  "Checking every record against its data contract",
  "Building the pipelines and the data products",
  "Running that work on low-cost compute",
];
const stays = [
  "Hosting and cataloguing your data",
  "BI and analytics",
  "Large-scale engineering and streaming",
  "Machine learning and generative AI",
];

// One sentence each on how the data is handed over, from that platform's own page.
const platforms = [
  {
    name: "Databricks",
    href: "/resources/qbricks-databricks",
    logo: "/assets/partners/Databricks-dark.png",
    logoClass: "h-7 max-w-[10rem]",
    text: "Data products arrive as Delta and Iceberg tables, registered in Unity Catalog, the Databricks governance catalogue.",
  },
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
];

const textLink = "inline-flex items-center gap-2 text-sm font-semibold text-q-brand-deep underline-offset-4 hover:underline";

export default function IntegrationsPage() {
  return (
    <main className="min-h-screen bg-white selection:bg-q-brand/30 selection:text-q-ink">
      {/* Does it replace what I run */}
      <section className="page-hero relative overflow-hidden border-b border-black/5 pb-[22vw]">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-0 h-[19vw]" aria-hidden="true">
          <Image src="/assets/brand/hero-integrations.webp" alt="" fill priority className="object-cover object-bottom" sizes="100vw" />
        </div>

        <div className="container-x relative z-10 text-center">
          <p className="eyebrow mb-6">Integrations</p>
          <h1 className="h-display mx-auto max-w-5xl">Nothing to rip out.</h1>
          <p className="mx-auto mt-8 max-w-3xl text-xl leading-relaxed text-q-gray-700 md:text-2xl">
            <QBricksText /> works with Databricks, Microsoft Fabric, Snowflake or your own database. It runs alongside your platform, inside your own environment, and your platform keeps doing what it does today.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href={CTA.href} className="btn-primary group">
              {CTA.label} <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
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
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <div>
              <p className="eyebrow mb-3">Who does what</p>
              <h2 className="h-section">
                What <QBricksText /> takes on, and what stays where it is.
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-q-gray-700">
                You choose which pipeline work moves. It then runs on EOS, the engine inside <QBricksText />, on one machine in place of a cluster. Nothing else moves. The engine runs as a container inside your environment, and data never leaves your tenancy.
              </p>
              <p className="mt-4 leading-relaxed text-q-gray-600">
                We estimate up to 85% less compute for each job you move to EOS. That is our estimate, and yours to test.
              </p>
              <p className="mt-6">
                <Link href="/eos#benchmarks" className={textLink}>
                  Read the benchmarks <ArrowRight className="h-4 w-4" />
                </Link>
              </p>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:pt-10">
              <div>
                <h3 className="border-b border-black/10 pb-3 font-black text-q-ink">
                  <QBricksText /> takes on
                </h3>
                <ul className="divide-y divide-black/[0.08]">
                  {takesOn.map((item) => (
                    <li key={item} className="py-3 leading-snug text-q-gray-700">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="border-b border-black/10 pb-3 font-black text-q-ink">Your platform keeps</h3>
                <ul className="divide-y divide-black/[0.08]">
                  {stays.map((item) => (
                    <li key={item} className="py-3 leading-snug text-q-gray-700">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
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
              <QBricksText /> delivers data products: clean, approved data sets that carry their rules, quality score and history. They arrive in open, portable formats, such as Delta and Iceberg. The cards below cover the three platforms named at the top of this page and your own database, plus Cloudera and two tools that read the data, Alteryx and Quantexa. Each platform and tool has its own page with the detail.
            </p>
          </div>

          <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {platforms.map((platform) => (
              <li key={platform.name} className="premium-card flex flex-col p-7 md:p-8">
                <div className="flex h-12 items-center">
                  <Image src={platform.logo} alt={platform.name} width={220} height={56} className={`w-auto object-contain object-left ${platform.logoClass}`} />
                </div>
                <p className="mt-5 leading-relaxed text-q-gray-700">{platform.text}</p>
                <p className="mt-auto pt-6">
                  <Link href={platform.href} className={textLink}>
                    Read how it fits {platform.name} <ArrowRight className="h-4 w-4" />
                  </Link>
                </p>
              </li>
            ))}
            <li className="premium-card flex flex-col gap-5 p-7 md:col-span-2 md:flex-row md:items-center md:gap-10 md:p-8 lg:col-span-3">
              <div className="flex h-12 shrink-0 items-center">
                <Image src="/assets/partners/Oracle.png" alt="Oracle" width={220} height={56} className="h-7 w-auto max-w-[10rem] object-contain object-left" />
              </div>
              <p className="leading-relaxed text-q-gray-700">
                <span className="font-black text-q-ink">Your own database.</span> <QBricksText /> also delivers data products to a database you run yourself, such as an on-premise Oracle database.
              </p>
            </li>
          </ul>
        </div>
      </section>

      <ClosingCta secondary />
    </main>
  );
}
