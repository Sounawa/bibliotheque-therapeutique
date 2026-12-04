/**
 * INSPECT 2 — contenu du dernier segment de chaque MC + détection Q&R dans le contenu.
 * Exécution : cd /home/z/my-project && bun prisma/audit-fix/inspect-mc-last.ts > prisma/audit-fix/out-last.txt
 */
import { PrismaClient } from '@prisma/client';

const db = new PrismaClient();

async function main() {
  const rows = await db.masterclass.findMany({
    select: { slug: true, voie: true, duration: true, segments: true },
    orderBy: { slug: 'asc' },
  });
  for (const r of rows as any[]) {
    const segs = JSON.parse(r.segments) as Array<{ t: string; title: string; content: string }>;
    const last = segs[segs.length - 1];
    // détection large de passage Q&R dans le contenu du dernier segment
    const hasQRContent = /question/i.test(last.content.replace(/<[^>]+>/g, ' '));
    console.log(`\n### ${r.slug} (${r.voie}, ${r.duration}h)`);
    console.log(`LAST: ${last.t} « ${last.title} » | "question" dans contenu: ${hasQRContent}`);
    console.log(last.content);
    console.log('---');
  }
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => db.$disconnect());
