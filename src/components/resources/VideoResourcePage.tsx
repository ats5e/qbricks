import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import Link from "next/link";

import { PosterVideo } from "@/components/resources/PosterVideo";
import { ClosingCta } from "@/components/sections/ClosingCta";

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
            className="mb-12 inline-flex items-center gap-2 text-sm font-bold text-q-gray-600 transition-colors hover:text-q-ink"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to resources
          </Link>

          <div className="mx-auto max-w-5xl text-center">
            <p className="eyebrow mb-5">Video</p>
            <h1 className="h-display">{title}</h1>
            <p className="mx-auto mt-7 max-w-3xl text-xl leading-relaxed text-q-gray-700 md:text-2xl">{description}</p>
          </div>
        </div>
      </section>

      <section className="section-y-sm bg-white pt-0">
        <div className="container-x">
          <div className="premium-card mx-auto max-w-6xl p-2 shadow-[0_35px_100px_rgba(0,0,0,0.195)] md:p-3">
            <div className="aspect-video overflow-hidden rounded-3xl bg-white">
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

      <ClosingCta secondary />
    </main>
  );
}
