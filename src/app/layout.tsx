import type { Metadata, Viewport } from "next";
import { Amiri, Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { db } from "@/lib/db";

/** Compteur d'épisodes de formation pour la metadata — avec repli statique. */
async function getFormationCount(): Promise<number> {
  try {
    return await db.formationEpisode.count();
  } catch {
    return 176;
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const formationCount = await getFormationCount();
  return {
    title: "La Bibliothèque Thérapeutique — Sounawa",
    description: `Quatre formations thérapeutiques, 121 épisodes de podcasts, ${formationCount} épisodes de formation, 57 versets, 48 protocoles avec déroulé complet (musulmans, universels, ados et enfants) et la Cartographie du Cœur : tout l'écosystème Sounawa réuni, avec aiguillage de sécurité.`,
    keywords: [
      "thérapie coranique",
      "tadabbur",
      "Madarij al-Qalb",
      "Qalb Salim",
      "Comptabilité du Cœur",
      "Alchimie du Miroir",
      "cartographie du cœur",
      "méditation spirituelle",
    ],
    openGraph: {
      title: "La Bibliothèque Thérapeutique — Sounawa",
      description:
        "Orienter, entrer, assainir, maintenir, approfondir : le parcours thérapeutique complet en cinq portes.",
      type: "website",
      locale: "fr_FR",
    },
  };
}

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const amiri = Amiri({
  variable: "--font-amiri",
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0a0f1c",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark" suppressHydrationWarning>
      <body className={`${inter.variable} ${cormorant.variable} ${amiri.variable} antialiased bg-background text-foreground`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
