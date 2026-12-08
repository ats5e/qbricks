import type { Metadata } from "next";

const OG_IMAGE = { url: "/og-image.png", width: 1200, height: 630, alt: "QBricks: significantly reduce your compute costs" };

/**
 * What QBricks is, in one search-result length line (plain text, no word mark).
 * The default description for the site and for its structured data.
 */
export const SITE_DESCRIPTION =
  "QBricks runs the data pipelines that get your data ready for AI on EOS, our own engine, with significantly less compute than a cluster. The compute bill for that work is capped and fixed.";

// Trim to a search-friendly length on a word boundary, never mid-word.
export function clip(text: string, max = 155) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,;:.\u2013-]+$/, "")}…`;
}

// A description that fits a search result: whole sentences while they fit, and a clean cut on a
// word only when the first sentence alone is too long. Search engines cut at about 160 characters.
function snippet(text: string, max = 160) {
  if (text.length <= max) return text;
  let kept = "";
  for (const sentence of text.match(/.+?[.!?]+(?=\s|$)/g) ?? []) {
    const next = (kept + sentence).trim();
    if (next.length > max) break;
    kept = `${next} `;
  }
  return kept.trim() || clip(text, max);
}

// Per-page metadata: title, description, canonical URL and matching share
// previews (Open Graph / Twitter), so a shared link shows the page itself
// rather than the homepage. `title` goes through the "%s | QBricks" template
// unless `absolute` is set (pages whose title already leads with QBricks).
export function pageMeta({
  title,
  description,
  path,
  absolute = false,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  absolute?: boolean;
  type?: "website" | "article";
}): Metadata {
  title = title.replace(/\.$/, "");
  description = snippet(description);
  const full = absolute ? title : `${title} | QBricks`;
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { type, siteName: "QBricks", title: full, description, url: path, images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title: full, description, images: [OG_IMAGE.url] },
  };
}
