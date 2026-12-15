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
        <Reveal className="tile flex flex-col lg:block lg:min-h-[28rem]">
          <div className="relative z-10 px-7 pb-4 pt-10 sm:px-10 sm:pt-12 lg:max-w-[54%] lg:px-14 lg:py-16">
            <h2 className="font-display text-[clamp(2.25rem,4.4vw,4rem)] font-light leading-[1.02] tracking-[-0.04em] text-q-ink">{stop(heading)}</h2>
            {line && <div className="lede mt-6 max-w-xl lg:mt-7">{typeof line === "string" ? rich(line) : line}</div>}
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
          {/* The cubes sit whole on the tile (contained, anchored bottom right; multiply, lifted a touch so the off-white ground drops out and leaves no edge). At lg the
              mask cuts only in the empty gaps of the trail, so no cube is left half faded or clipped at the tile edge. */}
          <div
            className="pointer-events-none relative aspect-[16/9] w-full lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[72%]"
            aria-hidden="true"
          >
            <Image
              src="/assets/brand/hero-product.webp"
              alt=""
              fill
              sizes="(min-width: 1024px) 940px, 100vw"
              className="tile-img brightness-[1.01] object-cover object-[80%_75%] [mask-image:linear-gradient(to_bottom,transparent,black_25%)] lg:object-contain lg:object-right-bottom lg:[mask-image:linear-gradient(to_right,transparent_30.5%,black_34.5%,black_95.5%,transparent_98.5%)]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
