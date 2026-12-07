import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { InfiniumLockup } from "@/components/ui/InfiniumLockup";
import { Logo } from "@/components/ui/Logo";
import { QBricksText } from "@/components/ui/QBricksText";
import { pageMeta } from "@/lib/seo";
import { CTA } from "@/lib/story";

export const metadata = pageMeta({
  title: "About QBricks and Infinium",
  description:
    "QBricks is developed and owned by Infinium Consulting B.V., based in Amsterdam. We built it to cut what banks pay in compute to get data ready for AI.",
  path: "/about",
  absolute: true,
});

const textLink = "inline-flex items-center gap-2 text-sm font-semibold text-q-brand-deep underline-offset-4 hover:underline";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="relative overflow-hidden border-b border-black/5 page-hero pb-[max(22vw,172px)]">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-0 h-[max(19vw,150px)]" aria-hidden="true">
          <Image src="/assets/brand/hero-about.webp" alt="" fill priority className="object-cover object-bottom" sizes="100vw" />
        </div>

        <div className="container-x relative z-10 text-center">
          <div className="mb-8 flex items-center justify-center gap-5 sm:mb-10" aria-label="QBricks and Infinium">
            <Logo height={30} />
            <span className="h-7 w-px bg-black/15" aria-hidden="true" />
            <InfiniumLockup className="text-[26px]" />
          </div>
          <h1 className="h-display mx-auto max-w-5xl">
            Who is behind <QBricksText />.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-q-gray-700 [text-wrap:pretty] sm:mt-8 sm:text-xl">
            <QBricksText /> is developed and owned by Infinium Consulting B.V., based in Amsterdam. We built it to cut what banks pay in compute to get their data ready for AI.
          </p>
          <div className="mt-9 flex justify-center">
            <Link href={CTA.href} className="btn-primary group w-full sm:w-auto">
              {CTA.label} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why we built it */}
      <section className="section-y-sm bg-white">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <div>
              <p className="eyebrow mb-3">Why we built it</p>
              <h2 className="h-section">Getting data ready for AI should not need a cluster.</h2>
            </div>
            <div className="lg:pt-8">
              <p className="text-lg leading-relaxed text-q-gray-700">
                In most organisations the compute bill for preparing data rises each time work is added, and the right data still takes months to reach the people building models. We built <QBricksText /> to change both. It runs your data pipelines, the jobs that get data ready for AI, on one machine in place of a cluster of many, so the compute bill for the work you move is capped, fixed and far lower. Our aim is checked, approved data in hours, not months. Today we focus on banks and financial institutions.
              </p>
              <p className="mt-6">
                <Link href="/product" className={textLink}>
                  See how it works <ArrowRight className="h-4 w-4" />
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who is behind it */}
      <section className="section-y-sm border-t border-black/5 bg-white">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <div>
              <p className="eyebrow mb-3">The company</p>
              <h2 className="h-section">A product of Infinium.</h2>
            </div>
            <div className="lg:pt-8">
              <InfiniumLockup className="mb-6 text-[30px] lg:text-[36px]" />
              <p className="max-w-xl text-lg leading-relaxed text-q-gray-700">
                Infinium delivers data, AI and transformation programmes, and built <QBricksText /> for that work. It has offices in Amsterdam and Dubai.
              </p>
              <p className="mt-6">
                <a href="https://infinium-technology.com/" target="_blank" rel="noopener noreferrer" className={textLink}>
                  Visit Infinium <ArrowRight className="h-4 w-4" />
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <ClosingCta secondary />
    </main>
  );
}
