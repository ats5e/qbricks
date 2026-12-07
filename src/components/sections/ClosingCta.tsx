import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { CLOSING, CTA, SECONDARY_CTA } from "@/lib/story";

/**
 * The closing block, the same on every page: one heading, one offer, one button.
 * `secondary` adds the single sitewide secondary action ("See how it works");
 * leave it off on /product and wherever a second button is not needed.
 */
export function ClosingCta({ secondary = false }: { secondary?: boolean }) {
  return (
    <section id="demo" className="section-y-sm border-t border-black/5 bg-white">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="h-section">
            {CLOSING.heading}
            <span className="text-q-brand-ember">.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-q-gray-700">{CLOSING.line}</p>
          <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
            <Link href={CTA.href} className="btn-primary group">
              {CTA.label} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            {secondary && (
              <Link href={SECONDARY_CTA.href} className="btn-secondary">
                {SECONDARY_CTA.label}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
