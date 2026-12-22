/**
 * @file layout.tsx
 * @description Root-Layout: umschließt jede Seite mit Hinweisleiste, Header, Footer,
 * Back-to-Top-Button und dem globalen Modal-Kontext.
 * @module app/layout
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import type { Metadata } from "next";

// import { Analytics } from '@vercel/analytics/next';

import "./globals.css";

import { baseOpenGraph, DEFAULT_DESCRIPTION, DEFAULT_TITLE, SITE_NAME, SITE_URL } from "@/lib/site";
import HinweisLeiste from "@/components/hinweis-leiste";
import HinweisScript from "@/components/hinweis-script";
import ModalProvider from "@/providers/modal-provider";

import { BackToTopButton } from "./_components/back-to-top-button";
import Footer from "./_components/footer";
import Header from "./_components/header";
import ModalOpenLogger from "./_components/modal-open-logger";
import ThemeScript from "./_components/theme-script";
import VercelAnalytics from "./_components/vercel-analytics";

// Standard-Meta-Tags für alle Seiten, sofern nicht auf Seitenebene überschrieben.
// Kein `alternates.canonical` und keine `openGraph.url` hier: beides würde an alle Unterseiten
// vererbt und sie auf "/" zeigen lassen – die URL setzt jede Seite selbst.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: "Manuel Kübler", url: SITE_URL }],
  creator: "Manuel Kübler",
  openGraph: {
    ...baseOpenGraph,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
  },
};

/**
 * Root-Layout: umschließt jede Seite mit Header, Footer, Back-to-Top-Button und dem {@link ModalProvider}-Kontext.
 *
 * @param props - Enthält `children`, das gerenderte Seiten-Segment
 * @returns Das HTML-Grundgerüst der Anwendung
 */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: ThemeScript und HinweisScript setzen Klassen ("dark", "hinweis-aus") und colorScheme auf <html>, bevor React hydriert
    <html
      lang="de"
      className="h-full"
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
        <HinweisScript />
      </head>
      <body className="min-h-full bg-background text-foreground">
        
        <HinweisLeiste />

        <Header />

        <main>
          
          <ModalProvider>
            {children}
          </ModalProvider>

        </main>
        
        <Footer />

        <BackToTopButton />

        {/* Abonniert „Modal geöffnet“ und „Termin ausgewählt“ und protokolliert beides anonym */}
        <ModalOpenLogger />

        {/* <Analytics /> */}

        <VercelAnalytics />
        
      </body>
    </html>
  );
}