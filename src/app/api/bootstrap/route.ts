import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

/** GET /api/bootstrap — shell data: shows, formations, counts */
export async function GET(_req: NextRequest) {
  try {
    const [shows, formations, counts] = await Promise.all([
      db.podcastShow.findMany({
        orderBy: { order: "asc" },
        select: {
          slug: true, product: true, title: true, arabic: true,
          tagline: true, motto: true, format: true, cover: true, order: true,
          _count: { select: { episodes: true } },
        },
      }),
      db.formation.findMany({
        orderBy: { order: "asc" },
        select: {
          code: true, name: true, audience: true, status: true, promise: true, levels: true, order: true,
          _count: { select: { episodes: true } },
        },
      }),
      Promise.all([
        db.podcastEpisode.count(),
        db.formationEpisode.count(),
        db.verset.count(),
        db.ancrage.count(),
        db.protocole.count(),
        db.carte.count(),
        db.maladie.count(),
        db.seance.count(),
        db.livre.count(),
        db.article.count(),
        db.masterclass.count(),
        db.therapie.count(),
      ]),
    ]);

    const [podcastEpisodes, formationEpisodes, versets, ancrages, protocoles, cartes, maladies, seances, livres, articles, masterclasses, therapies] = counts;

    const parsedFormations = formations.map((f) => {
      let levels: unknown = [];
      try { levels = JSON.parse(f.levels); } catch { levels = []; }
      return { ...f, levels, episodeCount: f._count.episodes, _count: undefined };
    });

    return NextResponse.json({
      shows: shows.map((s) => ({ ...s, episodeCount: s._count.episodes, _count: undefined })),
      formations: parsedFormations,
      stats: {
        podcastEpisodes, formationEpisodes, versets, ancrages, protocoles,
        cartes, maladies, seances, livres, articles, masterclasses, therapies,
      },
    });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "bootstrap failed" }, { status: 500 });
  }
}
