import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { CtaTracker } from "@/components/analytics/CtaTracker";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AutoReveal } from "@/components/ui/AutoReveal";
import { SITE_DESCRIPTION } from "@/lib/seo";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

// Display face for headings and large figures, as on the Infinium site.
const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-outfit",
  display: "swap",
});

const siteTitle = "QBricks | Significantly reduce compute. Scale A.I. across your organisation.";
const shareTitle = "QBricks, No more hand-built data pipelines.";
// The line on the share image (public/og-image.png).
const shareDescription = "Governed, AI-ready data products, in hours, not years.";

export const metadata: Metadata = {
  metadataBase: new URL("https://qbricks.ai"),
  title: {
    default: siteTitle,
    template: "%s | QBricks",
  },
  description: SITE_DESCRIPTION,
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
  logo: "https://qbricks.ai/assets/qbricks-logo-dark-trim.png",
  email: "sales@infinium.consulting",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Edge Olympic, Fred. Roeskestraat 115",
    addressLocality: "Amsterdam",
    addressCountry: "NL",
  },
  description: "AI-enabled metadata management platform delivering governed, contract-enforced data products.",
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
    <html lang="en" className={`${plusJakarta.variable} ${outfit.variable} antialiased`}>
      <body className="relative bg-white font-sans text-q-gray-800 selection:bg-q-brand/30 selection:text-q-ink">
        {/* Without JavaScript, blocks that fade in on scroll (data-fade) are shown as they are. */}
        <noscript>
          <style>{`[data-fade]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only z-[100] rounded-full bg-q-brand px-6 py-3 font-display font-medium text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Navbar />
          <div id="main-content">{children}</div>
          <Footer />
          <AutoReveal />
        </MotionProvider>
        <Analytics />
        <CtaTracker />
      </body>
    </html>
  );
}
