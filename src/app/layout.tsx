import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "W&S – Zufälliges Dev-Zitat",
  description: "Zeigt ein zufälliges Chuck-Norris-Zitat aus der Kategorie „dev“ und zählt die Besucher.",
};

/** Root-Layout: Sprache, Schrift und Seitenhintergrund für alle Seiten. */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="de" className={`${geistSans.variable} antialiased`}>
      <body className="flex min-h-screen items-center justify-center bg-zinc-100 p-4 font-sans text-zinc-900 sm:p-8">
        {children}
      </body>
    </html>
  );
}
