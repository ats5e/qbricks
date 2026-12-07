import { useId } from "react";
import { Outfit } from "next/font/google";

// Infinium lockup: the faceted cube from the Infinium site (github.com/ats5e/infinium.consulting,
// components/hero/LogoCrystal.tsx) beside the word. That site sets the cube behind the letters with
// a glow, on a dark ground. On white at 20 to 28px that reads as a smudge, so here the same cube is
// drawn flat and sits to the left of the word, where it stays crisp.

const outfit = Outfit({ subsets: ["latin"], weight: ["500"] });

/** The Infinium faceted glass cube: ice-glass top, deep-navy left, cobalt right. Decorative. */
function LogoCrystal({ className }: { className?: string }) {
  const id = useId();
  const top = `${id}-top`;
  const left = `${id}-left`;
  const right = `${id}-right`;

  return (
    <svg viewBox="62 58 296 328" aria-hidden="true" focusable="false" className={className}>
      <defs>
        <linearGradient id={top} x1="14%" y1="10%" x2="86%" y2="70%">
          <stop offset="0%" stopColor="#dcebfb" />
          <stop offset="46%" stopColor="#c2d9f3" />
          <stop offset="100%" stopColor="#9ac7f8" />
        </linearGradient>
        <linearGradient id={left} x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#22365d" />
          <stop offset="100%" stopColor="#0a1020" />
        </linearGradient>
        <linearGradient id={right} x1="0%" y1="8%" x2="90%" y2="100%">
          <stop offset="0%" stopColor="#73a8fb" />
          <stop offset="42%" stopColor="#365eee" />
          <stop offset="100%" stopColor="#1e3f9e" />
        </linearGradient>
      </defs>

      {/* the logo's slight tilt */}
      <g transform="rotate(-8 210 224)">
        <path d="M210 78 L336 150 L210 222 L84 150 Z" fill={`url(#${top})`} />
        <path d="M84 150 L210 222 L210 366 L84 294 Z" fill={`url(#${left})`} />
        <path d="M336 150 L210 222 L210 366 L336 294 Z" fill={`url(#${right})`} />
        {/* white edges where the three faces meet */}
        <path
          d="M84 150 L210 222 L336 150 M210 222 L210 366"
          fill="none"
          stroke="#ffffff"
          strokeWidth="7"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

/** The Infinium cube and word. Size it with a text-[*] class; the cube scales with the type. */
export function InfiniumLockup({ className }: { className?: string }) {
  return (
    <span className={`inline-flex w-fit shrink-0 items-center gap-[0.26em] leading-none ${className ?? "text-[21px]"}`}>
      <LogoCrystal className="h-[1.2em] w-auto shrink-0" />
      <span className={`${outfit.className} font-medium tracking-[0.005em] text-[#102b50]`}>Infinium</span>
    </span>
  );
}
