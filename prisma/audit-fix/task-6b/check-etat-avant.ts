/**
 * TASK 6-b — État de la DB avant interventions :
 * 1. Les 48 séances : présence des noms TCC (restructuration, exposition, activation,
 *    pleine conscience, défusion, etc.) — comptage par mécanisme et par séance.
 * 2. Overlap trigramme F9 ep1 / F10 ep1 (fonction trigram du cahier des charges :
 *    lowercase sans accents, n-grammes de 3 mots sur texte strip des balises).
 *
 * Run : bun prisma/audit-fix/task-6b/check-etat-avant.ts
 */
import { PrismaClient } from '@prisma/client';

const db = new PrismaClient();

function stripTags(html: string): string {
  return html.replace(/<[^>]+>/g, ' ');
}

function normalize(text: string): string {
  return stripTags(text)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // accents retirés
    .replace(/[’']/g, ' ')
    .replace(/[^a-z0-9 ]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function trigrams(text: string): Set<string> {
  const words = normalize(text).split(' ').filter(Boolean);
  const set = new Set<string>();
  for (let i = 0; i + 3 <= words.length; i++) set.add(words.slice(i, i + 3).join(' '));
  return set;
}

/** overlap = |A∩B| / |A∪B| (Jaccard) — variante symétrique utilisée par l'audit d'origine */
function overlap(a: string, b: string): { jaccard: number; inter: number; union: number; contA: number; contB: number; sizeA: number; sizeB: number } {
  const A = trigrams(a), B = trigrams(b);
  let inter = 0;
  for (const g of A) if (B.has(g)) inter++;
  const union = A.size + B.size - inter;
  return {
    jaccard: A.size + B.size === 0 ? 0 : inter / union,
    inter, union,
    contA: A.size ? inter / A.size : 0,
    contB: B.size ? inter / B.size : 0,
    sizeA: A.size, sizeB: B.size,
  };
}

const MECS: { key: string; patterns: RegExp[] }[] = [
  { key: 'restructuration', patterns: [/restructuration/i, /cognitive/i, /auto-enregistrement/i] },
  { key: 'exposition', patterns: [/exposition/i] },
  { key: 'activation', patterns: [/activation/i] },
  { key: 'pleine conscience', patterns: [/pleine conscience/i, /défusion/i, /defusion/i] },
];

async function main() {
  const seances = await db.seance.findMany({ orderBy: [{ voie: 'asc' }, { num: 'asc' }] });
  console.log('=== TCC dans les 48 séances (état actuel) ===');
  const totals: Record<string, number> = {};
  for (const s of seances) {
    const hits: string[] = [];
    for (const m of MECS) {
      const found = m.patterns.some((p) => p.test(s.html));
      if (found) { hits.push(m.key); totals[m.key] = (totals[m.key] || 0) + 1; }
    }
    console.log(`num=${String(s.num).padStart(2)} voie=${s.voie.padEnd(8)} id=${s.id} → ${hits.length ? hits.join(', ') : '—'}`);
  }
  console.log('\n=== Totaux par mécanisme (séances contenant le nom) ===');
  for (const k of Object.keys(totals)) console.log(`${k}: ${totals[k]} séances`);

  const f9 = await db.formationEpisode.findFirst({ where: { formationCode: 'formation-9-enfants-musulmans-9-12', num: 1 } });
  const f10 = await db.formationEpisode.findFirst({ where: { formationCode: 'formation-10-enfants-tout-public-9-12', num: 1 } });
  console.log('\n=== Overlap F9 ep1 / F10 ep1 (Jaccard trigrammes) ===');
  const o = overlap(f9!.html, f10!.html);
  console.log(`F9 ep1: ${f9!.html.length} c. | F10 ep1: ${f10!.html.length} c.`);
  console.log(`trigrammes: A=${o.sizeA} B=${o.sizeB} inter=${o.inter} union=${o.union}`);
  console.log(`Jaccard = ${(o.jaccard * 100).toFixed(2)} % | contenu-A = ${(o.contA * 100).toFixed(2)} % | contenu-B = ${(o.contB * 100).toFixed(2)} %`);
}

main().catch((e) => { console.error(e); process.exit(1); }).finally(() => db.$disconnect());
