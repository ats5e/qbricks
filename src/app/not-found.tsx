import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CTA } from "@/lib/story";

export const metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-white pb-[22vw] pt-44">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[19vw]" aria-hidden="true">
        <Image src="/assets/brand/hero-why.webp" alt="" fill className="object-cover object-bottom" sizes="100vw" />
      </div>

      <div className="container-x relative z-10 text-center">
        <p className="eyebrow mb-6">404</p>
        <h1 className="h-display mx-auto max-w-3xl">This page could not be found.</h1>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-q-gray-700">
          The link may be out of date, or the page may have moved.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href={CTA.href}
            className="btn-primary"
          >
            {CTA.label} <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/"
            className="btn-secondary"
          >
            Back to the homepage
          </Link>
        </div>
      </div>
    </main>
  );
}
