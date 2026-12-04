/**
 * Fix protocole A : la liste des trois signaux d'arrêt est citée
 * (« Il lit la liste, marque d'une croix les signaux qui le décrivent »)
 * mais elle est donnée plus haut dans la phase sans renvoi explicite.
 * → Renvoi explicite + rappel condensé de la liste à l'endroit exact.
 * Vérifie aussi tous les autres protocoles : références implicites
 * (« la liste », « l'échelle », « la fiche ») sans définition dans le même protocole.
 */
import { PrismaClient } from '@prisma/client';

const db = new PrismaClient();

const RAPPEL_LISTE =
  'Il lit la liste des trois signaux d\u2019arrêt affichée devant lui — ' +
  '<strong>moiteurs ou froid des mains</strong> ; <strong>souffle qui raccourcit et monte haut</strong> ; ' +
  '<strong>bruit blanc qui éloigne les voix</strong> — et marque d\u2019une croix devant ceux qui le décrivent, s\u2019installe.';

async function main() {
  const a = await db.protocole.findUnique({ where: { id: 'A' } });
  if (!a) throw new Error('Protocole A introuvable');
  const phases = JSON.parse(a.deroule || '[]');
  let fixed = false;
  for (const p of phases) {
    if (typeof p.corps === 'string' && p.corps.includes('lit la liste')) {
      p.corps = p.corps.replace(
        /Il lit la liste, marque d&#39;une croix les signaux qui le décrivent, s&#39;installe\./,
        RAPPEL_LISTE
      );
      p.corps = p.corps.replace(
        /Il lit la liste, marque d'une croix les signaux qui le décrivent, s'installe\./,
        RAPPEL_LISTE
      );
      fixed = true;
    }
  }
  if (fixed) {
    const search = (a.nom + ' ' + JSON.stringify(phases)).toLowerCase().replace(/<[^>]+>/g, ' ');
    await db.protocole.update({
      where: { id: 'A' },
      data: { deroule: JSON.stringify(phases), search },
    });
    console.log('Protocole A corrigé : liste rappelée à l\u2019endroit de la lecture.');
  } else {
    console.log('Protocole A : motif non trouvé (déjà corrigé ?)');
  }

  /* ── Audit des références implicites dans tous les déroulés ── */
  const protos = await db.protocole.findMany({ select: { id: true, nom: true, deroule: true } });
  const patterns = ['la liste', 'l\u2019échelle', "l'échelle", 'la fiche', 'la carte', 'le tableau'];
  const suspectReport: string[] = [];
  for (const p of protos) {
    if (!p.deroule || p.deroule === '[]') continue;
    let full = '';
    try {
      full = JSON.parse(p.deroule).map((x: { corps?: string }) => x.corps || '').join('\n');
    } catch {
      continue;
    }
    const plain = full.replace(/<[^>]+>/g, ' ');
    for (const pat of patterns) {
      const re = new RegExp(pat.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
      const matches = plain.match(re) || [];
      if (matches.length > 0) {
        // Contexte de chaque occurrence
        let idx = 0;
        for (const _m of matches) {
          const pos = plain.toLowerCase().indexOf(pat.toLowerCase(), idx);
          if (pos < 0) break;
          const ctx = plain.slice(Math.max(0, pos - 90), pos + 60);
          // Heuristique : la référence est "définie localement" si à ±120 chars on trouve
          // un signe de définition (deux-points, « trois », « quatre », « écrite », items)
          const near = plain.slice(Math.max(0, pos - 160), pos + 160);
          const defined =
            /[:：]/.test(near) ||
            /(trois|quatre|cinq|signaux|lignes|croix|1 ?à ?10|1 à 10|échelle de|notée|écrite|posée|sur la table|distribuée|imprimée|remise)/i.test(near);
          if (!defined) {
            suspectReport.push(`${p.id} (« ${p.nom.slice(0, 48)} ») → « …${ctx.replace(/\s+/g, ' ')}… »`);
          }
          idx = pos + pat.length;
        }
      }
    }
  }
  if (suspectReport.length) {
    console.log('\n=== RÉFÉRENCES IMPLICITES À VÉRIFIER (' + suspectReport.length + ') ===');
    for (const r of suspectReport.slice(0, 40)) console.log('•', r);
  } else {
    console.log('\nAucune référence implicite flottante détectée dans les déroulés.');
  }
  await db.$disconnect();
}

main();
