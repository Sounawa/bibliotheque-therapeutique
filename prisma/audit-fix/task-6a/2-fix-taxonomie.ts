/**
 * TASK 6-a — Étape 2 : CORRECTION (thème + search) des 111 versets. IDEMPOTENT.
 *
 * 1. TAXONOMIE FINALE — 14 thèmes thérapeutiques (revue verset par verset du corpus réel,
 *    sans forçage) :
 *      anxiété et peur · tristesse et patience · colère et orgueil · gratitude et bienfaisance ·
 *      repentance et pardon · confiance et tawakkul · épreuve et endurance · argent et travail ·
 *      famille et couple · intention et sincérité · mémoire de Dieu (dhikr) ·
 *      sagesse et connaissance · invocation et duʿā · corps et dignité
 *
 * 2. SEARCH — reconstruit avec la MÊME normalisation que scripts/seed.ts (construction d'origine
 *    des versets : minuscules, harakat/tatweel arabes supprimés, أإآ→ا, ىي→ي, ۀ→ه, HTML strip,
 *    ponctuation → espaces, slice 4000). Ordre des pièces : theme [synonyme] ref french arabic
 *    (thème en tête, conformément au format en base).
 *    Correction fonctionnelle apportée : la version antérieure conservait les harakat → une
 *    requête arabe sans harakat (ex. « بسم الله ») ne trouvait AUCUN verset via /api/search
 *    (LIKE contains). Avec la norme du seed, l'arabe vocalisé et l'arabe nu matchent.
 *
 * 3. SYNONYMES de recherche (translittérations thérapeutiques) conservés + « dua » (forme ASCII
 *    de duʿā) ajouté aux versets d'invocation : enrichissent le recall sans toucher à `theme`.
 *
 * Ne modifie QUE la table Verset. Ré-exécutable sans effet (écriture uniquement si diff).
 * Run : bun prisma/audit-fix/task-6a/2-fix-taxonomie.ts
 */
import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

/* ── Taxonomie finale : 14 thèmes ── */
const T = {
  anxiete: "anxiété et peur",
  tristesse: "tristesse et patience",
  colere: "colère et orgueil",
  gratitude: "gratitude et bienfaisance",
  repentance: "repentance et pardon",
  confiance: "confiance et tawakkul",
  epreuve: "épreuve et endurance",
  argent: "argent et travail",
  famille: "famille et couple",
  intention: "intention et sincérité",
  dhikr: "mémoire de Dieu (dhikr)",
  sagesse: "sagesse et connaissance",
  invocation: "invocation et duʿā",
  corps: "corps et dignité",
} as const;

/** id → [thème, synonyme de recherche optionnel (terme translittéré thérapeutique)] */
const MAP: Record<number, [keyof typeof T, string?]> = {
  /* ── anxiété et peur (9) : apeur, détresse, protection contre le mal, quiétude ── */
  4: ["anxiete", "apaisement"], // 13:28
  22: ["anxiete"], // 2:255
  37: ["anxiete", "détresse"], // 21:87-88
  51: ["anxiete"], // 6:82
  89: ["anxiete"], // 46:13
  97: ["anxiete"], // 23:97-98
  98: ["anxiete", "waswas"], // 114:4
  105: ["anxiete"], // 26:62
  108: ["anxiete", "sakina"], // 48:4
  /* ── tristesse et patience (9) ── */
  11: ["tristesse"], // 12:86
  12: ["tristesse"], // 93:3-5
  33: ["tristesse"], // 3:139
  36: ["tristesse"], // 9:40
  47: ["tristesse"], // 40:55
  52: ["tristesse"], // 3:200
  60: ["tristesse"], // 2:153
  106: ["tristesse"], // 12:87
  112: ["tristesse"], // 7:56
  /* ── colère et orgueil (5) : maîtrise de soi, humilité, douceur ── */
  10: ["colere"], // 3:134
  55: ["colere"], // 49:13
  61: ["colere"], // 25:63
  73: ["colere"], // 31:18
  109: ["colere"], // 3:159
  /* ── gratitude et bienfaisance (7) : shukr + ihsan ── */
  25: ["gratitude"], // 14:7
  32: ["gratitude"], // 2:152
  53: ["gratitude"], // 90:17
  56: ["gratitude"], // 16:90
  57: ["gratitude"], // 76:8-9
  83: ["gratitude"], // 41:34
  100: ["gratitude"], // 59:9
  /* ── repentance et pardon (8) : tawba + istighfar + pardon d'autrui ── */
  8: ["repentance"], // 39:53
  9: ["repentance"], // 66:8
  20: ["repentance"], // 3:193
  48: ["repentance", "istighfar"], // 71:10-11
  54: ["repentance"], // 39:54
  64: ["repentance"], // 59:18
  67: ["repentance"], // 24:22
  95: ["repentance"], // 53:32
  /* ── confiance et tawakkul (5) ── */
  7: ["confiance"], // 65:2-3
  34: ["confiance"], // 3:173
  35: ["confiance"], // 9:129
  75: ["confiance"], // 3:154
  110: ["confiance"], // 50:16
  /* ── épreuve et endurance (8) : sens de l'épreuve, jihad al-nafs ── */
  5: ["epreuve"], // 94:5-6
  6: ["epreuve"], // 94:7-8
  24: ["epreuve"], // 2:286
  26: ["epreuve"], // 29:69
  85: ["epreuve"], // 13:11
  86: ["epreuve"], // 2:156
  87: ["epreuve"], // 2:216
  107: ["epreuve"], // 2:155-157
  /* ── argent et travail (9) : rizq, accumulation, détachement ── */
  28: ["argent"], // 28:24
  43: ["argent"], // 51:57-58
  49: ["argent"], // 18:46
  66: ["argent"], // 3:14
  80: ["argent"], // 2:268
  82: ["argent"], // 4:32
  84: ["argent"], // 28:77
  88: ["argent", "rizq"], // 11:6
  99: ["argent"], // 102:1-2
  /* ── famille et couple (3) ── */
  27: ["famille"], // 25:74
  90: ["famille"], // 30:21
  102: ["famille"], // 66:6
  /* ── intention et sincérité (14) : ikhlas, finalité des actes ── */
  18: ["intention", "fana"], // 55:26-27
  19: ["intention"], // 61:2
  23: ["intention"], // 2:256
  31: ["intention"], // 16:97
  42: ["intention"], // 51:56
  62: ["intention"], // 98:5
  68: ["intention"], // 26:88-89
  72: ["intention"], // 18:110
  74: ["intention"], // 3:188
  77: ["intention"], // 61:3
  78: ["intention"], // 57:27
  79: ["intention"], // 57:20
  81: ["intention"], // 79:40-41
  96: ["intention"], // 2:264
  /* ── mémoire de Dieu (dhikr) (10) : rappel, présence, veille nocturne, tadabbur ── */
  13: ["dhikr"], // 57:4
  14: ["dhikr"], // 41:53
  21: ["dhikr"], // 24:35
  30: ["dhikr"], // 33:41-42
  44: ["dhikr"], // 73:8
  45: ["dhikr"], // 17:79
  50: ["dhikr"], // 67:3-4
  63: ["dhikr"], // 3:190-191
  65: ["dhikr"], // 59:19
  93: ["dhikr", "tadabbur"], // 47:24
  /* ── sagesse et connaissance (9) ── */
  2: ["sagesse"], // 2:2-3
  3: ["sagesse"], // 38:29
  40: ["sagesse"], // 103:1-3
  41: ["sagesse"], // 99:7-8
  69: ["sagesse"], // 10:36
  70: ["sagesse"], // 20:114
  71: ["sagesse"], // 35:28
  76: ["sagesse"], // 49:12
  94: ["sagesse"], // 16:43
  /* ── invocation et duʿā (7) : synonyme ASCII « dua » pour le recall ── */
  1: ["invocation", "dua"], // 1:1-7
  15: ["invocation", "dua parole"], // 20:25-28
  16: ["invocation", "dua"], // 2:201
  29: ["invocation", "dua"], // 3:8
  46: ["invocation", "dua"], // 18:10
  58: ["invocation", "dua"], // 40:60
  111: ["invocation", "dua"], // 2:186
  /* ── corps et dignité (8) : guérison, honneur, sobriété, protection de soi ── */
  17: ["corps"], // 17:82
  38: ["corps"], // 26:80
  39: ["corps"], // 21:83
  91: ["corps"], // 17:70
  92: ["corps"], // 24:30
  101: ["corps"], // 5:90
  103: ["corps"], // 2:195
  104: ["corps"], // 7:31
};

