"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Cpu, Library, Table2, Workflow, Zap, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { QBricksText, brand } from "@/components/ui/QBricksText";
import { Reveal } from "@/components/ui/Reveal";
import { rich, stop } from "@/components/ui/rich";

/*
 * Shared primitives for the animated architecture flow diagrams, in the site v2 look:
 * white ground, soft grey cards, red accents, Outfit headings.
 * Cards declare a data-flow-id; the canvas measures them after render
 * and draws dashed SVG connectors with travelling data packets between
 * them, so layouts can change without hand-tuning coordinates.
 */

export type FlowConnector = {
  from: string;
  to: string;
  packets?: number;
  duration?: number;
  // "source" enters the target's near side at the source's own height —
  // a straight, horizontal line into the side of the box.
  toY?: "center" | "source";
};

export function FlowCanvas({
  width,
  connectors,
  children,
  label,
}: {
  width: number;
  connectors: FlowConnector[];
  children: ReactNode;
  label?: { text: string; afterId: string };
}) {
  const outerRef = useRef<HTMLDivElement>(null);
  const ref = useRef<HTMLDivElement>(null);
  const [paths, setPaths] = useState<string[]>([]);
  const [labelPos, setLabelPos] = useState<{ x: number; y: number } | null>(null);
  const reducedMotion = useReducedMotion() ?? false;
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    const root = ref.current;
    const outer = outerRef.current;
    if (!root || !outer) return;

    const measure = () => {
      // Scale the diagram down to fit the container width so it never
      // needs horizontal scrolling. `zoom` shrinks both the rendering
      // and the layout box, keeping the connector geometry consistent.
      const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
      const avail = outer.clientWidth;
      const nextZoom = isDesktop && avail > 0 ? Math.min(1, avail / width) : 1;
      setZoom(nextZoom);

      const rb = root.getBoundingClientRect();
      if (rb.width === 0) return;
      const next = connectors.map((conn) => {
        const from = root.querySelector(`[data-flow-id="${conn.from}"]`)?.getBoundingClientRect();
        const to = root.querySelector(`[data-flow-id="${conn.to}"]`)?.getBoundingClientRect();
        if (!from || !to) return "";
        const x1 = from.right - rb.left;
        const y1 = from.top + from.height / 2 - rb.top;
        const x2 = to.left - rb.left;
        const y2 = conn.toY === "source" ? y1 : to.top + to.height / 2 - rb.top;
        const bend = Math.max(28, (x2 - x1) / 2);
        return `M${x1} ${y1} C${x1 + bend} ${y1}, ${x2 - bend} ${y2}, ${x2} ${y2}`;
      });
      setPaths(next);

      if (label) {
        const el = root.querySelector(`[data-flow-id="${label.afterId}"]`)?.getBoundingClientRect();
        if (el) setLabelPos({ x: el.right - rb.left, y: el.top + el.height / 2 - rb.top });
      }
    };

    measure();
    // Re-measure once fonts/entrance settle, then track size changes.
    const settle = setTimeout(measure, 800);
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    observer.observe(outer);
    return () => {
      clearTimeout(settle);
      observer.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={outerRef} className="w-full">
      <div
        ref={ref}
        className="relative w-full lg:w-[var(--fc-w)]"
        style={{ ["--fc-w" as string]: `${width}px`, zoom: zoom < 1 ? zoom : undefined }}
      >
        <svg className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full lg:block" aria-hidden="true">
          {paths.map((d, i) =>
            d ? (
              <g key={`conn-${i}`}>
                <path d={d} fill="none" stroke="rgba(214,17,31,0.32)" strokeWidth="1.5" strokeDasharray="5 5" />
                {!reducedMotion &&
                  Array.from({ length: connectors[i].packets ?? 1 }).map((_, p) => (
                    <FlowPacket
                      key={`pkt-${i}-${p}`}
                      path={d}
                      duration={connectors[i].duration ?? 3.2}
                      delay={(p * (connectors[i].duration ?? 3.2)) / (connectors[i].packets ?? 1) + i * 0.35}
                    />
                  ))}
              </g>
            ) : null
          )}
        </svg>
        {label && labelPos && (
          <span
            className="pointer-events-none absolute z-20 hidden -translate-y-1/2 rounded-full bg-white px-1.5 py-0.5 text-[11px] font-semibold text-q-brand-deep lg:block"
            style={{ left: labelPos.x + 10, top: labelPos.y - 14 }}
          >
            {brand(label.text)}
          </span>
        )}
        <div className="relative z-10">{children}</div>
      </div>
    </div>
  );
}

function FlowPacket({ path, duration, delay }: { path: string; duration: number; delay: number }) {
  return (
    <motion.circle
      r="3.5"
      fill="#e8200f"
      style={{ offsetPath: `path('${path}')`, offsetDistance: "var(--offset-distance)" } as React.CSSProperties}
      initial={{ "--offset-distance": "0%", opacity: 0 } as never}
      animate={{ "--offset-distance": "100%", opacity: [0, 1, 1, 0] } as never}
      transition={{ duration, ease: "linear", repeat: Infinity, delay, times: [0, 0.1, 0.9, 1] }}
    />
  );
}

