"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";

const QBrickHero = dynamic(() => import("@/components/interactive/QBrickHero"), { ssr: false });

const REDUCED = "(prefers-reduced-motion: reduce)";

/** True for reduced-motion users and automated agents: the Q then renders one still frame. */
function useStill() {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(REDUCED);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia(REDUCED).matches || navigator.webdriver === true,
    () => false,
  );
}

/** The brick-built Q from the live home page hero (three.js, client only). Fills its parent. */
export function HeroQ() {
  const still = useStill();
  return <QBrickHero still={still} />;
}
