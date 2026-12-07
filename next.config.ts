import type { NextConfig } from "next";

// STATIC_EXPORT=1 npm run build writes a plain HTML copy of the site to .next-export/,
// with deploy/siteground.htaccess copied in as .htaccess (scripts/copy-htaccess.mjs)
// for upload to the SiteGround host behind qbricks.ai. Vercel builds are unaffected.
const staticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = staticExport
  ? {
      output: "export",
      distDir: ".next-export",
      trailingSlash: true,
      images: { unoptimized: true },
    }
  : {
      // Pages removed in the December 2026 overhaul. Static exports cannot redirect,
      // so the same rules also live in deploy/siteground.htaccess for qbricks.ai.
      async redirects() {
        return [
          { source: "/why-qbricks", destination: "/product", permanent: true },
          // 7 Dec 2026: Databricks page removed at David's request.
          { source: "/resources/qbricks-databricks", destination: "/integrations", permanent: true },
          // Folders with no page of their own: send them to the matching part of /resources.
          { source: "/resources/whitepapers", destination: "/resources#white-papers", permanent: true },
          { source: "/resources/insights", destination: "/resources#insights", permanent: true },
        ];
      },
    };

export default nextConfig;
