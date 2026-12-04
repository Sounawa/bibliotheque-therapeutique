/**
 * Fusion des 26 livres enrichis (JSON) dans la DB.
 * Source : prisma/audit-fix/books/livre-NN.json { id, resume, chapitres[] }
 * Update uniquement : resume, chapitres, search.
 */
import { PrismaClient } from '@prisma/client';
import { readFileSync, readdirSync } from 'fs';
import { join } from 'path';

const db = new PrismaClient();

function norm(s: string): string {
  return s.replace(/<[^>]+>/g, ' ').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

async function main() {
  const dir = 'prisma/audit-fix/books';
  const files = readdirSync(dir).filter((f) => /^livre-\d+\.json$/.test(f)).sort();
  console.log(`${files.length} fichiers trouvés`);
  let merged = 0;
  for (const f of files) {
    const j = JSON.parse(readFileSync(join(dir, f), 'utf8'));
    const chapitres = j.chapitres.map((c: { titre: string; html: string }) => ({ titre: c.titre, html: c.html }));
    const chars = chapitres.reduce((s: number, c: { html: string }) => s + c.html.length, 0);
    const search = norm(`${j.resume} ${chapitres.map((c: { titre: string; html: string }) => c.titre + ' ' + c.html).join(' ')}`);
    const before = await db.livre.findUnique({ where: { id: j.id } });
    if (!before) {
      console.log(`  ⚠ livre ${j.id} absent de la DB — ignoré`);
      continue;
    }
    await db.livre.update({
      where: { id: j.id },
      data: { resume: j.resume, chapitres: JSON.stringify(chapitres), search },
    });
    merged++;
    console.log(`  ✓ livre ${j.id} « ${before.titre.slice(0, 40)} » : ${before.chapitres.length} ch → ${chapitres.length} ch, ${chars} chars`);
  }
  console.log(`\n${merged}/26 livres fusionnés`);
  await db.$disconnect();
}

main();
