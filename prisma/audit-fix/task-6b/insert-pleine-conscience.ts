/**
 * TASK 6-b — Mission 1, complément : nomination verbatim de « pleine conscience »
 * dans la séance 7 musulmane (At-Tafakkur — La Contemplation).
 *
 * Pourquoi ici : la phase « Contemplation guidée devant la fenêtre » décrit déjà le
 * mécanisme (une seule chose vivante sous les yeux, l'esprit qui reste à la même
 * adresse) sans le nommer ; le verset du moment (Ali 'Imran 3:190-191 — évoquer
 * Allah debout, assis et couchés) permet de relier le mécanisme à la voie, comme
 * demandé pour les séances musulmanes.
 *
 * Une seule phrase insérée, dans le flux existant. Idempotence par sentinelle,
 * ancre unique exigée, formule search d'origine détectée (A/B/C/E) et recalculée,
 * équilibre html vérifié avant écriture. Ni titre, ni déroulé, ni timing modifiés.
 *
 * Run : bun prisma/audit-fix/task-6b/insert-pleine-conscience.ts
 */
import { PrismaClient } from '@prisma/client';

const db = new PrismaClient();

const NUM = 7;
const VOIE = 'musulman';
const ANCHOR = 'la surprise dicte le rythme. Si la description tourne au catalogue';
const INSERT =
  'la surprise dicte le rythme. Le regard posé sur une chose vivante, l\'esprit à la même adresse — c\'est la pleine conscience dans sa forme la plus simple, celle que le verset décrit déjà : évoquer Allah debout, assis et couchés. Si la description tourne au catalogue';
const SENTINEL = 'c\'est la pleine conscience dans sa forme la plus simple';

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

/** Formule E (17M/19M) : meta + titre + html + arabe, accents décomposés, sans collapse */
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
  const s = await db.seance.findFirst({ where: { num: NUM, voie: VOIE } });
  if (!s) { console.error(`✗ séance ${NUM} ${VOIE} introuvable`); process.exit(1); }

  /* idempotence */
  if (s.html.includes(SENTINEL)) {
    console.log(`= s${NUM} ${VOIE} déjà traitée — rien à faire`);
    await db.$disconnect();
    return;
  }

  /* ancre unique exigée */
  const hits = s.html.split(ANCHOR).length - 1;
  if (hits !== 1) {
    console.error(`✗ ancre ${hits === 0 ? 'INTROUVABLE' : '×' + hits} — rien modifié`);
    process.exit(1);
  }

  /* détection de la formule search d'origine */
  const matchesA = s.search === buildSearchA(s.meta, s.titre, s.html);
  const matchesB = s.search === buildSearchB(s.meta, s.titre, s.html);
  const matchesC = s.search === buildSearchC(s.meta, s.titre, s.html);
  const matchesE = s.search === buildSearchE(s.meta, s.titre, s.html, s.arabe);
  if (!matchesA && !matchesB && !matchesC && !matchesE) {
    console.error('✗ formule search inconnue — stop, rien modifié');
    process.exit(1);
  }

  const html = s.html.replace(ANCHOR, INSERT);
  if (!htmlBalanced(html)) { console.error('✗ html déséquilibré — stop'); process.exit(1); }
  const search = matchesA ? buildSearchA(s.meta, s.titre, html)
    : matchesB ? buildSearchB(s.meta, s.titre, html)
    : matchesC ? buildSearchC(s.meta, s.titre, html)
    : buildSearchE(s.meta, s.titre, html, s.arabe);

  await db.seance.update({ where: { id: s.id }, data: { html, search } });
  console.log(`✓ s${NUM} ${VOIE} (${s.titre}) : +${INSERT.length - ANCHOR.length} c. (search formule ${matchesA ? 'A' : matchesB ? 'B' : matchesC ? 'C' : 'E'})`);
  console.log(`  phrase insérée : « Le regard posé sur une chose vivante, l'esprit à la même adresse — c'est la pleine conscience dans sa forme la plus simple, celle que le verset décrit déjà : évoquer Allah debout, assis et couchés. »`);
  await db.$disconnect();
}
main().catch((e) => { console.error(e); process.exit(1); });
