import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();
const strip = (h: string) => h.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
async function main() {
  const e = await db.podcastEpisode.findFirst({ where: { show: { slug: "qalb-salim-podcast" }, code: "A7" } });
  const txt = strip(e!.script);
  console.log("meta:", e!.meta);
  for (const kw of ["190", "Imran", "Al-Imr"]) {
    let i = txt.indexOf(kw);
    console.log(`"${kw}" idx=${i}: …${i >= 0 ? txt.slice(Math.max(0, i - 120), i + 120) : ""}…`);
  }
}
main().then(() => db.$disconnect());
