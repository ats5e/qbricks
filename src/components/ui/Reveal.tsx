"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Gentle fade and rise, once, as a block scrolls into view. `delay` (seconds) staggers cards in a row.
 *
 * The server sends the block fully visible, so it reads without JavaScript. After the page mounts,
 * and only when motion is allowed, blocks that are still below the screen are held back and then
 * eased in as they arrive. Anything already on screen is left alone, so nothing flashes.
 * The held and entering states live in globals.css ([data-reveal]).
 */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    const clear = () => {
      el.removeAttribute("data-reveal");
      el.style.removeProperty("transition-delay");
    };
    const onEnd = (event: TransitionEvent) => {
      if (event.target === el && event.propertyName === "opacity") clear();
    };

    el.setAttribute("data-reveal", "hold");
    el.addEventListener("transitionend", onEnd);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        if (delay) el.style.transitionDelay = `${delay}s`;
        el.setAttribute("data-reveal", "in");
      },
      { rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      el.removeEventListener("transitionend", onEnd);
      clear();
    };
  }, [delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
