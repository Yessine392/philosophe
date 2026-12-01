import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { MobileTabBar } from "@/components/MobileTabBar";
import { CommandPalette } from "@/components/CommandPalette";
import { Ambient } from "@/components/Ambient";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Philosophe — Deviens philosophe en dialoguant avec les siècles",
    template: "%s · Philosophe",
  },
  description:
    "Parcours d'apprentissage, concepts et dialogues avec plus de cinquante philosophes de tous les siècles et de toutes les traditions, incarnés par l'IA.",
  applicationName: "Philosophe",
  appleWebApp: { capable: true, title: "Philosophe", statusBarStyle: "black-translucent" },
  formatDetection: { telephone: false },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Philosophe",
    title: "Philosophe — Deviens philosophe en dialoguant avec les siècles",
    description: "Parcours, concepts et dialogues avec plus de cinquante philosophes de tous les siècles, incarnés par l'IA.",
  },
};

export const viewport: Viewport = {
  themeColor: "#06060b",
  colorScheme: "dark",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${fraunces.variable} ${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a href="#contenu" className="skip-link">
          Aller au contenu
        </a>
        <div className="cosmos" aria-hidden />
        <Ambient />
        <Nav />
        <main id="contenu" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <Footer />
        <MobileTabBar />
        <CommandPalette />
      </body>
    </html>
  );
}
