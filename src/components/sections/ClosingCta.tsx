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
    <section id="demo" className="section-y border-t border-black/5 bg-white">
      <div className="container-x">
        <h2 className="font-display text-[clamp(2.75rem,6.6vw,5.75rem)] font-light leading-[0.98] tracking-[-0.04em] text-q-ink">
          {CLOSING.heading}
          <span className="text-q-brand-ember">.</span>
        </h2>
        <div className="mt-10 grid gap-8 border-t border-black/10 pt-8 lg:mt-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-12 lg:pt-10">
          <p className="max-w-xl text-lg leading-relaxed text-q-gray-700">{CLOSING.line}</p>
          <div className="flex flex-col items-stretch gap-3 whitespace-nowrap sm:flex-row sm:items-center sm:gap-4 lg:justify-end">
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
