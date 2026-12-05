/**
 * MISSION TCC — nomination des mécanismes déjà présents dans les séances.
 *
 * 16 séances touchées (10 universelles, 6 musulmanes) : une à deux phrases insérées
 * au fil du texte existant, là où le mécanisme est déjà décrit sans être nommé.
 * Aucun titre, horaire, protocole relié, paire ni structure html modifié.
 * search recalculé avec la formule d'origine détectée pour chaque séance.
 *
 * Run : bun prisma/audit-fix/tcc-seances.ts
 */
import { PrismaClient } from '@prisma/client';

const db = new PrismaClient();

const EDITS: { num: number; voie: string; anchor: string; insert: string; sentinel: string }[] = [
  /* ── restructuration cognitive (6) ── */
  {
    num: 9, voie: 'musulman',
    anchor: 'puis la faute récurrente nommée, son nom seulement. Puis dhikr',
    insert: ' Cette comptabilité a un nom dans les thérapies cognitives : l\'auto-enregistrement — noter sans juger, pour que la faute écrite redevienne une donnée ; et une donnée, ça se corrige. Puis dhikr',
    sentinel: 'auto-enregistrement — noter sans juger, pour que la faute écrite redevienne',
  },
  {
    num: 9, voie: 'universel',
    anchor: 'puis la faute récurrente nommée, son nom seulement. Puis la respiration',
    insert: ' Cette carte de trois lignes porte un nom dans les thérapies cognitives : l\'auto-enregistrement — noter sans juger, c\'est déjà donner une prise au changement. Puis la respiration',
    sentinel: 'l\'auto-enregistrement — noter sans juger, c\'est déjà donner une prise',
  },
  {
    num: 14, voie: 'universel',
    anchor: 'probabilité sur dix, gravité réelle, date de vérification. Si le client',
    insert: 'probabilité sur dix, gravité réelle, date de vérification. La crainte confrontée à une probabilité et à une date — les thérapies cognitives appellent cela restructuration : la prophétie redevient une mesure à vérifier dimanche. Si le client',
    sentinel: 'les thérapies cognitives appellent cela restructuration',
  },
  {
    num: 16, voie: 'universel',
    anchor: 'devient « il a coupé ma phrase deux fois ».',
    insert: 'devient « il a coupé ma phrase deux fois ». Cette opération — décoller le fait de l\'interprétation — s\'appelle restructuration cognitive : la phrase reformulée en actes vérifiables arrête de relancer la colère.',
    sentinel: 's\'appelle restructuration cognitive',
  },
  {
    num: 17, voie: 'universel',
    anchor: 'citée mot pour mot entre guillemets. L\'ancrage',
    insert: 'citées mot pour mot entre guillemets. Cette feuille à deux colonnes est une restructuration cognitive classique : la pensée écrite mot pour mot, puis confrontée à des faits datés — elle plaide beaucoup moins fort. L\'ancrage',
    sentinel: 'restructuration cognitive classique',
  },
  {
    num: 24, voie: 'musulman',
    anchor: 'la ligne se barre d\'un trait et se note, datée. Au carnet',
    insert: 'la ligne se barre d\'un trait et se note, datée. Vérifier la phrase comme on vérifie un récit — source, date, preuve — la honte subit ici une restructuration cognitive : une accusation sans preuve ne passe plus au registre. Au carnet',
    sentinel: 'restructuration cognitive : une accusation sans preuve',
  },
  /* ── exposition graduée (3) ── */
  {
    num: 19, voie: 'universel',
    anchor: 'dont la première se franchit dans la séance même, sous les yeux du praticien. Objectif',
    insert: 'dont la première se franchit dans la séance même, sous les yeux du praticien. L\'échelle à cinq marches, c\'est l\'exposition graduée telle que les thérapies comportementales la pratiquent : approcher la peur par paliers mesurés, jamais d\'un bloc — le corps apprend en descendant, pas en discutant. Objectif',
    sentinel: 'c\'est l\'exposition graduée telle que les thérapies',
  },
  {
    num: 19, voie: 'musulman',
    anchor: 'comme le créneau stabilise avant l\'averse. »',
    insert: 'comme le créneau stabilise avant l\'averse. » C\'est l\'exposition graduée : la marche la plus basse d\'abord, répétée, mesurée — le sommet attend ses trois jours vérifiés.',
    sentinel: 'le sommet attend ses trois jours vérifiés',
  },
  {
    num: 13, voie: 'universel',
    anchor: 'des fragments de mémoire, quand l\'amarrage tient. Objectif',
    insert: 'des fragments de mémoire, quand l\'amarrage tient. Ces fragments, jamais le récit entier d\'un coup — les thérapies appellent cela exposition graduée : la mémoire s\'approche par doses, toujours depuis un port qui tient. Objectif',
    sentinel: 'les thérapies appellent cela exposition graduée',
  },
  /* ── activation comportementale (3) ── */
  {
    num: 15, voie: 'universel',
    anchor: 'au suivant, jamais au-delà. L\'ancrage',
    insert: 'au suivant, jamais au-delà. Ces paliers portent un nom : activation comportementale — l\'action passe avant l\'envie, et l\'envie revient en marchant. L\'ancrage',
    sentinel: 'Ces paliers portent un nom : activation comportementale',
  },
  {
    num: 15, voie: 'musulman',
    anchor: 'la formule l\'ouvre. Au carnet',
    insert: 'la formule l\'ouvre. Les thérapeutes nomment cela activation comportementale : dans la nuit de la dépression, le geste part avant l\'envie — l\'aube suit le pas, jamais l\'inverse. Au carnet',
    sentinel: 'Les thérapeutes nomment cela activation comportementale',
  },
  {
    num: 22, voie: 'universel',
    anchor: 'à partir de lundi ». L\'ancrage',
    insert: 'à partir de lundi ». Remplir la colonne entretenir chaque jour est de l\'activation comportementale : le geste rend ses sources au feu, et l\'envie finit par le suivre. L\'ancrage',
    sentinel: 'est de l\'activation comportementale : le geste rend ses sources',
  },
  /* ── pleine conscience / défusion (4) ── */
  {
    num: 7, voie: 'universel',
    anchor: 'l\'ennui noté passe, l\'ennui combattu reste.',
    insert: 'l\'ennui noté passe, l\'ennui combattu reste. Noter et laisser passer sans suivre — les thérapies de pleine conscience appellent cela défusion : la pensée reste une chose qui passe, pas un ordre.',
    sentinel: 'les thérapies de pleine conscience appellent cela défusion',
  },
  {
    num: 14, voie: 'musulman',
    anchor: 'on la nomme, elle repart avec l\'expiration suivante.',
    insert: 'on la nomme, elle repart avec l\'expiration suivante. La nommer sans la suivre — les praticiens appellent cela défusion : l\'inquiétude redevient une pensée qui traverse, et le souffle décide de la suite.',
    sentinel: 'les praticiens appellent cela défusion',
  },
  {
    num: 21, voie: 'universel',
    anchor: 'une redescente horodatée vaut un plan.',
    insert: 'une redescente horodatée vaut un plan. Observer la vague au lieu de lui obéir, c\'est la défusion : l\'envie devient une sensation qui culmine et redescend — elle n\'a plus la voix au chapitre.',
    sentinel: 'c\'est la défusion : l\'envie devient une sensation',
  },
  {
    num: 10, voie: 'musulman',
    anchor: 'on la note : un attachement qui se montre.',
    insert: 'on la note : un attachement qui se montre. L\'envie notée sans être suivie — voilà la pleine conscience au travail : l\'attachement se desserre au moment où on le regarde, pas en y courant.',
    sentinel: 'voilà la pleine conscience au travail',
  },
];

