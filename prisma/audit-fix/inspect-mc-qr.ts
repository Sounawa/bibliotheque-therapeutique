/**
 * INSPECT 3 — détection précise d'une section Q&R dans le DERNIER segment de chaque MC.
 * Signatures retenues :
 *  - une question citée entre « » finissant par ?  (échange Q&R réel)
 *  - un titre de segment Q&R (Questions / Q&R / questions)
 * Exécution : cd /home/z/my-project && bun prisma/audit-fix/inspect-mc-qr.ts
 */
import { PrismaClient } from '@prisma/client';

const db = new PrismaClient();

async function main() {
  const rows = await db.masterclass.findMany({
    select: { slug: true, voie: true, segments: true },
    orderBy: { slug: 'asc' },
  });
  const missing: string[] = [];
  const present: string[] = [];
  for (const r of rows as any[]) {
    const segs = JSON.parse(r.segments) as Array<{ t: string; title: string; content: string }>;
    const last = segs[segs.length - 1];
    const titleHasQR = /question|Q\s*&\s*R/i.test(last.title);
    const quotedQ = /«[^«»]{5,180}\s*\?\s*»/.test(last.content);
    const hasQR = titleHasQR || quotedQ;
    if (hasQR) present.push(r.slug);
    else { missing.push(r.slug); console.log(`SANS Q&R: ${r.slug} | titre: « ${last.title} »`); }
  }
  console.log(`\nAVEC Q&R: ${present.length} | SANS Q&R: ${missing.length}`);
  console.log('SANS:', missing.join(', '));
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => db.$disconnect());
