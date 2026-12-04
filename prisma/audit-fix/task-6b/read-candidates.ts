/**
 * TASK 6-b — Lecture complète des séances candidates pour une nomination
 * supplémentaire « pleine conscience » verbatim :
 * s7 musulman (At-Tafakkur), s1 universel (Automatisme), s8 universel (Ancrage).
 *
 * Run : bun prisma/audit-fix/task-6b/read-candidates.ts
 */
import { PrismaClient } from '@prisma/client';

const db = new PrismaClient();

async function main() {
  for (const [num, voie] of [[7, 'musulman'], [1, 'universel'], [8, 'universel']] as const) {
    const s = await db.seance.findFirst({ where: { num, voie } });
    console.log(`\n═══════════════════════════════════════════════`);
    console.log(`s${num} ${voie} — ${s!.titre} (${s!.html.length} c.) id=${s!.id}`);
    console.log(s!.html);
  }
  await db.$disconnect();
}
main().catch((e) => { console.error(e); process.exit(1); });
