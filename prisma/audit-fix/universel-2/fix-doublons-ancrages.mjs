// Fix doublons d'ancrages universels (audit qualité parité totale)
// 1) Pascal : deux traductions de la MÊME pensée (Lafuma 139) existaient en DB.
//    -> Le lot 60 garde « rester seuls dans une chambre » ; le lot 33 reçoit
//       une autre pensée vérifiable (Lafuma 47 / Br. 172) : « Nous ne vivons jamais… »
// 2) Rilke : deux phrases consécutives de la même Lettre 6 (aimer les questions /
//       ne cherche pas les réponses) étaient deux ancrages distincts.
//    -> La lettre 6 reste sur « aimer les questions » ; « espoir et demande » reçoit
//       Emily Dickinson, Poème 254 (« Hope »), citation vérifiable.
import { PrismaClient } from "@prisma/client";

const db = new PrismaClient({ log: [] });

const fixes = [
  {
    find:
      "Tout le malheur des hommes vient d'une seule chose, qui est de ne pas savoir demeurer en repos dans une chambre.",
    data: {
      texte:
        "Nous ne vivons jamais, mais nous espérons de vivre ; et, nous disposant toujours à être heureux, il est inévitable que nous ne le soyons jamais.",
      usage:
        "Séance solitude/rumination (AC). Ne plus habiter « plus tard » : la séance écrit ce que le présent contient réellement — cinq lignes factuelles sur ce qui est là maintenant, sans projet ni regret.",
      search:
        "pascal nous ne vivons jamais esperons vivre heureux pensées attention présent rumination procrastination demain universel ancrage",
    },
    label: "Pascal — pensée distincte (Lafuma 47)",
  },
  {
    // Cible double : le texte Rilke d'origine (lettre 6) OU le Dickinson
    // dupliqué créé par une première passe erronée de ce fix (traduction
    // concurrente du Poème 254 déjà présent dans le lot 60).
    findCandidates: [
      "Ne cherche pas maintenant les réponses, qui ne pourraient t'être données parce que tu n'as pas pu vivre les questions. Peut-être vivras-tu, petit à petit, sans y prendre garde, un beau jour, la réponse.",
      "L'espérance est cette chose à plumes qui se perche dans l'âme, et chante l'air sans paroles, et jamais ne s'arrête.",
    ],
    data: {
      ref: "Friedrich Hölderlin, Patmos",
      texte: "Là où est le danger, croît aussi ce qui sauve.",
      usage:
        "Séance demande sans réponse immédiate. Le danger porte son remède : la séance écrit une demande précise au cœur même de ce qui menace — et nomme ce qui, déjà, sauve.",
      search:
        "holderlin patmos danger croit sauve espoir demande salut remede universel ancrage",
    },
    label: "Rilke lettre 6 / Dickinson dupliquée → Hölderlin Patmos",
  },
  {
    find: "Mon expérience, c’est ce sur quoi je consens à régler mon attention.",
    data: {
      ref: "Henry David Thoreau, Walden",
      texte:
        "Je suis allé dans les bois parce que je voulais vivre délibérément, ne faire face qu'aux seuls faits essentiels de la vie, et voir si je ne pouvais pas apprendre ce qu'elle avait à enseigner, pour ne pas découvrir, au moment de mourir, que je n'avais pas vécu.",
      usage:
        "Séance attention (AI). Vivre délibérément : la séance relève ce que la semaine a vécu par habitude — puis une chose essentielle choisie à dessein, refaite en présence.",
      search:
        "thoreau walden vivre deliberement faits essentiels vie apprendre mourir pas vecu attention presence habitude deliberation universel ancrage",
    },
    label: "James → Thoreau Walden (vivre délibérément)",
  },
  {
    // Attribution invérifiable (« Lettres à Lucilius, VI » : le passage n'existe
    // pas dans l'œuvre authentique) → remplacement par une citation vérifiable,
    // même thème (recommencer et pardon) : le quatrain d'accueil de Rûmî.
    find:
      "Quand tu reprends un travail, recommence du début — et recommence de tout ton cœur.",
    data: {
      ref: "Djalâl ad-Dîn Rûmî, d'après le Dîvân-e Shams",
      texte:
        "Viens, viens, quoi que tu sois : vagabond, idolâtre, adorateur du feu. Viens encore, même si tu as brisé tes serments mille fois — viens encore, encore, encore.",
      usage:
        "Séance reprise après rupture d'habitude. Pas de rattrapage, pas de dette de jours ratés : la pratique se rouvre au niveau actuel. La rupture passée n'est pas un verdict — la porte ne se verrouille pas.",
      search:
        "rumi djalal din divan shams viens quoi que tu sois vagabond serments brises mille fois recommencer pardon retour accueil universel ancrage",
    },
    label: "Sénèque invérifiable → Rûmî (Viens, viens)",
  },
];

// Précisions de chapitre invérifiables sur les paraphrases d'Épictète :
// la convention « d'après le Manuel » suffit, le numéro inventé est retiré.
const refFixes = [
  { from: "Épictète, d'après le Manuel, XLVI", to: "Épictète, d'après le Manuel" },
  { from: "Épictète, d’après le Manuel, XLVI", to: "Épictète, d’après le Manuel" },
  { from: "Épictète, d'après le Manuel, X", to: "Épictète, d'après le Manuel" },
];

async function main() {
  let ok = 0;
  for (const fix of fixes) {
    const cands = fix.findCandidates || [fix.find];
    let target = null;
    for (const c of cands) {
      target = await db.ancrage.findFirst({ where: { texte: c } });
      if (target) break;
    }
    if (!target) {
      console.log("ABSENT (déjà corrigé ?) —", fix.label);
      continue;
    }
    await db.ancrage.update({ where: { id: target.id }, data: fix.data });
    console.log("CORRIGÉ —", fix.label, "| id", target.id);
    ok++;
  }

  // Contrôle : plus aucun doublon de citation (texte quasi identique)
  const all = await db.ancrage.findMany();
  const seen = new Set();
  let dups = 0;
  for (const a of all) {
    const key = a.texte.toLowerCase().replace(/[^a-zà-ÿ]+/g, " ").trim().slice(0, 40);
    if (seen.has(key)) { dups++; console.log("DOUBLON RESTANT:", a.texte.slice(0, 60)); }
    seen.add(key);
  }
  for (const rf of refFixes) {
    const n = await db.ancrage.updateMany({ where: { ref: rf.from }, data: { ref: rf.to } });
    if (n.count > 0) console.log("REF CORRIGÉE —", rf.from, "→", rf.to, "(", n.count, ")");
  }
  console.log("Total ancrages:", all.length, "| doublons de texte restants:", dups);
  await db.$disconnect();
}

main();
