import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { QuickActions } from "@/components/quick-actions";
import { WhatsAppWidget } from "@/components/whatsapp-widget";
import { CookieBanner } from "@/components/cookie-banner";
import { site } from "@/lib/site";
import { JsonLd, firmSchema } from "@/lib/structured-data";
import "./globals.css";

/** Headings, team member names and practice area titles (600). */
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  weight: ["500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

/** Body, navigation, buttons and labels. */
const inter = Inter({
  variable: "--font-inter",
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
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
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
