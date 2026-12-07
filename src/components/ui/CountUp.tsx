"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

/**
 * Counts up to `to` once, when the figure scrolls into view. The server-rendered
 * text is the final value, so it is correct without JavaScript, and reduced-motion
 * visitors never see it move.
 */
export function CountUp({ to, duration = 0.9 }: { to: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView || reduced) return;
    const controls = animate(0, to, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (value) => {
        el.textContent = String(Math.round(value));
      },
    });
    return () => {
      controls.stop();
      el.textContent = String(to);
    };
  }, [inView, reduced, to, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {to}
    </span>
  );
}
