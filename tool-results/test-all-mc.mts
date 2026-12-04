import { buildMasterclassPdf } from "../src/lib/mc-pdf";
import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();
let ok = 0, fail = 0;
async function main() {
  const all = await db.masterclass.findMany({ select: { slug: true } });
  for (const { slug } of all) {
    for (const doc of ["livret", "guide", "logistique", "vente"] as const) {
      try {
        const bytes = await buildMasterclassPdf(slug, doc);
        if (!bytes || bytes.length < 2000) throw new Error(`taille suspecte ${bytes?.length}`);
        ok++;
      } catch (e) {
        fail++;
        console.error(`FAIL ${slug} ${doc}: ${(e as Error).message}`);
      }
    }
  }
  console.log(`\nGénérés OK: ${ok} / ${all.length * 4} — échecs: ${fail}`);
}
main().then(() => db.$disconnect()).catch(e => { console.error(e); process.exit(1); });
