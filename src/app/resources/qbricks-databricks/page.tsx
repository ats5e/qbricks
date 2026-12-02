import { CapabilityOverview, capabilityIntro, type CapabilityContent } from "@/components/resources/CapabilityOverview";
import { pageMeta } from "@/lib/seo";

// Platform facts as on the live page before the December 2026 overhaul; the shared template
// (opening sentence, four steps, where the work runs) lives in CapabilityOverview.
const content: CapabilityContent = {
  partner: "Databricks",
  partnerLogo: "/assets/partners/Databricks-dark.png",
  delivers:
    "delivers them straight into Databricks",
  builtFor:
    "Databricks is built to host, analyse and serve coherent data at scale.",
  deliver:
    "Each data product is published as open Delta and Iceberg tables and registered in Unity Catalog, the Databricks governance catalogue, through its open APIs. It can also be delivered to your own database.",
  keptFor:
    "Your Databricks compute stays free for what it is for: analytics, machine learning and AI.",
  fits: {
    qbricksHandles: [
      "Connecting to your systems of record",
      "Checking every record against its data contract",
      "Building the pipelines and the data products",
      "Running that work on low-cost compute",
    ],
    partnerHandles: [
      "Lakehouse hosting and cataloguing at scale",
      "Interactive BI and SQL warehousing (DBSQL)",
      "Large-scale engineering and streaming",
      "Machine learning and generative AI (Mosaic AI)",
    ],
    complementary:
      "Where Databricks hosts, analyses and serves, QBricks prepares and governs what it works from.",
  },
  cards: [
    {
      title: "Governance, end to end",
      text: "QBricks checks quality and meaning as data is created: contracts are enforced as the pipelines run, and data products are registered in Unity Catalog. Databricks governs access as data is consumed. The data is trusted by the time it lands, and controlled once it is there.",
    },
    {
      title: "Open by default",
      text: "Delta and Iceberg are open table formats, so your data stays portable: readable by Databricks today and by anything else tomorrow.",
    },
  ],
};

export const metadata = pageMeta({
  title: "QBricks works with Databricks",
  description: capabilityIntro(content),
  path: "/resources/qbricks-databricks",
  absolute: true,
});

export default function Page() {
  return <CapabilityOverview content={content} />;
}
