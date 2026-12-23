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

/** Export statique GitHub Pages : URLs absolues pour les métadonnées sociales.
 * NB : les hrefs de metadata (icons/manifest) ne sont PAS préfixés par basePath
 * par Next — absolus obligatoires sinon 404 sur le favicon. */
const isStatic = process.env.STATIC === "1";
const OG_IMAGE = isStatic
  ? "/bibliotheque-therapeutique/images/cover-qalb.png"
  : "/images/cover-qalb.png";
const SITE_URL = "https://sounawa.github.io/bibliotheque-therapeutique";
const ICON_URL = isStatic ? `${SITE_URL}/logo.svg` : "/logo.svg";
const MANIFEST_URL = isStatic ? `${SITE_URL}/manifest.webmanifest` : "/manifest.webmanifest";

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
    metadataBase: isStatic ? new URL("https://sounawa.github.io") : undefined,
    icons: { icon: [{ url: ICON_URL, type: "image/svg+xml" }] },
    manifest: MANIFEST_URL,
    openGraph: {
      title: "La Bibliothèque Thérapeutique — Sounawa",
      description:
        "Orienter, entrer, assainir, maintenir, approfondir : le parcours thérapeutique complet en cinq portes.",
      type: "website",
      locale: "fr_FR",
      images: [{ url: OG_IMAGE, width: 1152, height: 648, alt: "La Bibliothèque Thérapeutique — couverture" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "La Bibliothèque Thérapeutique — Sounawa",
      description:
        "Orienter, entrer, assainir, maintenir, approfondir : le parcours thérapeutique complet en cinq portes.",
      images: [OG_IMAGE],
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
