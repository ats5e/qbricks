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
      // Site v2 (December 2026). Static exports cannot redirect, so the same rules
      // also live in deploy/siteground.htaccess for qbricks.ai.
      async redirects() {
        return [
          { source: "/product/machine-learning", destination: "/product", permanent: true },
          { source: "/solutions/data-products", destination: "/solutions", permanent: true },
          // Folders with no page of their own: send them to the matching part of /resources.
          { source: "/resources/whitepapers", destination: "/resources#white-papers", permanent: true },
          { source: "/resources/insights", destination: "/resources#insights", permanent: true },
        ];
      },
    };

export default nextConfig;
