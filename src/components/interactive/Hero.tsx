"use client";

import { motion } from "framer-motion";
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

export function Hero() {
  const still = useStill();

  return (
    <section id="hero" className="relative isolate flex min-h-[84vh] items-center overflow-hidden bg-white pb-8 pt-32 lg:min-h-[86vh] lg:pt-36">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-white/85" />
      </div>

      {/* The brick-built Q owns the right half (desktop). */}
      <motion.div
        className="pointer-events-none absolute inset-y-0 left-[46%] right-0 hidden lg:block lg:pointer-events-auto"
        initial={{ opacity: 0, x: 36 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="absolute inset-x-0 bottom-[4%] top-[10%]">
          <QBrickHero still={still} />
        </div>
      </motion.div>


      <div className="container-x relative z-10">
        <div className="max-w-2xl lg:max-w-[46%] xl:max-w-xl">
          {/* CSS entrance, so the headline paints before hydration (faster LCP on phones). */}
          <div className="hero-in">
            <h1 className="h-display">
              Significantly reduce your <span className="text-q-brand-ember">compute costs.</span>
            </h1>

            <p className="mt-7 max-w-xl text-xl leading-relaxed text-q-gray-700">
              Compute is the processing power you pay for every time data is moved, checked or queried. <QBricksText /> gets your data ready for AI on one machine in place of a cluster of many, so that cost is capped, fixed and far lower.
            </p>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-q-gray-600">
              For banks and financial institutions. It runs alongside the data platform you already have. Nothing to rip out.
            </p>

            <div className="mt-9 flex flex-col gap-3 whitespace-nowrap sm:flex-row sm:flex-wrap">
              <Link href={CTA.href} className="btn-primary group">
                {CTA.label}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href={SECONDARY_CTA.href} className="btn-secondary">
                {SECONDARY_CTA.label}
              </Link>
            </div>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-q-gray-600">
              We estimate up to 85% less compute on each job you move. Test it on your own data: give us one real data job and we will show you the compute bill before and after.
            </p>
          </div>

          {/* The brick-built Q under the copy on mobile / tablet */}
          <div className="relative mt-10 h-[46svh] min-h-72 max-h-[26rem] w-full lg:hidden">
            <QBrickHero still={still} />
          </div>
        </div>
      </div>
    </section>
  );
}
