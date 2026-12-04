/**
 * TASK 6-b — Vérification Mission 1 : les 16 phrases de nomination TCC.
 * 1. Chaque sentinelle présente dans la séance visée (num + voie).
 * 2. Contexte ±350 c. autour de la phrase insérée (lecture du flux).
 * 3. search recalculé = un des 4 modèle d'origine (A/B/C/E) avec le html ACTUEL.
 * 4. Équilibre des balises html pour les 48 séances.
 * 5. Comptage par mécanisme (verbatim + famille défusion).
 *
 * Run : bun prisma/audit-fix/task-6b/verify-tcc.ts
 */
import { PrismaClient } from '@prisma/client';

const db = new PrismaClient();

const SENTINELS: { num: number; voie: string; sentinel: string; mec: string }[] = [
  /* restructuration cognitive (6) */
  { num: 9,  voie: 'musulman',  mec: 'restructuration', sentinel: 'auto-enregistrement — noter sans juger, pour que la faute écrite redevienne' },
  { num: 9,  voie: 'universel', mec: 'restructuration', sentinel: 'auto-enregistrement — noter sans juger, c\'est déjà donner une prise' },
  { num: 14, voie: 'universel', mec: 'restructuration', sentinel: 'les thérapies cognitives appellent cela restructuration' },
  { num: 16, voie: 'universel', mec: 'restructuration', sentinel: 's\'appelle restructuration cognitive' },
  { num: 17, voie: 'universel', mec: 'restructuration', sentinel: 'restructuration cognitive classique' },
  { num: 24, voie: 'musulman',  mec: 'restructuration', sentinel: 'restructuration cognitive : une accusation sans preuve' },
  /* exposition graduée (3) */
  { num: 19, voie: 'universel', mec: 'exposition', sentinel: 'c\'est l\'exposition graduée telle que les thérapies' },
  { num: 19, voie: 'musulman',  mec: 'exposition', sentinel: 'le sommet attend ses trois jours vérifiés' },
  { num: 13, voie: 'universel', mec: 'exposition', sentinel: 'les thérapies appellent cela exposition graduée' },
  /* activation comportementale (3) */
  { num: 15, voie: 'universel', mec: 'activation', sentinel: 'Ces paliers portent un nom : activation comportementale' },
  { num: 15, voie: 'musulman',  mec: 'activation', sentinel: 'Les thérapeutes nomment cela activation comportementale' },
  { num: 22, voie: 'universel', mec: 'activation', sentinel: 'est de l\'activation comportementale : le geste rend ses sources' },
  /* pleine conscience / défusion (4) */
  { num: 7,  voie: 'universel', mec: 'pleine conscience', sentinel: 'les thérapies de pleine conscience appellent cela défusion' },
  { num: 14, voie: 'musulman',  mec: 'pleine conscience', sentinel: 'les praticiens appellent cela défusion' },
  { num: 21, voie: 'universel', mec: 'pleine conscience', sentinel: 'c\'est la défusion : l\'envie devient une sensation' },
  { num: 10, voie: 'musulman',  mec: 'pleine conscience', sentinel: 'voilà la pleine conscience au travail' },
  /* complément task-6b : nomination verbatim dans la contemplation (At-Tafakkur) */
  { num: 7,  voie: 'musulman',  mec: 'pleine conscience', sentinel: 'c\'est la pleine conscience dans sa forme la plus simple' },
];

/** Formules search d'origine (réimplémentées depuis les scripts d'enrichissement) */
const buildSearchA = (meta: string, titre: string, html: string) =>
  (meta + titre + html).toLowerCase().replace(/<[^>]+>/g, ' ');
