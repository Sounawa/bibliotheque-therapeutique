/**
 * Task 3-P1 — CONTRÔLE FINAL : supports des protocoles A-M.
 * Repasse le regex de scan (identique à scan-protos.js) sur le deroule ACTUEL de
 * chaque protocole A-M. Pour chaque mention restante :
 *   - soit classée « matériel bénin / métaphore / renvoi » (justifiée) ;
 *   - soit « contenu requis » : vérifie que le contenu du support est présent dans
 *     les ~200 caractères qui suivent la mention, OU dans la même phase, OU ailleurs
 *     dans le protocole (signature textuelle).
 * Une mention sans règle = ROUGE (échec). Vert uniquement si tout est couvert.
 */
import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();

const IDS = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M"];
const REGEX = /(liste|grille|feuille|tableau|fiche|échelle|bracelet|carnet|carte|papiers?|colonnes)/i;

// — Table de règles, première correspondance gagnante —
// { f, benin }             → mention bénine/métaphore/renvoi, justifiée
// { f, sig, scope }        → contenu requis : sig doit exister dans la même phase
//                            (scope "phase") ou n'importe où dans le protocole (scope "proto")
const RULES = {
  A: [
    { f: "liste écrite des trois signaux d'arrêt sur la table", sig: "Mes mains deviennent moites ou froides", scope: "phase" },
    { f: "La liste, à écrire lisiblement en trois lignes", sig: "Mes mains deviennent moites ou froides", scope: "phase" },
    { f: "Il lit la liste, marque d'une croix", sig: "Mes mains deviennent moites ou froides", scope: "phase" },
    { f: "carnet ouvert, stylo prêt", benin: "préparation matérielle" },
    { f: "sur une échelle de 1 à 10", sig: "1 : la mémoire ne vous touche presque pas aujourd'hui", scope: "phase" },
    { f: "Reprenez l'échelle de 1 à 10 notée à l'accueil", sig: "1 : la mémoire ne vous touche presque pas aujourd'hui", scope: "proto" },
    { f: "carnet de travail fermé", benin: "matériel" },
    { f: "Le carnet reste sien", benin: "matériel" },
    { f: "Il écrit trois phrases, referme le carnet", sig: "ce que j'ai touché aujourd'hui", scope: "phase" },
  ],
  B: [
    { f: "Sur une échelle de 0 à 10, à quel point l'anxiété", sig: "0 : elle a à peine parlé", scope: "phase" },
    { f: "le note en tête de carnet", benin: "son propre chiffre, rien à fournir" },
    { f: "passons à la carte de l'angoisse", sig: "quelle probabilité réelle sur 100", scope: "proto" },
    { f: "Carnet ouvert devant lui", benin: "matériel" },
    { f: "les trois questions d'échelle énumérées ci-dessous", sig: "quelle probabilité réelle sur 100", scope: "phase" },
    { f: "la feuille travaille", sig: "quelle probabilité réelle sur 100", scope: "phase" },
    { f: "La carte est posée — deux minutes sur le pire scénario", sig: "quelle probabilité réelle sur 100", scope: "phase" },
    { f: "sur la carte seule", sig: "quelle probabilité réelle sur 100", scope: "proto" },
    { f: "la feuille du pire scénario visible", sig: "Que resterait-il debout autour de cette scène", scope: "proto" },
    { f: "Reprenez l'échelle de 0 à 10 notée à l'accueil", sig: "0 : elle a à peine parlé", scope: "proto" },
    { f: "La feuille du pire scénario se relit", sig: "Que resterait-il debout autour de cette scène", scope: "proto" },
    { f: "Il note les doses", sig: "Deux séries de dix, au lever et avant le coucher", scope: "phase" },
  ],
  C: [
    { f: "feuille de travail vierge et verre d'eau prêts", benin: "feuille vierge — matériel, rien à lire/remplir" },
    { f: "Carnet ouvert, stylo qui coule", sig: "Écrivez tout ce que la nuit dit en vous", scope: "phase" },
    { f: "vous ne lisez pas le carnet", sig: "Écrivez tout ce que la nuit dit en vous", scope: "phase" },
    { f: "Il écrit six minutes, ajoute sa demande en une phrase", sig: "Sous le texte, une seule ligne : et ce que je demande à Dieu", scope: "phase" },
    { f: "Il note les trois items", sig: "lecture lente de la sourate 93 une fois", scope: "phase" },
  ],
  D: [
    { f: "Il écrit cinq lignes au fil du silence", sig: "Ligne 1, une louange qui reste vraie", scope: "phase" },
    { f: "La feuille est pliée — posons la règle des 24 heures", sig: "Ligne 1, une louange qui reste vraie", scope: "phase" },
    { f: "Une munajat de cinq lignes à chaque montée réelle, sur papier", sig: "Ligne 1, une louange qui reste vraie", scope: "proto" },
    { f: "Il accepte la règle à voix haute, note la prescription", sig: "Le plan — sortir, eau, respirer, revenir — avant la première ligne", scope: "phase" },
  ],
  E: [
    { f: "feuille A4 préparée en deux colonnes posée", sig: "« Ce que Dieu dit » / « Ce que la spirale dit »", scope: "proto" },
    { f: "les deux colonnes vont l'affronter", sig: "« Ce que Dieu dit »", scope: "proto" },
    { f: "Tracez la feuille en deux colonnes : « Ce que Dieu dit »", sig: "« Ce que Dieu dit » / « Ce que la spirale dit »", scope: "phase" },
    { f: "Les deux colonnes vont coexister", sig: "nourrir ses enfants, tenir un poste cinq ans", scope: "phase" },
    { f: "Il remplit les deux colonnes : trois faits à gauche", sig: "nourrir ses enfants, tenir un poste cinq ans", scope: "phase" },
    { f: "Colonne gauche qui s'accélère", sig: "nourrir ses enfants, tenir un poste cinq ans", scope: "phase" },
    { f: "la colonne gauche devient votre liste de paroles crédibles", sig: "« Ce que Dieu dit »", scope: "proto" },
    { f: "prend sa feuille pliée en deux", sig: "« Ce que Dieu dit »", scope: "proto" },
  ],
  F: [
    { f: "Cartez en une question où va son attention", benin: "verbe « carter » à l'oral, réponses notées par le praticien — pas un support écrit à fournir" },
    { f: "Il note les trois outils", sig: "Trois outils pour la semaine : le souvenir dosé", scope: "phase" },
  ],
  G: [
    { f: "fiche « identification du spectre » prête", sig: "De quoi exactement ? Que dit-il qu'il va arriver", scope: "proto" },
    { f: "remplissons maintenant sa fiche", sig: "De quoi exactement ? Que dit-il qu'il va arriver", scope: "proto" },
    { f: "Faites remplir la fiche à l'écrit, question par question", sig: "De quoi exactement ? Que dit-il qu'il va arriver", scope: "phase" },
    { f: "Une seule peur entre dans la fiche", sig: "De quoi exactement ? Que dit-il qu'il va arriver", scope: "phase" },
    { f: "Il remplit la fiche, la relit à voix haute, encercle sa cible", sig: "De quoi exactement ? Que dit-il qu'il va arriver", scope: "phase" },
    { f: "l'échelle orale en cinq marches", sig: "Exemple de marches : prononcer le mot", scope: "phase" },
    { f: "le plus léger de votre échelle", sig: "Exemple de marches : prononcer le mot", scope: "phase" },
    { f: "reprenez la fiche et le créneau", sig: "De quoi exactement ? Que dit-il qu'il va arriver", scope: "proto" },
    { f: "La fiche se relit une fois par semaine", sig: "De quoi exactement ? Que dit-il qu'il va arriver", scope: "proto" },
    { f: "la relecture hebdomadaire de la fiche", sig: "De quoi exactement ? Que dit-il qu'il va arriver", scope: "proto" },
    { f: "la fiche pliée dans le carnet", sig: "De quoi exactement ? Que dit-il qu'il va arriver", scope: "proto" },
  ],
  H: [
    { f: "chaise stable réservée à la murāqaba, carnet et verre d'eau", benin: "matériel" },
    { f: "Cartez d'abord les heures qui pèsent", sig: "heure, lieu, jour ?", scope: "phase" },
    { f: "Notez la carte : elle indique où le plan", sig: "heure, lieu, jour ?", scope: "phase" },
    { f: "Il dresse sa carte des heures", sig: "heure, lieu, jour ?", scope: "phase" },
    { f: "Carte concentrée sur les soirées", sig: "heure, lieu, jour ?", scope: "phase" },
    { f: "prend sa carte des heures", sig: "heure, lieu, jour ?", scope: "proto" },
  ],
  I: [
    { f: "feuille de cartographie, chapelet ou main", sig: "heure, lieu, déclencheur, ce qui était fait", scope: "proto" },
    { f: "avec quoi dans les mains — eau, carnet, chapelet", benin: "objets à tenir, pas un support à remplir" },
    { f: "une ligne de carnet le soir : vague traversée ou non", sig: "une ligne de carnet le soir : vague traversée ou non", scope: "phase" },
    { f: "Reprenez l'échelle d'envie de départ", sig: "Notez le niveau d'envie actuel sur 10", scope: "proto" },
  ],
  J: [
    { f: "feuille en deux colonnes (vide/remplit)", sig: "Si la main bloque, partez d'exemples à ajuster", scope: "phase" },
    { f: "Listez ce qui vous vide", sig: "Si la main bloque, partez d'exemples à ajuster", scope: "phase" },
    { f: "Deux colonnes, huit minutes d'honnêteté", sig: "Si la main bloque, partez d'exemples à ajuster", scope: "phase" },
    { f: "Il raconte son corps, remplit les deux colonnes", sig: "Si la main bloque, partez d'exemples à ajuster", scope: "phase" },
    { f: "Faites écrire les règles d'arrêt réelles", sig: "heure de fin de journée, jours sans consultation des messages professionnels", scope: "phase" },
    { f: "Les règles tiennent sur papier", sig: "heure de fin de journée, jours sans consultation des messages professionnels", scope: "phase" },
  ],
  K: [
    { f: "feuille en deux colonnes prête — intitulés tracés en fin de séance", sig: "Exemple rempli : à gauche", scope: "proto" },
    { f: "dans le tableau ?", benin: "métaphore (« le tableau » clinique), pas un support écrit" },
    { f: "Si le tableau est une faute précise", benin: "métaphore, pas un support écrit" },
    { f: "La liste complète attendra", benin: "renvoi à la liste future du client — rien à fournir aujourd'hui" },
    { f: "Il relit, ouvre les mains, écrit ses trois lignes", sig: "le regret remis, la réparation promise, la demande d'être tenu ferme", scope: "phase" },
    { f: "Tracez la distinction finale à l'écrit, deux colonnes brèves", sig: "Exemple rempli : à gauche", scope: "phase" },
    { f: "La feuille tient en deux colonnes : “Responsabilité utile”", sig: "Exemple rempli : à gauche", scope: "phase" },
    { f: "Il note les deux colonnes et la prescription", sig: "Exemple rempli : à gauche", scope: "phase" },
  ],
  L: [
    { f: "pas un tableau que vous fabriquez", benin: "métaphore, pas un support" },
    { f: "Puis deux lignes de carnet", sig: "Notez deux lignes : ce qui s'est passé, ce qui a résisté", scope: "phase" },
    { f: "allongez le palier corps, eau, avant le carnet", benin: "matériel / ordre de reprise" },
  ],
  M: [
    { f: "mus'haf ou fiche bilingue devant lui", sig: "Choisissez le passage AVANT la séance", scope: "phase" },
    { f: "Le carnet se ferme ensuite", benin: "matériel" },
    { f: "elle ne sort jamais du carnet", sig: "Écrivez ce que le verset vous a dit, à vous, maintenant", scope: "phase" },
    { f: "Il écrit sa phrase, la relit une fois pour lui-même", sig: "Écrivez ce que le verset vous a dit, à vous, maintenant", scope: "phase" },
    { f: "la phrase ne sort jamais du carnet — c'est le prix de la sincérité", sig: "Écrivez ce que le verset vous a dit, à vous, maintenant", scope: "proto" },
    { f: "phrase gardée au carnet", benin: "clôture" },
  ],
};

