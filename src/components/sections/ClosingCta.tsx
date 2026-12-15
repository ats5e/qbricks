import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { rich, stop } from "@/components/ui/rich";

export type CtaLink = { label: string; href: string };

/**
 * The closing block on a tile with the red glass cubes: the page's own heading (red full stop),
 * an optional line, a primary button and an optional secondary button. Each page gives its own wording.
 */
export function ClosingCta({
  heading,
  line,
  primary,
  secondary,
}: {
  heading: string;
  line?: ReactNode;
  primary: CtaLink;
  secondary?: CtaLink;
}) {
  return (
    <section id="demo" className="section-y-sm bg-white">
      <div className="container-x">
        <Reveal className="tile lg:min-h-[30rem]">
          <div className="relative z-10 px-6 pb-2 pt-9 sm:px-10 sm:pt-12 lg:max-w-[58%] lg:px-14 lg:py-16">
            <h2 className="font-display text-[clamp(2.25rem,4.6vw,4.25rem)] font-light leading-[1] tracking-[-0.04em] text-q-ink">{stop(heading)}</h2>
            {line && <div className="mt-6 max-w-xl text-lg leading-relaxed text-q-gray-700 lg:mt-8">{typeof line === "string" ? rich(line) : line}</div>}
            <div className="mt-8 flex flex-col items-stretch gap-3 whitespace-nowrap sm:flex-row sm:items-center sm:gap-4 lg:mt-10">
              <Link href={primary.href} className="btn-primary group">
                {primary.label} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              {secondary && (
                <Link href={secondary.href} className="btn-secondary">
                  {secondary.label}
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
        </Reveal>
      </div>
    </section>
  );
}