const normB = (s: string) =>
  s.replace(/<[^>]+>/g, ' ')
    .replace(/&#x27;|&#39;|&quot;|&amp;/g, ' ')
    .toLowerCase()
    .replace(/['’]/g, ' ')
    .replace(/[^a-zà-öø-ÿ0-9]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
const metaLineOf = (html: string) => {
  const m = html.match(/<div class="meta">([\s\S]*?)<\/div>/);
  return m ? m[1] : '';
};
const buildSearchB = (meta: string, titre: string, html: string) =>
  normB(metaLineOf(html) + ' ' + titre + ' ' + html);
const buildSearchC = (meta: string, titre: string, html: string) =>
  normB(meta + ' ' + titre + ' ' + html);
const buildSearchE = (meta: string, titre: string, html: string, arabe: string) =>
  (meta + ' ' + titre + ' ' + html + ' ' + arabe)
    .replace(/<[^>]+>/g, ' ')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

const TAGS = ['div', 'p', 'strong', 'em', 'br', 'blockquote', 'h4', 'ol', 'li', 'span'];
function htmlBalanced(html: string): boolean {
  for (const t of TAGS) {
    const open = (html.match(new RegExp('<' + t + '(>| )', 'g')) ?? []).length;
    const close = (html.match(new RegExp('</' + t + '>', 'g')) ?? []).length;
    if (t === 'br') continue;
    if (open !== close) return false;
  }
  return true;
}

async function main() {
  const all = await db.seance.findMany();
  console.log('=== 1. Équilibre html des 48 séances ===');
  let bal = 0;
  for (const s of all) if (htmlBalanced(s.html)) bal++;
  console.log(`${bal}/48 séances à balises équilibrées`);

  console.log('\n=== 2. Les 17 sentinelles TCC (16 initiales + complément s7M) ===');
  let ok = 0;
  for (const e of SENTINELS) {
    const s = all.find((x) => x.num === e.num && x.voie === e.voie);
    if (!s) { console.log(`✗ s${e.num} ${e.voie} introuvable`); continue; }
    const present = s.html.includes(e.sentinel);
    const searchOk =
      s.search === buildSearchA(s.meta, s.titre, s.html) ||
      s.search === buildSearchB(s.meta, s.titre, s.html) ||
      s.search === buildSearchC(s.meta, s.titre, s.html) ||
      s.search === buildSearchE(s.meta, s.titre, s.html, s.arabe);
    const idx = present ? s.html.indexOf(e.sentinel) : -1;
    const ctx = idx >= 0
      ? s.html.slice(Math.max(0, idx - 260), idx + e.sentinel.length + 160).replace(/\s+/g, ' ')
      : '';
    console.log(`\n[${present ? '✓' : '✗'}] s${e.num} ${e.voie} (${e.mec}) — search ${searchOk ? '✓' : '✗ DÉSYNCHRONISÉ'}`);
    if (ctx) console.log(`    …${ctx}…`);
    if (present && searchOk) ok++;
  }
  console.log(`\n→ ${ok}/${SENTINELS.length} sentinelles présentes + search synchronisé`);

  console.log('\n=== 3. Comptage verbatim par mécanisme (48 séances) ===');
  const count = (re: RegExp) => all.filter((s) => re.test(s.html)).length;
  const listBy = (re: RegExp) => all.filter((s) => re.test(s.html)).map((s) => `s${s.num}${s.voie === 'musulman' ? 'M' : 'U'}`).join(', ');
  console.log(`restructuration (verbatim) : ${count(/restructuration/i)} → ${listBy(/restructuration/i)}`);
  console.log(`exposition (verbatim)      : ${count(/exposition/i)} → ${listBy(/exposition/i)}`);
  console.log(`activation (verbatim)      : ${count(/activation/i)} → ${listBy(/activation/i)}`);
  console.log(`pleine conscience verbatim : ${count(/pleine conscience/i)} → ${listBy(/pleine conscience/i)}`);
  console.log(`défusion (famille PC)      : ${count(/défusion/i)} → ${listBy(/défusion/i)}`);
  console.log(`famille PC (les deux)      : ${count(/pleine conscience|défusion/i)} → ${listBy(/pleine conscience|défusion/i)}`);
  await db.$disconnect();
}

main().catch((e) => { console.error(e); process.exit(1); });
