import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CLOSING, CTA, SECONDARY_CTA } from "@/lib/story";

/**
 * The closing block, the same on every page: one heading, one offer, one button, on a tile
 * with the red glass cubes.
 * `secondary` adds the single sitewide secondary action ("See how it works");
 * leave it off on /product and wherever a second button is not needed.
 */
export function ClosingCta({ secondary = false }: { secondary?: boolean }) {
  return (
    <section id="demo" className="section-y-sm bg-white">
      <div className="container-x">
        <div className="tile lg:min-h-[30rem]">
          <div className="relative z-10 px-6 pb-2 pt-9 sm:px-10 sm:pt-12 lg:max-w-[58%] lg:px-14 lg:py-16">
            <h2 className="font-display text-[clamp(2.5rem,5.4vw,5rem)] font-light leading-[0.98] tracking-[-0.04em] text-q-ink">
              {CLOSING.heading}
              <span className="text-q-brand-ember">.</span>
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-q-gray-700 lg:mt-8">{CLOSING.line}</p>
            <div className="mt-8 flex flex-col items-stretch gap-3 whitespace-nowrap sm:flex-row sm:items-center sm:gap-4 lg:mt-10">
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
          <div className="relative aspect-[16/9] w-full lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[52%]" aria-hidden="true">
            <Image
              src="/assets/brand/hero-product.webp"
              alt=""
              fill
              sizes="(min-width: 1024px) 700px, 100vw"
              className="tile-img object-cover object-right"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
