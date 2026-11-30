import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import localFont from "next/font/local";

import Script from "next/script";

// import { ChetanLauncher } from "@/components/layout/ChetanLauncher";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { LocaleDocument } from "@/components/layout/LocaleDocument";
import { HindiPageTranslator } from "@/components/layout/HindiPageTranslator";
import ContentProtection from "@/components/security/ContentProtection";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { SITE } from "@/content/site";

import "./globals.css";

/**
 * Lato 2.0 (OFL)
 */
const lato = localFont({
  variable: "--font-lato",
  display: "swap",
  src: [
    { path: "../fonts/lato-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/lato-medium.woff2", weight: "500", style: "normal" },
    { path: "../fonts/lato-semibold.woff2", weight: "600", style: "normal" },
    { path: "../fonts/lato-bold.woff2", weight: "700", style: "normal" },
    { path: "../fonts/lato-black.woff2", weight: "900", style: "normal" },
  ],
});

/**
 * Noto Sans Devanagari
 */
const devanagari = localFont({
  variable: "--font-devanagari",
  display: "swap",
  src: [
    {
      path: "../fonts/noto-sans-devanagari-devanagari-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/noto-sans-devanagari-devanagari-700-normal.woff2",
      weight: "700",
      style: "normal",
    },
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),

  title: {
    default: "Brahm Varchas — Indian Knowledge Systems, made for today",
    template: "%s | Brahm Varchas",
  },

  description: SITE.description,

  alternates: {
    canonical: "/",
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },

  openGraph: {
    siteName: SITE.name,
    type: "website",
    locale: "en_IN",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${lato.variable} ${devanagari.variable}`}
    >
      <body>
        <LocaleDocument />
        <HindiPageTranslator />
        <a href="#main" className="skip-link">
          Skip to content
        </a>

        <Suspense fallback={null}>
          <Header />
        </Suspense>

        <main id="main">{children}</main>

        <Footer />

        {/* Old Chetan Launcher disabled */}
        {/* <ChetanLauncher /> */}

        {/* WhatsApp Button */}
<WhatsAppButton />

        {/* New Chatbot */}
        <Script
          src="https://learning.brahmvarchas.org/site-assistant.js"
          data-key="vak_pub_2a384342ba042a72864f83f227f4501dca4737fe505751e1"
          data-site="store"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}