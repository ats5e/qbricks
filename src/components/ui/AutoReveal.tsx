"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Gives every section heading and tile that is not already inside a <Reveal> the same fade and
 * rise as the live site, once, as it scrolls into view (the CSS is [data-reveal] in globals.css).
 * Like <Reveal>, it only holds back blocks still below the screen, after the page has mounted and
 * when motion is allowed, so the HTML stays fully visible without JavaScript.
 */
const TARGETS = "main h2, main .tile";

export function AutoReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const els = [...document.querySelectorAll<HTMLElement>(TARGETS)].filter(
      (el) => !el.closest("[data-reveal], [data-still]") && !el.parentElement?.closest(".tile") && el.getBoundingClientRect().top >= window.innerHeight,
    );
    // Tiles in one row follow each other a beat apart.
    const rowDelay = new Map<HTMLElement, number>();
    for (const el of els) {
      if (!el.classList.contains("tile") || !el.parentElement) continue;
      const siblings = [...el.parentElement.children].filter((c) => c.classList.contains("tile"));
      rowDelay.set(el, (siblings.indexOf(el) % 3) * 0.08);
    }

    const clear = (el: HTMLElement) => {
      el.removeAttribute("data-reveal");
      el.style.removeProperty("transition-delay");
    };
    const onEnd = (event: TransitionEvent) => {
      const el = event.target as HTMLElement;
      if (event.propertyName === "opacity" && el.getAttribute("data-reveal") === "in") clear(el);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          io.unobserve(el);
          const delay = rowDelay.get(el);
          if (delay) el.style.transitionDelay = `${delay}s`;
          el.setAttribute("data-reveal", "in");
        }
      },
      { rootMargin: "0px 0px -40px 0px" },
    );
    for (const el of els) {
      el.setAttribute("data-reveal", "hold");
      el.addEventListener("transitionend", onEnd);
      io.observe(el);
    }

    return () => {
      io.disconnect();
      for (const el of els) {
        el.removeEventListener("transitionend", onEnd);
        clear(el);
      }
    };
  }, [pathname]);

  return null;
}
