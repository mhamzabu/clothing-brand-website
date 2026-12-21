import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/data/site";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { RevealObserver } from "@/components/reveal-observer";
import { Analytics } from "@vercel/analytics/next";

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Core Courtier — Quiet luxury, uncompromising form",
    template: "%s · Core Courtier",
  },
  description:
    "Outerwear by Core Courtier, designed and constructed in Pakistan. Order on WhatsApp or Instagram.",
  openGraph: {
    siteName: "Core Courtier",
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Core Courtier campaign portrait in an oxblood jacket" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#ebe8e3",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${instrument.variable} ${hanken.variable}`} suppressHydrationWarning>
      <body className="min-h-dvh flex flex-col">
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-ink focus:text-paper focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <RevealObserver />
        <Analytics />
      </body>
    </html>
  );
}
