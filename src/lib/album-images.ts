/** Pochettes de la Bibliothèque — image par formation, par niveau et par thérapie.
 * Les podcasts ont leurs covers (DB) et les masterclasses leurs mc-*.png ; ce module
 * ne mappe que les nouvelles pochettes carrées "album" (public/images/album/). */
export const FORMATION_COVER: Record<string, string> = {
  "formation-1-musulman": "/images/album/f1.png",
  "formation-2-musulman-professionnel": "/images/album/f2.png",
  "formation-3-tout-public": "/images/album/f3.png",
  "formation-4-pro-tout-public": "/images/album/f4.png",
  "formation-5-parents-musulmans": "/images/album/f5.png",
  "formation-6-parents-tout-public": "/images/album/f6.png",
  "formation-7-parents-musulmans-7-11": "/images/album/f7.png",
  "formation-8-parents-tout-public-7-11": "/images/album/f8.png",
  "formation-9-enfants-musulmans-9-12": "/images/album/f9.png",
  "formation-10-enfants-tout-public-9-12": "/images/album/f10.png",
};

export const LEVEL_COVER: Record<string, string> = Object.fromEntries(
  Object.entries(FORMATION_COVER).flatMap(([code, img]) =>
    ["N1", "N2", "N3"].map((n) => [`${code}/${n}`, img.replace(/f(\d+)\.png$/, (_m, d) => `f${d}-n${n.slice(1).toLowerCase()}.png`)]),
  ),
);

export const THERAPIE_COVER: Record<string, string> = {
  "therapie-anxiete-musulman": "/images/album/t-anxiete-musulman.png",
  "therapie-anxiete-universel": "/images/album/t-anxiete-universel.png",
  "therapie-colere-musulman": "/images/album/t-colere-musulman.png",
  "therapie-colere-universel": "/images/album/t-colere-universel.png",
  "therapie-culpabilite-musulman": "/images/album/t-culpabilite-musulman.png",
  "therapie-culpabilite-universel": "/images/album/t-culpabilite-universel.png",
  "therapie-tristesse-musulman": "/images/album/t-tristesse-musulman.png",
  "therapie-tristesse-universel": "/images/album/t-tristesse-universel.png",
};

export const levelCover = (code: string, level: string) =>
  LEVEL_COVER[`${code}/${level}`] ?? FORMATION_COVER[code] ?? "";
export const formationCover = (code: string) => FORMATION_COVER[code] ?? "";
export const therapieCover = (slug: string) => THERAPIE_COVER[slug] ?? "";
