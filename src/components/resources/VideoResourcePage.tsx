import { brand } from "@/components/ui/QBricksText";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import Link from "next/link";

import { PosterVideo } from "@/components/resources/PosterVideo";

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
            Back to Resources
          </Link>

          <div className="mx-auto max-w-5xl text-center">
            <p className="eyebrow mb-5">Video resource</p>
            <h1 className="h-display">{brand(title)}</h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-q-gray-700 [text-wrap:pretty] sm:mt-8 sm:text-xl md:text-2xl">
              {brand(description)}
            </p>
          </div>
        </div>
      </section>

      <section className="section-y-sm bg-white pt-0">
        <div className="container-x">
          <div className="mx-auto max-w-6xl">
            <div className="tile aspect-video">
              <PosterVideo
                playerSrc={playerSrc}
                posterAlt={posterAlt}
                posterSrc={posterSrc}
                videoTitle={videoTitle}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section-y-sm bg-white pt-0">
        <div className="container-x">
          <div className="tile px-6 py-12 text-center sm:px-10 lg:py-16">
            <p className="mx-auto max-w-3xl text-lg leading-relaxed text-q-gray-700 sm:text-xl">
              Ready to turn governed enterprise data into trusted, AI-ready products?
            </p>
            <Link href="/contact" className="btn-primary group mt-8">
              Request a demo <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
