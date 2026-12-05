import type { Metadata, Viewport } from "next";
// Fonts self-hostées via @fontsource (aucune dépendance réseau au rendu).
import "@fontsource/inter/300.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/700.css";
import "@fontsource/amiri/400.css";
import "@fontsource/amiri/700.css";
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

/** Compteurs du corpus pour la metadata — replis statiques si DB indisponible. */
async function getMetaCounts(): Promise<{ episodes: number; versets: number; ancrages: number; maladies: number }> {
  try {
    const [episodes, versets, ancrages, maladies] = await Promise.all([
      db.podcastEpisode.count(),
      db.verset.count(),
      db.ancrage.count(),
      db.maladie.count(),
    ]);
    return { episodes, versets, ancrages, maladies };
  } catch {
    return { episodes: 134, versets: 111, ancrages: 60, maladies: 54 };
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const formationCount = await getFormationCount();
  const { episodes, versets, ancrages, maladies } = await getMetaCounts();
  return {
    title: "La Bibliothèque Thérapeutique — Sounawa",
    description: `Cinq formations thérapeutiques, ${episodes} épisodes de podcasts, ${formationCount} épisodes de formation, ${versets} versets, ${ancrages} ancrages universels, ${maladies} fiches avec remèdes (musulmans, universels, ados et enfants) et la Cartographie du Cœur : tout l'écosystème Sounawa réuni, avec aiguillage de sécurité.`,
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

export const viewport: Viewport = {
  themeColor: "#0a0f1c",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark" suppressHydrationWarning>
      <body className="antialiased bg-background text-foreground">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