/** MÊME normalisation que scripts/seed.ts (copie conforme) : minuscules, suppression des
 *  harakat/tatweel arabes, unification des formes de alef/yaa/haa, strip HTML, ponctuation →
 *  espaces, slice 4000. Les accents français sont conservés (comme tout le reste du corpus). */
function norm(s: string): string {
  return (s ?? "")
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "") // arabic diacritics + tatweel
    .replace(/[أإآ]/g, "ا")
    .replace(/[ۀه]/g, "ه")
    .replace(/[ىي]/g, "ي")
    .replace(/<[^>]+>/g, " ")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 4000);
}

/** Valeur attendue pour un verset : theme + search = norm(theme [synonyme] ref french arabic). */
function expected(v: { ref: string; french: string; arabic: string }, id: number) {
  const [key, synonym] = MAP[id];
  const theme = T[key];
  const pieces = [theme];
  if (synonym) pieces.push(synonym);
  pieces.push(v.ref, v.french, v.arabic);
  return { theme, search: norm(pieces.join(" ")) };
}

async function main() {
  const versets = await db.verset.findMany({ orderBy: { id: "asc" } });
  console.log(`Versets en base : ${versets.length}`);

  /* ── contrôle de couverture avant écriture (dans les deux sens) ── */
  const missing = versets.filter((v) => !MAP[v.id]).map((v) => v.id);
  const orphan = Object.keys(MAP).map(Number).filter((id) => !versets.some((v) => v.id === id));
  if (missing.length || orphan.length) {
    if (missing.length) console.error("✗ versets sans cible taxonomique :", missing.join(", "));
    if (orphan.length) console.error("✗ ids dans MAP absents de la base :", orphan.join(", "));
    process.exit(1);
  }

  let themeChanged = 0;
  let searchChanged = 0;
  let unchanged = 0;
  for (const v of versets) {
    const { theme, search } = expected(v, v.id);
    const data: { theme?: string; search?: string } = {};
    if (v.theme !== theme) {
      data.theme = theme;
      themeChanged++;
    }
    if (v.search !== search) {
      data.search = search;
      searchChanged++;
    }
    if (Object.keys(data).length) {
      await db.verset.update({ where: { id: v.id }, data });
    } else {
      unchanged++;
    }
  }
  console.log(`✓ idempotent : thème modifié ${themeChanged} · search reconstruit ${searchChanged} · inchangés ${unchanged}`);

  /* ── distribution après correction ── */
  const grouped = await db.verset.groupBy({ by: ["theme"], _count: { _all: true }, orderBy: { theme: "asc" } });
  console.log("\n── Distribution finale ──");
  for (const g of grouped) console.log(`${g._count._all}\t${g.theme}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
