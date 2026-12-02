import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { CtaTracker } from "@/components/analytics/CtaTracker";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ONE_LINE } from "@/lib/story";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const siteTitle = "QBricks | Accelerate AI adoption with streaming data";
const shareTitle = "QBricks: accelerate AI adoption with streaming data";
const shareDescription = "Governed data products for AI in hours, not months, on far less compute.";

export const metadata: Metadata = {
  metadataBase: new URL("https://qbricks.ai"),
  title: {
    default: siteTitle,
    template: "%s | QBricks",
  },
  description: ONE_LINE,
  openGraph: {
    type: "website",
    siteName: "QBricks",
    title: shareTitle,
    description: shareDescription,
    url: "https://qbricks.ai",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: shareTitle }],
  },
  twitter: {
    card: "summary_large_image",
    title: shareTitle,
    description: shareDescription,
    images: ["/og-image.png"],
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "QBricks",
  legalName: "Infinium Consulting B.V.",
  url: "https://qbricks.ai",
  logo: "https://qbricks.ai/assets/qbricks-logo.png",
  email: "sales@infinium.consulting",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Edge Olympic, Fred. Roeskestraat 115",
    addressLocality: "Amsterdam",
    addressCountry: "NL",
  },
  description: ONE_LINE,
  sameAs: ["https://infinium-technology.com/"],
  parentOrganization: {
    "@type": "Organization",
    name: "Infinium",
    legalName: "Infinium Consulting B.V.",
    url: "https://infinium-technology.com/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} antialiased`}>
      <body className="relative bg-white font-sans text-q-gray-800 selection:bg-q-brand/30 selection:text-q-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only z-[100] rounded-full bg-q-brand px-6 py-3 font-black text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <svg className="pointer-events-none fixed inset-0 z-50 h-full w-full opacity-[0.025] mix-blend-overlay" xmlns="http://www.w3.org/2000/svg">
          <filter id="noiseFilter">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noiseFilter)" />
        </svg>
        <MotionProvider>
          <Navbar />
          <div id="main-content">{children}</div>
          <Footer />
        </MotionProvider>
        <Analytics />
        <CtaTracker />
      </body>
    </html>
  );
}