/** Formule A (fix-seances-enrich.ts) : (meta + titre + html).lower + balises → espaces */
const buildSearchA = (meta: string, titre: string, html: string) =>
  (meta + titre + html).toLowerCase().replace(/<[^>]+>/g, ' ');

/** Formule B (fix-seances-uni.js) : metaLine + titre + html, normalisation stricte */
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

/** Formule C (fix-seances-plaies-musulmanes.js) : norm stricte sur meta + titre + html */
const buildSearchC = (meta: string, titre: string, html: string) =>
  normB(meta + ' ' + titre + ' ' + html);

/** Formule E (17M/19M) : meta + titre + html + arabe, balises → espaces, minuscules,
 *  accents décomposés, ponctuation et double espaces conservés (pas de collapse) */
const buildSearchE = (meta: string, titre: string, html: string, arabe: string) =>
  (meta + ' ' + titre + ' ' + html + ' ' + arabe)
    .replace(/<[^>]+>/g, ' ')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

/* Validation html : équilibre des balises ouvertes/fermées */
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
  let done = 0, skipped = 0, errors = 0;
  for (const e of EDITS) {
    const s = await db.seance.findFirst({ where: { num: e.num, voie: e.voie } });
    if (!s) { console.log(`✗ séance ${e.num} ${e.voie} introuvable`); errors++; continue; }

    /* idempotence : déjà insérée ? (sentinelle = texte nouveau uniquement) */
    if (s.html.includes(e.sentinel)) { console.log(`= s${e.num} ${e.voie} déjà traitée — skip`); skipped++; continue; }

    /* ancres uniques ? */
    const hits = s.html.split(e.anchor).length - 1;
    if (hits !== 1) { console.log(`✗ s${e.num} ${e.voie} : ancre ${hits === 0 ? 'INTROUVABLE' : 'x' + hits} — « ${e.anchor.slice(0, 50)}… »`); errors++; continue; }

    /* détection de la formule search d'origine */
    const matchesA = s.search === buildSearchA(s.meta, s.titre, s.html);
    const matchesB = s.search === buildSearchB(s.meta, s.titre, s.html);
    const matchesC = s.search === buildSearchC(s.meta, s.titre, s.html);
    const matchesE = s.search === buildSearchE(s.meta, s.titre, s.html, s.arabe);
    if (!matchesA && !matchesB && !matchesC && !matchesE) { console.log(`✗ s${e.num} ${e.voie} : formule search inconnue — stop, rien modifié`); errors++; continue; }

    const html = s.html.replace(e.anchor, e.insert);
    if (!htmlBalanced(html)) { console.log(`✗ s${e.num} ${e.voie} : html déséquilibré — stop`); errors++; continue; }
    const search = matchesA ? buildSearchA(s.meta, s.titre, html)
      : matchesB ? buildSearchB(s.meta, s.titre, html)
      : matchesC ? buildSearchC(s.meta, s.titre, html)
      : buildSearchE(s.meta, s.titre, html, s.arabe);
    await db.seance.update({ where: { id: s.id }, data: { html, search } });
    console.log(`✓ s${e.num} ${e.voie} +${e.insert.length - e.anchor.length} c. (search ${matchesA ? 'A' : matchesB ? 'B' : matchesC ? 'C' : 'E'})`);
    done++;
  }
  console.log(`\nTerminé : ${done} modifiées, ${skipped} déjà traitées, ${errors} erreurs`);
  await db.$disconnect();
}
main();
