"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { QBricksText } from "@/components/ui/QBricksText";
import { CTA, SECONDARY_CTA } from "@/lib/story";

const QBrickHero = dynamic(() => import("@/components/interactive/QBrickHero"), { ssr: false });

const REDUCED = "(prefers-reduced-motion: reduce)";

/** True for reduced-motion users and automated agents: the field then renders one still frame. */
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

/**
 * The first screen: headline, one paragraph, two buttons, one supporting line.
 * The brick-built Q is mounted once. Below lg it sits compactly under the copy,
 * so the copy keeps its full width; from lg it takes the right side.
 */
export function Hero() {
  const still = useStill();

  return (
    <section id="hero" className="relative isolate overflow-hidden bg-white pb-10 pt-28 sm:pt-32 lg:flex lg:min-h-[86svh] lg:items-center lg:pb-8 lg:pt-36">
      <div className="container-x relative z-10">
        {/* CSS entrance, so the headline paints before hydration (faster LCP on phones). */}
        <div className="hero-in max-w-2xl lg:max-w-[32rem] xl:max-w-[36rem]">
          <h1 className="h-display text-balance">
            Significantly reduce your <span className="text-q-brand-ember">compute costs.</span>
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-q-gray-700 sm:mt-7 sm:text-xl">
            Every time your bank moves, checks or queries data, it pays for processing power. That is compute. <QBricksText /> runs your data pipelines, the jobs that get data ready for AI, on one machine in place of a cluster of many. The compute bill for the work you move to it is far lower, capped and fixed.
          </p>

          <div className="mt-7 flex flex-col gap-3 whitespace-nowrap sm:mt-9 sm:flex-row sm:flex-wrap sm:gap-4">
            <Link href={CTA.href} className="btn-primary group">
              {CTA.label}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href={SECONDARY_CTA.href} className="btn-secondary">
              {SECONDARY_CTA.label}
            </Link>
          </div>

          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-q-gray-700">
            <span className="font-semibold text-q-ink">We estimate up to 85% less compute</span> on each job you move. It runs alongside the data platform you already have, so there is nothing to rip out.
          </p>
        </div>
      </div>

      {/* The brick-built Q: one instance at every width. */}
      <div className="container-x relative mt-6 h-[34svh] max-h-80 min-h-56 sm:mt-8 lg:absolute lg:inset-y-0 lg:left-[54%] lg:right-0 lg:mx-0 lg:mt-0 lg:h-auto lg:max-h-none lg:min-h-0 lg:w-auto lg:max-w-none lg:px-0 xl:left-[48%]">
        <div className="absolute inset-0 lg:bottom-[2%] lg:top-[14%]">
          <QBrickHero still={still} />
        </div>
      </div>
    </section>
  );
}
