"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

/**
 * Home page figure (site v2): what an organisation pays at each stage of the data journey.
 * Six columns, bottom-aligned. From the bottom up: caption, a black numbered stage label (an arrow
 * pointing to the next stage), a grey "Source system" block, one block per charge so far (the charge
 * added at that stage in brand red on top, earlier charges in a pale red tint), then "N× paid".
 * Built in HTML/CSS; scrolls sideways on small screens; the visual is hidden from screen readers and
 * described in text instead.
 */

const STAGES: {
  name: string;
  charge?: string;
  paid?: string;
  caption: string;
}[] = [
  {
    name: "Systems of record",
    caption: "Data is created once, in the source system.",
  },
  {
    name: "Ingest",
    charge: "Ingest · Spark",
    paid: "1×",
    caption: "Paid to store it in the lakehouse.",
  },
  {
    name: "Lakehouse",
    charge: "Transform · Spark",
    paid: "2×",
    caption: "Paid again to clean, conform and aggregate it.",
  },
  {
    name: "Resolve and connect",
    charge: "Resolve · Spark",
    paid: "3×",
    caption: "Paid again to resolve the same records.",
  },
  {
    name: "Score and serve",
    charge: "Serve · Memory 24/7",
    paid: "4×",
    caption: "Paid again to score it, then to hold it in memory.",
  },
  {
    name: "AI agents",
    charge: "Agents · Tokens",
    paid: "5×",
    caption: "Paid again every time an agent asks a question.",
  },
];

const block =
  "flex h-9 items-center justify-center rounded-lg px-2 text-center text-[0.8rem] font-semibold leading-tight";

export function ComputeMeter({ head }: { head?: ReactNode }) {
  // Two kinds of motion, both CSS-driven (.meter in globals.css):
  // - "scroll" (desktop): the heading and figure stay pinned while the page scrolls; each step of
  //   scroll adds the next stage, so the bill visibly stacks up (after Legora's pinned scene).
  // - "hold" → "run" (phones, small screens): the stages build in turn once, as it scrolls into view.
  // Without JS, with reduced motion or for crawlers, it shows finished, with every word in place.
  const pin = useRef<HTMLDivElement>(null);
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"static" | "hold" | "run" | "scroll">(
    "static",
  );
  const [step, setStep] = useState(STAGES.length - 1);

  useEffect(() => {
    const el = ref.current;
    const wrap = pin.current;
    if (!el || !wrap) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      navigator.webdriver
    )
      return;

    if (
      window.matchMedia("(min-width: 1024px) and (min-height: 820px)").matches
    ) {
      let frame = requestAnimationFrame(() => {
        frame = 0;
        setState("scroll");
        update();
      });
      const update = () => {
        frame = 0;
        const box = wrap.getBoundingClientRect();
        const travel = Math.max(1, box.height - window.innerHeight);
        const progress = Math.min(1, Math.max(0, -box.top / travel));
        setStep(
          Math.min(STAGES.length - 1, Math.floor(progress * STAGES.length)),
        );
        // The stage centres its content, so the space left under the diagram depends on the screen
        // height. Share it with the closing line so the gap to it is the same on every screen.
        const stage = wrap.firstElementChild;
        const scroller = el.parentElement;
        if (stage && scroller) {
          const slack = stage.getBoundingClientRect().bottom - scroller.getBoundingClientRect().bottom;
          wrap.parentElement?.style.setProperty("--meter-slack", `${Math.max(0, Math.round(slack))}px`);
        }
      };
      const onScroll = () => {
        if (!frame) frame = requestAnimationFrame(update);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      return () => {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
        cancelAnimationFrame(frame);
      };
    }

    const box = el.getBoundingClientRect();
    if (box.top < window.innerHeight * 0.85 && box.bottom > 0) return;
    setState("hold");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("run");
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const scrolling = state === "scroll";

  return (
    <figure>
      {/* The pinned stage holds the heading and the diagram; the closing line follows once it lets go. */}
      <div ref={pin} className={scrolling ? "relative h-[300vh]" : ""}>
        <div
          className={
            scrolling
              ? "sticky top-0 flex h-screen flex-col justify-center pb-6 pt-20"
              : ""
          }
        >
          {head}
          <div
            className={`-mx-4 overflow-x-auto px-4 pb-2 pt-2 sm:mx-0 sm:px-0 ${head ? (scrolling ? "mt-10" : "mt-10 lg:mt-14") : ""}`}
          >
            <div
              ref={ref}
              data-meter={state}
              data-step={step}
              className="meter grid min-w-[56rem] grid-cols-6 items-end gap-3"
            >
              {STAGES.map((stage, i) => {
                const charges = STAGES.slice(1, i + 1)
                  .map((s) => s.charge as string)
                  .reverse();
                return (
                  <div
                    key={stage.name}
                    className={`meter-col flex h-full flex-col justify-end ${scrolling ? (i <= step ? "is-built" : "is-waiting") : ""} ${scrolling && i === step ? "is-current" : ""}`}
                    style={{ ["--i" as string]: i }}
                  >
                    {stage.paid && (
                      <p className="meter-paid mb-2 text-right font-display text-2xl font-light tracking-tight text-q-gray-600">
                        <span className="font-medium text-q-brand-ember">
                          {stage.paid}
                        </span>{" "}
                        paid
                      </p>
                    )}
                    <div className="flex flex-col gap-1.5">
                      {charges.map((charge, j) => (
                        <div
                          key={charge}
                          className={`${block} ${j === 0 ? "meter-new bg-q-brand text-white" : "meter-old bg-q-brand/[0.08] text-q-brand-deep"}`}
                          style={{ ["--j" as string]: charges.length - j }}
                        >
                          {charge}
                        </div>
                      ))}
                      <div
                        className={`meter-src ${block} bg-q-gray-200 text-q-gray-600`}
                      >
                        Source system
                      </div>
                    </div>
                    <div
                      className="meter-stage mt-2 flex h-14 items-center gap-2 bg-q-ink pl-3 pr-6 text-[0.85rem] font-semibold leading-tight text-white"
                      style={{
                        clipPath:
                          i < STAGES.length - 1
                            ? "polygon(0 0, calc(100% - 14px) 0, 100% 50%, calc(100% - 14px) 100%, 0 100%)"
                            : undefined,
                      }}
                    >
                      <span className="text-q-brand-ember">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>{stage.name}</span>
                    </div>
                    <p className="meter-cap mt-3 min-h-[3rem] text-sm leading-snug text-q-gray-600">
                      {stage.caption}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <figcaption
        className={`max-w-4xl border-t border-black/10 pt-10 font-display text-[clamp(1.85rem,3.4vw,3rem)] font-light leading-[1.08] tracking-[-0.03em] text-q-ink lg:pt-12 ${
          scrolling ? "" : "mt-12 lg:mt-16"
        }`}
        style={scrolling ? { marginTop: "calc(4.5rem - var(--meter-slack, 0px))" } : undefined}
      >
        Organisations pay again and again{" "}
        <span className="text-q-brand-ember">
          when trying to create AI ready data.
        </span>
      </figcaption>
    </figure>
  );
}