/** Opacity only: a moving card would throw off the measured connectors. */
export const fadeIn = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true, margin: "-60px" },
} as const;

export function Chip({ children, tone = "default" }: { children: ReactNode; tone?: "default" | "red" }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium leading-none ${
        tone === "red" ? "bg-[#fdeceb] text-q-brand-deep" : "bg-white text-q-gray-700"
      }`}
    >
      {children}
    </span>
  );
}

/** Light card for the diagram columns: a soft grey panel, red when it is the active one. */
export function FlowCard({
  flowId,
  icon: Icon,
  title,
  kicker,
  chips = [],
  footer,
  active = false,
  delay = 0,
  children,
  className = "",
}: {
  flowId?: string;
  icon?: LucideIcon;
  title: ReactNode;
  kicker?: string;
  chips?: string[];
  footer?: string;
  active?: boolean;
  delay?: number;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      data-flow-id={flowId}
      {...fadeIn}
      transition={{ duration: 0.6, delay }}
      className={`rounded-2xl p-4 transition-colors duration-300 ${active ? "bg-white ring-2 ring-q-brand" : "bg-q-panel"} ${className}`}
    >
        <div className="flex items-center gap-3">
          {Icon && (
            <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${active ? "bg-q-brand text-white" : "bg-white text-q-brand-deep"}`}>
              <Icon className="h-4 w-4" />
            </span>
          )}
          <div className="min-w-0 flex-1">
            <p className="font-display text-[15px] font-medium leading-tight tracking-tight text-q-ink">{brand(title)}</p>
            {kicker && <p className="mt-0.5 text-xs text-q-gray-500">{brand(kicker)}</p>}
          </div>
        </div>
        {chips.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {chips.map((chip) => (
              <Chip key={chip}>{brand(chip)}</Chip>
            ))}
          </div>
        )}
        {children}
        {footer && <p className="mt-3 text-xs leading-relaxed text-q-gray-500">{brand(footer)}</p>}
    </motion.div>
  );
}

const hubFeatures = [
  { icon: Workflow, label: "Automatic pipeline building" },
  { icon: Cpu, label: "Local compute" },
  { icon: Zap, label: "Lightning speed" },
  { icon: Table2, label: "Materialised views" },
  { icon: Library, label: "Catalogue of catalogues" },
];

/**
 * The QBricks hub. `links` points a feature at its page (by label), for the page where that
 * feature is mentioned first.
 */
export function QBricksHubCard({ flowId, className = "", links = {} }: { flowId: string; className?: string; links?: Record<string, string> }) {
  return (
    <motion.div data-flow-id={flowId} {...fadeIn} transition={{ duration: 0.7 }} className={`relative rounded-3xl border-2 border-q-brand bg-white p-5 ${className}`}>
        <p className="font-display text-xl leading-none">
          <QBricksText />
        </p>
        <p className="mt-2 text-xs font-semibold text-q-brand-deep">Data management platform</p>
        <p className="mt-3 font-display text-lg font-medium leading-snug tracking-tight text-q-ink">
          Governed, AI-ready data, in hours, not years.
        </p>
        <div className="my-4 h-px bg-black/10" />
        <ul className="space-y-2.5">
          {hubFeatures.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2.5 text-[13px] font-semibold text-q-gray-800">
              <Icon className="h-3.5 w-3.5 shrink-0 text-q-brand-ember" />{" "}
              {links[label] ? (
                <Link href={links[label]} className="underline decoration-q-brand/30 underline-offset-4 transition-colors hover:decoration-q-brand">
                  {brand(label)}
                </Link>
              ) : (
                brand(label)
              )}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-q-gray-500">governed · contract-enforced · audit-ready</p>
    </motion.div>
  );
}

export function ColumnLabel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`mb-3 text-sm font-semibold text-q-gray-500 ${className}`}>{children}</p>;
}

/**
 * Eyebrow, a full-width section heading (the final stop in red) and an intro.
 * The intro understands rich() marks, so a page can link a first mention.
 */
export function DiagramHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return (
    <Reveal>
      <p className="eyebrow mb-3">{brand(eyebrow)}</p>
      <h2 className="h-section">{stop(title)}</h2>
      <p className="mt-6 max-w-3xl text-lg leading-relaxed text-q-gray-700 lg:mt-8">{rich(intro)}</p>
    </Reveal>
  );
}

/** The section every flow diagram sits in. */
export function DiagramSection({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <section id={id} className="section-y-sm scroll-mt-24 overflow-hidden border-t border-black/5 bg-white">
      <div className="container-x">{children}</div>
    </section>
  );
}

// Re-export for diagram files
export { QBricksText };
