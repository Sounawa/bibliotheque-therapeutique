/**
 * TASK 6-b — Mission 2 : vérification complète F9/F10 épisode 1.
 * 1. Overlap trigramme AVANT (F9 db vs ancien F10 ep1, version Tom conservée dans
 *    data-source/episodes.json) et APRÈS (F9 db vs F10 db actuel).
 *    Fonction trigram du cahier des charges : texte strip des balises, lowercase,
 *    sans accents, n-grammes de 3 mots. Overlap = Jaccard + containment inter/min.
 * 2. Longueurs avant/après + tolérance ±10 %.
 * 3. Pas de troncature : finit par . ! ? … » ou </p>.
 * 4. Html valide : balises équilibrées.
 * 5. Zéro référence religieuse dans F10 ep1 (voie universelle).
 * 6. Langue enfant : tutoiement présent, aucun « vous » destiné à l'enfant.
 * 7. F9 ep1 intact : comparaison byte à byte avec la source de vérité data-source.
 *
 * Run : bun prisma/audit-fix/task-6b/verify-f10-ep1.ts
 */
import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';

const db = new PrismaClient();

function stripTags(html: string): string {
  return html.replace(/<[^>]+>/g, ' ');
}
function normalize(text: string): string {
  return stripTags(text)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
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
function overlapStats(a: string, b: string) {
  const A = trigrams(a), B = trigrams(b);
  let inter = 0;
  for (const g of A) if (B.has(g)) inter++;
  const union = A.size + B.size - inter;
  return {
    inter, union, sizeA: A.size, sizeB: B.size,
    jaccard: union ? 100 * inter / union : 0,
    interMin: Math.min(A.size, B.size) ? 100 * inter / Math.min(A.size, B.size) : 0,
  };
}

const TAGS = ['p', 'strong', 'em', 'br', 'blockquote', 'h4', 'ol', 'li', 'span', 'div'];
function htmlBalanced(html: string): boolean {
  for (const t of TAGS) {
    const open = (html.match(new RegExp('<' + t + '(>| )', 'g')) ?? []).length;
    const close = (html.match(new RegExp('</' + t + '>', 'g')) ?? []).length;
    if (t === 'br') continue;
    if (open !== close) return false;
  }
  return true;
}

const REF_RELIGIEUSE = /allah|dieu|coran|sourate|verset|prière|prière|prophète|ramadan|jeûne|mosquée|duʿā|dua|dhikr|islam|m.a.s|bismillah/i;

async function main() {
  const f9 = await db.formationEpisode.findFirst({ where: { formationCode: 'formation-9-enfants-musulmans-9-12', num: 1 } });
  const f10 = await db.formationEpisode.findFirst({ where: { formationCode: 'formation-10-enfants-tout-public-9-12', num: 1 } });

  const raw = JSON.parse(fs.readFileSync('data-source/episodes.json', 'utf8'));
  const f9Src = raw['formation-9-enfants-musulmans-9-12'].N1.eps[0][1];
  const f10Old = raw['formation-10-enfants-tout-public-9-12'].N1.eps[0][1];

  console.log('=== 1. Overlap trigrammes ===');
  const before = overlapStats(f9!.html, f10Old);
  const after = overlapStats(f9!.html, f10!.html);
  console.log(`AVANT (F9 db × ancien F10 « Tom ») : inter=${before.inter} A=${before.sizeA} B=${before.sizeB}`);
  console.log(`   Jaccard = ${before.jaccard.toFixed(2)} %  | inter/min = ${before.interMin.toFixed(2)} %`);
  console.log(`APRÈS (F9 db × F10 db « Théo »)   : inter=${after.inter} A=${after.sizeA} B=${after.sizeB}`);
  console.log(`   Jaccard = ${after.jaccard.toFixed(2)} %  | inter/min = ${after.interMin.toFixed(2)} %`);
  console.log(`Cible < 11 % : ${after.jaccard < 11 ? '✓ ATTEINTE' : '✗ MANQUÉE'} (Jaccard) — ${after.interMin < 11 ? '✓' : '✗'} (inter/min)`);

  console.log('\n=== 2. Longueurs ===');
  const lo = Math.round(f10Old.length * 0.9), hi = Math.round(f10Old.length * 1.1);
  console.log(`avant : ${f10Old.length} c. | après : ${f10!.html.length} c. | tolérance ±10 % = [${lo}–${hi}] → ${f10!.html.length >= lo && f10!.html.length <= hi ? '✓' : '✗'}`);

  console.log('\n=== 3. Pas de troncature ===');
  const tail = f10!.html.trimEnd().slice(-30);
  const okTail = /[.!?”]([\s<]*)$|<\/p>$/.test(f10!.html.trimEnd());
  console.log(`fin actuelle : « …${tail} » → ${okTail ? '✓' : '✗'}`);
  const tailOld = f10Old.trimEnd().slice(-30);
  console.log(`(ancien finissait par : « …${tailOld} »)`);

  console.log('\n=== 4. Html valide ===');
  console.log(`F10 ep1 balises équilibrées : ${htmlBalanced(f10!.html) ? '✓' : '✗'} | F9 ep1 : ${htmlBalanced(f9!.html) ? '✓' : '✗'}`);

  console.log('\n=== 5. Zéro référence religieuse (F10, voie universelle) ===');
  const txtF10 = stripTags(f10!.html);
  const hitsF10 = txtF10.match(new RegExp(REF_RELIGIEUSE, 'gi')) ?? [];
  console.log(`occurrences : ${hitsF10.length} ${hitsF10.length === 0 ? '✓' : '✗ → ' + hitsF10.join(', ')}`);

  console.log('\n=== 6. Langue enfant ===');
  const tu = (txtF10.match(/\btu\b|\bton\b|\bta\b|\btes\b/gi) ?? []).length;
  const vous = (txtF10.match(/\bvous\b|\bvotre\b/gi) ?? []).length;
  console.log(`tutoiement : ${tu} occurrences | vouvoiement : ${vous} ${vous === 0 ? '✓' : '✗ à inspecter'}`);

  console.log('\n=== 7. F9 ep1 intact (byte à byte vs data-source) ===');
  const same = f9!.html === f9Src;
  console.log(`DB ${f9!.html.length} c. vs source ${f9Src.length} c. → ${same ? '✓ IDENTIQUE — aucune écriture' : '✗ DIFFÉRENT'}`);

  console.log('\n=== 8. Objectif pédagogique (comparaison avant/après) ===');
  console.log(`AVANT (Tom)    : ${stripTags(f10Old).slice(0, 320)}`);
  console.log(`APRÈS (Théo)   : ${stripTags(f10!.html).slice(0, 320)}`);
  console.log(`titre DB : « ${f10!.title} » level=${f10!.level} | source : « ${raw['formation-10-enfants-tout-public-9-12'].N1.titre} »`);

  await db.$disconnect();
}
main().catch((e) => { console.error(e); process.exit(1); });
