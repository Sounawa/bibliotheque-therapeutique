import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();
const strip = (h: string) => h.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
async function main() {
  const eps = await db.podcastEpisode.findMany({ include: { show: true } });
  for (const e of eps) {
    const rs = new Set(strip(e.script).match(/\d+:\d+(?:-\d+)?/g) || []);
    for (const r of e.meta.match(/\d+:\d+(?:-\d+)?/g) || []) if (!rs.has(r)) console.log(`${e.show.slug} ${e.code}: meta ref "${r}" absente du script`);
  }
}
main().then(() => db.$disconnect());
