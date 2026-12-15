import { Fragment, type ReactNode } from "react";
import Link from "next/link";
import { brand } from "@/components/ui/QBricksText";

export const inlineLink =
  "font-medium text-q-brand-deep underline decoration-q-brand/30 underline-offset-4 transition-colors hover:decoration-q-brand";

/**
 * Copy exactly as written, with three marks:
 * [label](/path) for a link (an http address opens in a new tab), **text** for bold,
 * and the QBricks word mark wherever "QBricks" appears.
 */
export function rich(text: string, linkClass = inlineLink): ReactNode {
  return text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const [, label, href] = link;
      if (/^https?:/.test(href)) {
        return (
          <a key={i} href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
            {brand(label)}
          </a>
        );
      }
      return (
        <Link key={i} href={href} className={linkClass}>
          {brand(label)}
        </Link>
      );
    }
    const bold = part.match(/^\*\*([^*]+)\*\*$/);
    if (bold) return <strong key={i} className="font-semibold text-q-ink">{brand(bold[1])}</strong>;
    return <Fragment key={i}>{brand(part)}</Fragment>;
  });
}

/**
 * A section heading with the red full stop. A heading that ends in "." gets that stop in red;
 * one that ends in "?" or "!" is left alone; any other heading gets a red stop added.
 * A line break written into the heading ("\n") is kept.
 */
export function stop(text: string): ReactNode {
  // Section headings end in a red full stop: an existing one is recoloured, a missing one is
  // added. Headings that end in "?" or "!" keep their own punctuation.
  const ends = /[?!]$/.test(text);
  const body = text.endsWith(".") ? text.slice(0, -1) : text;
  const lines = body.split("\n");
  return (
    <>
      {lines.map((line, i) => (
        <Fragment key={i}>
          {i > 0 && (
            <>
              {" "}
              <br />
            </>
          )}
          {rich(line)}
        </Fragment>
      ))}
      {!ends && <span className="text-q-brand-ember">.</span>}
    </>
  );
}
