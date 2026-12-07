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
  title: "About",
  description:
    "QBricks gets bank data ready for AI at a lower, capped and fixed compute cost. It is developed and owned by Infinium Consulting B.V., based in Amsterdam.",
  path: "/about",
});

const textLink = "inline-flex items-center gap-2 text-sm font-semibold text-q-brand-deep underline-offset-4 hover:underline";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="relative overflow-hidden border-b border-black/5 page-hero pb-[22vw]">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-0 h-[19vw]" aria-hidden="true">
          <Image src="/assets/brand/hero-about.webp" alt="" fill priority className="object-cover object-bottom" sizes="100vw" />
        </div>

        <div className="container-x relative z-10 text-center">
          <div className="mb-8 flex items-center justify-center gap-5" aria-label="QBricks and Infinium">
            <Logo height={30} />
            <span className="h-7 w-px bg-black/15" aria-hidden="true" />
            <InfiniumLockup className="text-[26px]" />
          </div>
          <h1 className="h-display mx-auto max-w-5xl font-black tracking-tight text-q-ink">
            Who is behind <QBricksText />.
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-xl leading-relaxed text-q-gray-700">
            <QBricksText /> gets the data in your core systems, such as core banking and payments, ready for AI. It keeps the cost of compute, the processing power you pay for, capped, fixed and far lower. It is developed and owned by Infinium, based in Amsterdam.
          </p>
          <div className="mt-9 flex justify-center">
            <Link href={CTA.href} className="btn-primary group">
              {CTA.label} <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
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
              <h2 className="h-section">The right data, fast, to accelerate AI adoption.</h2>
            </div>
            <div className="lg:pt-8">
              <p className="text-lg leading-relaxed text-q-gray-700">
                In most organisations the right data takes months to reach the people building models. Data scientists wait for pipelines to be built by hand, find what is missing, and wait again. We built <QBricksText /> to change that. It does the work on one machine in place of a cluster, so the compute cost is capped, fixed and far lower. Our aim is checked, approved data, ready in hours, not months of waiting on pipelines. Today we focus on banks and financial institutions.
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
              <InfiniumLockup className="mb-6 text-[26px]" />
              <p className="eyebrow mb-3">The company</p>
              <h2 className="h-section">A product of Infinium.</h2>
            </div>
            <div className="lg:pt-8">
              <p className="text-lg leading-relaxed text-q-gray-700">
                Infinium Consulting B.V., based in Amsterdam, develops and owns <QBricksText />. It delivers the data, AI and transformation programmes that <QBricksText /> was built to accelerate.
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
