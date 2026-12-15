import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-white page-hero pb-[max(22vw,172px)]">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[max(19vw,150px)]" aria-hidden="true">
        <Image src="/assets/brand/hero-why.webp" alt="" fill className="object-cover object-bottom" sizes="100vw" />
      </div>

      <div className="container-x relative z-10 text-center">
        <p className="mb-4 font-display text-[clamp(3rem,6.4vw,5.5rem)] font-light leading-none tracking-[-0.04em] text-q-brand-ember">404</p>
        <h1 className="h-section mx-auto max-w-3xl">This page could not be found.</h1>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-q-gray-700">
          The link may be out of date, or the page may have moved.
        </p>
        <div className="mt-10 flex flex-col items-stretch justify-center gap-3 whitespace-nowrap sm:flex-row sm:items-center sm:gap-4">
          <Link href="/" className="btn-primary group">
            Back to the homepage <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link href="/contact" className="btn-secondary">
            Contact us
          </Link>
        </div>
      </div>
    </main>
  );
}
