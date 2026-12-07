import type { Metadata, Viewport } from "next";
import { Charis_SIL, Lora, Montserrat } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { QuickActions } from "@/components/quick-actions";
import { WhatsAppWidget } from "@/components/whatsapp-widget";
import { CookieBanner } from "@/components/cookie-banner";
import { site } from "@/lib/site";
import { JsonLd, firmSchema } from "@/lib/structured-data";
import "./globals.css";

/** Headings; also navigation, buttons and small labels. */
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

/** Subheadings: section subtitles, team member names, practice area titles, quotes. */
const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  display: "swap",
});

/**
 * Body text: Charter. Charis SIL is SIL's open-source build of Bitstream Charter (same design), served as the
 * web font; devices that already have Charter installed (Apple) use it directly (see --font-sans in globals.css).
 */
const charter = Charis_SIL({
  variable: "--font-charter",
  weight: ["400", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Corporate and Commercial Law Firm in Nairobi`,
    template: `%s | ${site.shortName}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_KE",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#34100d",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${montserrat.variable} ${lora.variable} ${charter.variable}`}>
      <body>
        <noscript>
          <style>{`.reveal{opacity:1;translate:none}`}</style>
        </noscript>
        <a
          href="#main"
          className="fixed -top-16 left-4 z-[100] bg-bordeaux px-4 py-2.5 font-semibold text-white transition-[top] focus:top-3"
        >
          Skip to content
        </a>
        <JsonLd data={firmSchema()} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <QuickActions />
        <WhatsAppWidget />
        <CookieBanner />
      </body>
    </html>
  );
}