let totalHits = 0, totalGreen = 0, totalRed = 0;
let anyProblem = false;

for (const id of IDS) {
  const p = await db.protocole.findUnique({ where: { id } });
  if (!p) { console.log(`✗ ${id} : introuvable`); anyProblem = true; totalRed++; continue; }
  const phases = JSON.parse(p.deroule);
  const allCorps = phases.map((ph) => ph.corps).join("\n");
  const rules = RULES[id];
  console.log(`\n===== ${id} — ${p.nom} =====`);

  let hits = 0, green = 0, red = 0;
  phases.forEach((ph, idx) => {
    const corps = ph.corps || "";
    const sentences = corps.split(/(?<=[.!?])\s+/);
    for (const s of sentences) {
      if (!REGEX.test(s)) continue;
      hits++;
      const rule = rules.find((r) => s.includes(r.f));
      if (!rule) {
        red++; totalRed++;
        console.log(`  ✗ [ph ${idx}] MENTION NON COUVERTE : ${s.trim().slice(0, 120)}`);
        continue;
      }
      if (rule.benin) {
        green++; totalGreen++;
        console.log(`  ✓ [ph ${idx}] bénin — ${rule.benin}`);
        continue;
      }
      const sigInPhase = (phases[idx].corps || "").includes(rule.sig);
      const sigInProto = allCorps.includes(rule.sig);
      const pos = corps.indexOf(rule.f);
      const winOk = pos >= 0 && corps.slice(pos, pos + 250).includes(rule.sig);
      const ok = rule.scope === "phase" ? sigInPhase : sigInProto;
      if (ok) {
        green++; totalGreen++;
        console.log(`  ✓ [ph ${idx}] contenu ✓ (200c: ${winOk ? "oui" : "non"} | même phase: ${sigInPhase ? "oui" : "non"} | protocole: ${sigInProto ? "oui" : "non"}) — « …${rule.f.slice(0, 45)}… »`);
      } else {
        red++; totalRed++;
        console.log(`  ✗ [ph ${idx}] CONTENU ABSENT (${rule.scope}) pour « …${rule.f.slice(0, 45)}… » — sig: ${rule.sig.slice(0, 50)}`);
      }
    }
  });
  totalHits += hits;
  if (red > 0) anyProblem = true;
  console.log(`  → ${id} : ${hits} mention(s), ${green} vert(es), ${red} rouge(s) — search ${p.search.length} car., ${phases.length} phases`);
}

console.log("\n========== BILAN CONTRÔLE FINAL ==========");
console.log(`Protocoles : ${IDS.length} | Mentions de supports : ${totalHits} | Vert : ${totalGreen} | Rouge : ${totalRed}`);
if (anyProblem) {
  console.log("RÉSULTAT : ✗ ÉCHEC — des mentions restent sans contenu ou sans règle.");
  process.exit(1);
} else {
  console.log("RÉSULTAT : ✓ TOUT EST VERT — chaque mention de support est soit bénine justifiée, soit adossée à son contenu réel dans le protocole.");
}
await db.$disconnect();
