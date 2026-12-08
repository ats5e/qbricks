import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { QBricksText } from "@/components/ui/QBricksText";
import { CTA } from "@/lib/story";

export const metadata = {
  title: "Page not found",
};

const links = [
  { label: "How it works", href: "/product" },
  { label: "Use cases", href: "/solutions" },
  { label: "Resources", href: "/resources" },
  { label: CTA.label, href: CTA.href },
];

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
        <p className="mx-auto mt-3 max-w-xl text-lg leading-relaxed text-q-gray-700">
          <QBricksText /> runs your data pipelines, the jobs that get data ready for AI, on EOS, our own engine, which needs significantly less compute than a cluster.
        </p>
        <div className="mt-10 flex justify-center">
          <Link href="/" className="btn-primary group w-full sm:w-auto">
            Back to the homepage
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <nav aria-label="Other places to go" className="mt-10">
          <ul className="mx-auto flex max-w-2xl flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-black/10 pt-7">
            {links.map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className="inline-flex items-center gap-2 text-sm font-semibold text-q-brand-deep underline-offset-4 hover:underline">
                  {label} <ArrowRight className="h-4 w-4" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </main>
  );
}
