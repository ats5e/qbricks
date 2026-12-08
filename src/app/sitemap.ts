export const dynamic = "force-static";

import type { MetadataRoute } from "next";
import { whitepapers } from "./resources/whitepapers/data";
import { insights } from "./resources/insights/data";

const base = "https://qbricks.ai";

// The static export (qbricks.ai on SiteGround) serves every page with a trailing slash and its
// canonical tags say so; the Vercel build serves them without. The sitemap follows whichever is built.
const slash = process.env.STATIC_EXPORT === "1" ? "/" : "";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/product",
    "/product/machine-learning",
    "/product/agents",
    "/product/clear",
    "/product/compute-savings",
    "/product/streaming-data",
    "/product/bring-your-own-cloud",
    "/product/agentic-crew",
    "/product/custom-agents",
    "/product/built-in-ml-models",
    "/product/bring-your-own-model",
    "/eos",
    "/sustainability",
    "/solutions",
    "/solutions/data-products",
    "/integrations",
    "/resources",
    "/resources/cost-calculator",
    "/resources/10-reasons-why",
    "/resources/qbricks-fabric",
    "/resources/qbricks-snowflake",
    "/resources/qbricks-quantexa",
    "/resources/qbricks-cloudera",
    "/resources/qbricks-alteryx",
    "/about",
    "/contact",
    "/privacy",
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${base}${route}${slash}`,
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1 : 0.7,
    })),
    ...whitepapers.map(({ slug }) => ({
      url: `${base}/resources/whitepapers/${slug}${slash}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...insights.map(({ slug }) => ({
      url: `${base}/resources/insights/${slug}${slash}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
