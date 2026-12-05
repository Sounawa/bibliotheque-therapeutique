/**
 * MISSION TAXONOMIE — consolidation des 111 versets en 14 thèmes navigables.
 *
 * Avant : 74 thèmes (dont 58 à entrée unique) → après : 14 thèmes thérapeutiques cohérents.
 * Chaque verset reçoit son nouveau thème ET un search reconstruit au même format que la
 * majorité du corpus : norm(theme [synonyme] ref french arabic) — minuscules, apostrophes
 * et ponctuation → espaces, accents et harakat arabes conservés.
 *
 * Aucune perte de sens : le regroupement sémantique a été fait verset par verset.
 * Run : bun prisma/audit-fix/taxonomie-versets.ts
 */
import { PrismaClient } from '@prisma/client';

const db = new PrismaClient();

const T = {
  anxiete: 'anxiété et peur',
  tristesse: 'tristesse et patience',
  colere: 'colère et orgueil',
  gratitude: 'gratitude et bienfaisance',
  repentance: 'repentance et pardon',
  confiance: 'confiance et tawakkul',
  epreuve: 'épreuve et endurance',
  argent: 'argent et travail',
  famille: 'famille et couple',
  intention: 'intention et sincérité',
  dhikr: 'mémoire de Dieu (dhikr)',
  sagesse: 'sagesse et connaissance',
  dua: 'invocation et duʿā',
  corps: 'corps et dignité',
};

/** id → [thème, synonyme de recherche optionnel (terme translittéré historique)] */
const MAP: Record<number, [keyof typeof T, string?]> = {
  /* ── anxiété et peur ── */
  4: ['anxiete', 'apaisement'],
  22: ['anxiete'],
  37: ['anxiete', 'détresse'],
  51: ['anxiete'],
  89: ['anxiete'],
  97: ['anxiete'],
  98: ['anxiete', 'waswas'],
  105: ['anxiete'],
  108: ['anxiete', 'sakina'],
  /* ── tristesse et patience ── */
  11: ['tristesse'],
  12: ['tristesse'],
  33: ['tristesse'],
  36: ['tristesse'],
  47: ['tristesse'],
  52: ['tristesse'],
  60: ['tristesse'],
  106: ['tristesse'],
  112: ['tristesse'],
  /* ── colère et orgueil ── */
  10: ['colere'],
  55: ['colere'],
  61: ['colere'],
  73: ['colere'],
  109: ['colere'],
  /* ── gratitude et bienfaisance ── */
  25: ['gratitude'],
  32: ['gratitude'],
  53: ['gratitude'],
  56: ['gratitude'],
  57: ['gratitude'],
  83: ['gratitude'],
  100: ['gratitude'],
  /* ── repentance et pardon ── */
  8: ['repentance'],
  9: ['repentance'],
  20: ['repentance'],
  48: ['repentance', 'istighfar'],
  54: ['repentance'],
  64: ['repentance'],
  67: ['repentance'],
  95: ['repentance'],
  /* ── confiance et tawakkul ── */
  7: ['confiance'],
  34: ['confiance'],
  35: ['confiance'],
  75: ['confiance'],
  110: ['confiance'],
  /* ── épreuve et endurance ── */
  5: ['epreuve'],
  6: ['epreuve'],
  24: ['epreuve'],
  26: ['epreuve'],
  85: ['epreuve'],
  86: ['epreuve'],
  87: ['epreuve'],
  107: ['epreuve'],
  /* ── argent et travail ── */
  28: ['argent'],
  43: ['argent'],
  49: ['argent'],
  66: ['argent'],
  80: ['argent'],
  82: ['argent'],
  84: ['argent'],
  88: ['argent', 'rizq'],
  99: ['argent'],
  /* ── famille et couple ── */
  27: ['famille'],
  90: ['famille'],
  102: ['famille'],
  /* ── intention et sincérité ── */
  18: ['intention', 'fana'],
  19: ['intention'],
  23: ['intention'],
  31: ['intention'],
  42: ['intention'],
  62: ['intention'],
  68: ['intention'],
  72: ['intention'],
  74: ['intention'],
  77: ['intention'],
  78: ['intention'],
  79: ['intention'],
  81: ['intention'],
  96: ['intention'],
  /* ── mémoire de Dieu (dhikr) ── */
  13: ['dhikr'],
  14: ['dhikr'],
  21: ['dhikr'],
  30: ['dhikr'],
  44: ['dhikr'],
  45: ['dhikr'],
  50: ['dhikr'],
  63: ['dhikr'],
  65: ['dhikr'],
  93: ['dhikr', 'tadabbur'],
  /* ── sagesse et connaissance ── */
  2: ['sagesse'],
  3: ['sagesse'],
  40: ['sagesse'],
  41: ['sagesse'],
  69: ['sagesse'],
  70: ['sagesse'],
  71: ['sagesse'],
  76: ['sagesse'],
  94: ['sagesse'],
  /* ── invocation et duʿā ── */
  1: ['dua'],
  15: ['dua', 'parole'],
  16: ['dua'],
  29: ['dua'],
  46: ['dua'],
  58: ['dua'],
  111: ['dua'],
  /* ── corps et dignité ── */
  17: ['corps'],
  38: ['corps'],
  39: ['corps'],
  91: ['corps'],
  92: ['corps'],
  101: ['corps'],
  103: ['corps'],
  104: ['corps'],
};

/** Même normalisation que la majorité du corpus : minuscules, apostrophes/ponctuation → espaces,
 *  accents français et harakat arabes conservés (précédent : versets 1-80 et fix-batch3 id 58). */
function norm(s: string): string {
  return s
    .toLowerCase()
    .replace(/[’'`]/g, ' ')
    .replace(/[^\p{L}\p{N}\p{M}\s]+/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

async function main() {
  const versets = await db.verset.findMany();
  console.log(`Versets en base : ${versets.length}`);

  /* ── contrôle de couverture avant écriture ── */
  const missing = versets.filter((v) => !MAP[v.id]).map((v) => v.id);
  if (missing.length) {
    console.error('✗ versets sans cible taxonomique :', missing.join(', '));
    process.exit(1);
  }

  let updated = 0;
  for (const v of versets) {
    const [key, synonym] = MAP[v.id];
    const theme = T[key];
    const pieces = [theme];
    if (synonym) pieces.push(synonym);
    pieces.push(v.ref, v.french, v.arabic);
    await db.verset.update({
      where: { id: v.id },
      data: { theme, search: norm(pieces.join(' ')) },
    });
    updated++;
  }
  console.log(`✓ ${updated} versets mis à jour (thème + search)`);
}
main();
