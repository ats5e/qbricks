import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import Link from "next/link";

import { PosterVideo } from "@/components/resources/PosterVideo";
import { ClosingCta } from "@/components/sections/ClosingCta";

const textLink = "inline-flex items-center gap-2 text-sm font-semibold text-q-brand-deep underline-offset-4 hover:underline";

type VideoResourcePageProps = {
  description: ReactNode;
  playerSrc: string;
  posterAlt: string;
  posterSrc: string;
  title: ReactNode;
  videoTitle: string;
};

export function VideoResourcePage({
  description,
  playerSrc,
  posterAlt,
  posterSrc,
  title,
  videoTitle,
}: VideoResourcePageProps) {
  return (
    <main className="min-h-screen bg-white">
      <section className="page-hero pb-12 md:pb-16">
        <div className="container-x">
          <Link
            href="/resources"
            className="mb-12 inline-flex items-center gap-2 text-sm font-semibold text-q-gray-600 transition-colors hover:text-q-ink"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to resources
          </Link>

          <div className="mx-auto max-w-5xl text-center">
            <p className="eyebrow mb-5">Video</p>
            <h1 className="h-display">{title}</h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-q-gray-700 [text-wrap:pretty] sm:mt-8 sm:text-xl md:text-2xl">{description}</p>
          </div>
        </div>
      </section>

      <section className="section-y-sm bg-white pt-0">
        <div className="container-x">
          <div className="mx-auto max-w-6xl">
            <div className="aspect-video overflow-hidden rounded-3xl border border-black/10 bg-white">
              <PosterVideo
                playerSrc={playerSrc}
                posterAlt={posterAlt}
                posterSrc={posterSrc}
                videoTitle={videoTitle}
              />
            </div>
          </div>
          <p className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-8">
            <Link href="/product" className={textLink}>
              See how it works <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/eos#benchmarks" className={textLink}>
              See the test results <ArrowRight className="h-4 w-4" />
            </Link>
          </p>
        </div>
      </section>

      {/* "See how it works" is the text link above, so the closing block carries the one button. */}
      <ClosingCta />
    </main>
  );
}
