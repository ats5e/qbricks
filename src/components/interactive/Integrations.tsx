import Image from "next/image";
import { QBricksText, brand } from "@/components/ui/QBricksText";
import { Reveal } from "@/components/ui/Reveal";
import { stop } from "@/components/ui/rich";

const logos = [
  { name: "Databricks", src: "/assets/partners/Databricks-dark.png", imgClass: "h-8 max-w-[11rem]", desc: <><QBricksText /> interfaces with Databricks via SQL push-down, delivering governed, contract-enforced data products straight into Unity Catalog.</> },
  { name: "Microsoft Fabric", src: "/assets/partners/Fabric-dark.png", imgClass: "h-11 max-w-[13.5rem]", desc: "Interfaces with Microsoft Fabric via SQL push-down, landing contract-enforced Delta Parquet in OneLake for Power BI and Copilot." },
  { name: "Snowflake", src: "/assets/partners/Snowflake.png", imgClass: "h-9 max-w-[11rem]", desc: "Interfaces with Snowflake via SQL push-down, delivering governed metadata, quality and open Iceberg data products into the data cloud." },
  { name: "Cloudera", src: "/assets/partners/Cloudera_logo.webp", imgClass: "h-6 max-w-[11rem]", desc: "Interfaces with Cloudera via SQL push-down, delivering governed, open Iceberg data products registered through Apache Polaris." },
  { name: "Oracle", src: "/assets/partners/Oracle.png", imgClass: "h-8 max-w-[11rem]", desc: "Deliver governed data products to your own on-premise Oracle database, with no cloud requirement." },
  { name: "Alteryx", src: "/assets/partners/Alteryx.png", imgClass: "h-9 max-w-[10rem]", desc: "Land governed, contract-enforced data products in the stores your Alteryx workflows already read, analyst-ready from the first run." },
];

export function Integrations({ showDescriptions = false, hideHeading = false }: { showDescriptions?: boolean, hideHeading?: boolean }) {
  return (
    <section className="section-y-sm border-t border-black/5 bg-white">
      <div className="container-x">
        {!hideHeading && (
          <h2 className={`mb-10 lg:mb-14 ${showDescriptions ? "h-section" : "h-sub"}`}>
            {stop("Works with the platforms your organisation already runs on.")}
          </h2>
        )}

        {showDescriptions ? (
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {logos.map((logo, index) => (
              <li key={logo.name}>
                <Reveal delay={(index % 3) * 0.08} className="h-full">
                  <div className="tile flex h-full flex-col px-6 py-6 sm:px-7 sm:py-7">
                    <div className="flex h-24 items-center rounded-[1.25rem] bg-white px-6 shadow-[0_1px_2px_rgba(0,0,0,0.05),0_8px_24px_-12px_rgba(0,0,0,0.12)]">
                      <Image src={logo.src} alt={logo.name} width={220} height={56} className={`w-auto object-contain object-left ${logo.imgClass}`} />
                    </div>
                    <p className="mt-7 px-1 pb-2 leading-relaxed text-q-gray-700">{brand(logo.desc)}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        ) : (
          <ul className="grid grid-cols-3 items-center gap-x-8 gap-y-6 md:grid-cols-6">
            {logos.map((logo) => (
              <li key={logo.name} className="flex h-16 items-center justify-center">
                <Image src={logo.src} alt={logo.name} width={220} height={56} className={`w-auto scale-[0.72] object-contain ${logo.imgClass}`} />
              </li>
            ))}
          </ul>
        )}

        <div className="mt-10 max-w-4xl space-y-2 text-lg leading-relaxed text-q-gray-700 lg:mt-14">
          <p>
            <QBricksText /> interfaces with Databricks, Microsoft Fabric, Snowflake or your own database via SQL push-down, delivering governed, portable data products in open formats.
          </p>
          <p>The Open Data Contract Standard (ODCS) sits at the core.</p>
        </div>
      </div>
    </section>
  );
}
