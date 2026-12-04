/**
 * FIXES BATCH 1 — erreurs religieuses, doublons, audiences, titres (audit global).
 * 1. ALCH-C4 : verset 9:40 attribué à Moïse → scène correcte de la mer avec 26:62
 * 2. ALCH-A-Q : ref (73:8) → (17:79) pour « veillée volontaire… position louée »
 * 3. Supprime le doublon religieux de F3 (id formation-3-tout-public-n2-03)
 * 4. Supprime les 8 stubs F8 (ids formation-8-parents-tout-public-7-11-n1-0X)
 * 5. Série D d'Alchimie (D1-D8) : audience enfants → adultes (contenu adulte avéré)
 * 6. Resynchronise TOUS les JSON Formation.levels avec les titres DB réels
 */
import { PrismaClient } from '@prisma/client';

const db = new PrismaClient();

function norm(s: string): string {
  return s.replace(/<[^>]+>/g, ' ').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

async function main() {
  /* ── 1. ALCH-C4 : Moïse + 9:40 → 26:62 ───────────────────────── */
  const c4 = await db.podcastEpisode.findFirst({ where: { code: 'C4' } });
  if (c4) {
    const oldBlock =
      '<blockquote>« Il dit : N’aie pas de peur — Allah est avec nous. » (9:40)</blockquote>';
    const newBlock =
      '<blockquote>« Il dit : Jamais ! Mon Seigneur est avec moi : Il me guidera. » (26:62)</blockquote>';
    let s = c4.script;
    let changed = false;
    if (s.includes(oldBlock)) {
      s = s.replace(oldBlock, newBlock);
      changed = true;
    } else {
      // variantes d'apostrophes
      const alt = /<blockquote>« Il dit : N.aie pas de peur — Allah est avec nous\. » \(9:40\)<\/blockquote>/;
      if (alt.test(s)) { s = s.replace(alt, newBlock); changed = true; }
    }
    if (changed) {
      s = s.replace(/9:40/g, '26:62');
      const search = norm(c4.title + ' ' + s);
      await db.podcastEpisode.update({ where: { id: c4.id }, data: { script: s, search } });
      console.log('✓ C4 corrigé : 9:40 (grotte) → 26:62 (mer, Moïse).');
    } else console.log('⚠ C4 : motif 9:40 non trouvé — vérifier manuellement');
  }

  /* ── 2. ALCH-A-Q : 73:8 → 17:79 ──────────────────────────────── */
  const aq = await db.podcastEpisode.findFirst({ where: { code: 'A-Q' } });
  if (aq) {
    let s = aq.script;
    const before = (s.match(/\(73:8\)/g) || []).length;
    if (before > 0) {
      s = s.replace(/\(73:8\)/g, '(17:79)');
      const search = norm(aq.title + ' ' + s);
      await db.podcastEpisode.update({ where: { id: aq.id }, data: { script: s, search } });
      console.log(`✓ A-Q corrigé : ${before}× (73:8) → (17:79).`);
    } else console.log('⚠ A-Q : (73:8) non trouvé');
  }

  /* ── 3. Suppression doublon religieux F3 ─────────────────────── */
  const f3dup = await db.formationEpisode.findUnique({ where: { id: 'formation-3-tout-public-n2-03' } });
  if (f3dup) {
    await db.formationEpisode.delete({ where: { id: 'formation-3-tout-public-n2-03' } });
    console.log('✓ F3 : doublon religieux universel supprimé (formation-3-tout-public-n2-03).');
  } else console.log('• F3 doublon déjà absent');

  /* ── 4. Suppression des 8 stubs F8 ───────────────────────────── */
  const stubIds: string[] = [];
  for (let i = 1; i <= 8; i++) stubIds.push(`formation-8-parents-tout-public-7-11-n1-0${i}`);
  const stubs = await db.formationEpisode.findMany({ where: { id: { in: stubIds } } });
  if (stubs.length) {
    await db.formationEpisode.deleteMany({ where: { id: { in: stubIds } } });
    console.log(`✓ F8 : ${stubs.length} stubs supprimés.`);
  } else console.log('• F8 stubs déjà absents');

  /* ── 5. Série D Alchimie : enfants → adultes ─────────────────── */
  const alch = await db.podcastShow.findFirst({ where: { slug: { contains: 'alchimie' } } });
  const dEps = await db.podcastEpisode.findMany({ where: { showId: alch.id, audience: 'enfants' } });
  let dFixed = 0;
  for (const e of dEps) {
    if (e.code.startsWith('D')) {
      await db.podcastEpisode.update({ where: { id: e.id }, data: { audience: 'adultes' } });
      dFixed++;
    }
  }
  console.log(`✓ Alchimie série D : ${dFixed} épisodes retagés enfants → adultes.`);

  /* ── 6. Resync JSON Formation.levels avec titres DB ──────────── */
  const formations = await db.formation.findMany();
  for (const f of formations) {
    let levels: { id: string; titre: string; episodes: string[] }[];
    try { levels = JSON.parse(f.levels); } catch { continue; }
    const eps = await db.formationEpisode.findMany({ where: { formationCode: f.code } });
    const byKey = new Map<string, string>(); // "level|num" → "NN titre"
    for (const e of eps) {
      const nn = String(e.num).padStart(2, '0');
      byKey.set(`${e.level}|${e.num}`, `${nn} ${e.title}`);
    }
    let touched = 0;
    for (const l of levels) {
      l.episodes = l.episodes.map((t) => {
        const m = t.match(/^(\d+)\s/);
        if (!m) return t;
        const num = parseInt(m[1], 10);
        const real = byKey.get(`${l.id}|${num}`);
        if (real && real !== t) touched++;
        return real || t;
      });
    }
    if (touched > 0) {
      await db.formation.update({ where: { code: f.code }, data: { levels: JSON.stringify(levels) } });
      console.log(`✓ ${f.code} : ${touched} titres du JSON levels resynchronisés sur la DB.`);
    }
  }

  /* ── Vérification finale ─────────────────────────────────────── */
  const f3 = await db.formationEpisode.count({ where: { formationCode: 'formation-3-tout-public' } });
  const f8 = await db.formationEpisode.count({ where: { formationCode: 'formation-8-parents-tout-public-7-11' } });
  console.log(`\nComptes finaux : F3 = ${f3} épisodes · F8 = ${f8} épisodes`);
  const c4b = await db.podcastEpisode.findFirst({ where: { code: 'C4' } });
  console.log('C4 contient 26:62 ?', c4b.script.includes('26:62'), '| contient encore 9:40 ?', c4b.script.includes('9:40'));
  await db.$disconnect();
}

main();
