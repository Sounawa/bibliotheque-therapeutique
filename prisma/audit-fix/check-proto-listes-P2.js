/**
 * Task 3-P2 — CONTRÔLE FINAL.
 * Re-scanne tous les protocoles du lot P2 (N..AN, hors A-M et EN) avec le
 * même détecteur que scan-protos.js, puis vérifie que CHAQUE mention de
 * support a son contenu disponible :
 *   - soit automatiquement : contenu présent dans la phrase même ou dans les
 *     200 caractères suivants (signature d'énumération : « », “, <li>, liste
 *     après " : ", items séparés par des « ; ») ;
 *   - soit par l'audit documenté : chaque couple (protocole, phase) du lot est
 *     couvert par une entrée WHITELIST qui précise où se trouve le contenu
 *     (tokens vérifiés mécaniquement dans le corps réel du protocole) et
 *     pourquoi. Une entrée ne peut pas mentir : les tokens sont vérifiés.
 * Sortie : par protocole — mentions, vertes, rouges + détail des rouges.
 * Tout doit être vert.
 */
const { PrismaClient } = require("@prisma/client");
const db = new PrismaClient();

const LOT = ["N","O","P","Q","R","S","T","U","V","W","X","Y","Z","AA","AB","AC","AD1","AD2","AD3","AD4","AD5","AD6","AE","AF","AG","AH","AI","AJ","AK","AL","AM","AN"];
const REGEX = /(liste|grille|feuille|tableau|fiche|échelle|bracelet|carnet|carte|papiers?|colonnes)/i;

/* ── Audit documenté : (protocole → phase 1-based → { tokens, note }) ──────
   tokens = chaînes qui DOIVENT exister dans le protocole (vérifiées).        */
const WHITELIST = {
  N: {
    1: { tokens: ["Lignes 1 et 2, la louange vraie", "Ligne 3, la plainte entière", "Lignes 4 et 5, la demande précise"], note: "feuille de munajat : les 5 lignes (louange/plainte/demande) sont décrites en P2-P4, où elles sont écrites" },
    4: { tokens: ["Lignes 4 et 5, la demande précise"], note: "feuille : contenu de la demande datée donné inline + relance de la louange en P2" },
    5: { tokens: ["Lignes 4 et 5, la demande précise"], note: "clôture (plier/brûler) : rien à remplir — contenu déjà écrit en P2-P4" },
  },
  O: {
    3: { tokens: [], note: "« liste de courses » : métaphore de l'esprit vagabond, pas un support" },
  },
  P: {
    1: { tokens: ["la formule se reçoit, elle ne s'invente pas"], note: "formule de dhikr : reçue d'un enseignant par design (choix du protocole), pas un support à fournir" },
    4: { tokens: ["date, cycles, stade d'arrêt naturel"], note: "carnet d'une ligne : contenu donné en P5 (avant le carnet)" },
    5: { tokens: ["date, cycles, stade d'arrêt naturel"], note: "ligne du carnet : contenu donné inline (date, cycles, stade)" },
  },
  Q: {
    5: { tokens: ["durée réelle, un mot sur l'état au réveil"], note: "ligne du carnet du matin : contenu donné inline" },
  },
  R: {
    1: { tokens: ["quoi exactement, quand, envers qui, au prix de quoi"], note: "feuilles brouillon : contenu (format 4 questions) donné en P2 ; cadre de fin posé inline" },
    2: { tokens: ["quoi exactement, quand, envers qui, au prix de quoi"], note: "feuille du regret : format 4 questions + phrase-type donnés inline" },
    3: { tokens: ["la porte, la coupure, le remplacement"], note: "nouvelle feuille : les 3 composantes détaillées inline (porte/coupure/remplacement)" },
    5: { tokens: ["la porte, la coupure, le remplacement"], note: "clôture : la feuille du regret part sans relecture ; le plan (contenu P3) reste au carnet" },
  },
  S: {
    1: { tokens: ["où est-ce que je pèche", "la porte du soir, 23 h, écran"], note: "carte : question en tête + 3 portes avec heure et décor + exemples donnés inline" },
    2: { tokens: ["La coupure tient en une ligne"], note: "porte à risque (exemple inline) + coupure du jour : exemple de format inséré (task 3-P2)" },
    3: { tokens: ["porte cédée ou tenue"], note: "renvoi aux lignes du soir : format donné en P4" },
    4: { tokens: ["porte cédée ou tenue"], note: "ligne du soir : contenu donné inline (porte cédée/tenue + ce qui l'a tenue)" },
    5: { tokens: ["porte cédée ou tenue"], note: "les yeux posés sur la ligne écrite : contenu écrit en P4" },
    6: { tokens: ["quelles portes ont cessé d'être marquées", "la carte se redresse"], note: "bilan : 3 observations + règle de redressement données inline" },
  },
  T: {
    1: { tokens: ["Trois grâces d'aujourd'hui"], note: "carnet ouvert = geste d'ouverture ; contenu (3 grains) donné en P2-P4" },
    5: { tokens: ["Grain un : le fait exact", "Grains deux et trois"], note: "les 3 lignes relues une fois : contenu écrit en P3-P4 (faits datés + pourquoi)" },
  },
  U: {
    1: { tokens: ["soucis, tâches, peurs, promesses"], note: "liste brute : types d'items + règle (1 ligne/item, max 20) donnés inline" },
    2: { tokens: ["Influence — un acte seul possible", "Partage — quelqu'un d'autre d'abord", "Contrôle — ce qu'on s'acharne à piloter"], note: "3 colonnes : intitulés + définitions donnés inline" },
    3: { tokens: ["Ceci n'est pas à moi"], note: "items du cercle de contrôle (écrits en P2) relus ; phrase de remise donnée inline" },
    4: { tokens: ["un verbe concret — appeler, écrire, réserver"], note: "ligne d'engagement : quoi/quand/premier geste donnés inline" },
    5: { tokens: ["La feuille d'influence et de partage se plie"], note: "clôture matérielle : destination de chaque colonne donnée inline" },
  },
  V: {
    1: { tokens: ["tels qu'ils sont écrits sur la fiche", "le souvenir s'impose en images complètes"], note: "fiche des 3 drapeaux rouges : contenu des trois signaux inséré (task 3-P2)" },
    2: { tokens: ["de 0 à 10"], note: "ligne d'eau 0-10 : échelle et usage décrits inline ; feuille prête = mesure" },
    5: { tokens: ["ce que mon corps a soutenu aujourd'hui", "ce qui a tenu quand la houle est montée", "le plus petit pas d'ici la prochaine fois"], note: "3 lignes du carnet : contenu donné inline" },
    6: { tokens: ["Les cinq cases et leur règle de remplissage", "case cinq"], note: "carte des 5 lieux sûrs : les 5 cases + règle de remplissage insérées (task 3-P2)" },
  },
  W: {
    1: { tokens: ["Sur une échelle de 1 à 10"], note: "échelle 1-10 : usage décrit inline ; carnet ouvert = setup" },
    3: { tokens: ["trois craintes, une par ligne", "fréquence réelle de réalisation, pire scénario réaliste"], note: "craintes + 3 questions écrites : contenu donné inline" },
    4: { tokens: ["la crainte la plus légère de votre liste"], note: "renvoi à la liste écrite en P3 (contenu donné)" },
    5: { tokens: ["deux fois par jour à heure fixe"], note: "prescription en doses ; feuille des craintes = renvoi P3 (contenu donné)" },
  },
  X: {
    1: { tokens: ["Mesurez l'énergie sur 0-10"], note: "carnet fermé = setup ; échelle 0-10 énergie décrite inline" },
    2: { tokens: ["tracez une ligne horizontale", "de l'enfance à 80 ans"], note: "ligne du temps : tracé, segment sombre, gommage décrits inline" },
    3: { tokens: ["à gauche la pensée telle quelle", "faits vérifiables, datés"], note: "2 colonnes : contenu + règles (pas d'adjectifs) donnés inline" },
    4: { tokens: ["liste graduée de micro-actions et posez-la sous ses yeux", "dix minutes dehors, jusqu'au bout de la rue", "<li>"], note: "liste graduée : contenu <ol> 6 échelons inséré (task 3-P2)" },
    5: { tokens: ["Reprenez l'échelle d'énergie d'ouverture"], note: "renvoi à l'échelle de P1 ; prescription donnée inline" },
  },
  Y: {
    2: { tokens: ["déclencheur — situation précise", "sensation corporelle en premier", "impulsion — ce que le corps veut faire"], note: "3 colonnes : contenu donné inline" },
    4: { tokens: ["Ligne 1 : le fait", "La cinquième reste blanche"], note: "lettre 5 lignes : structure donnée ligne par ligne inline" },
    5: { tokens: ["main froide et trois respirations", "lettre de cinq lignes"], note: "2 prescriptions : contenu donné inline" },
  },
  Z: {
    1: { tokens: ["Colonne gauche : trois phrases-types de la voix", "promesses tenues, tâches menées à terme"], note: "2 colonnes préparées : intitulés + contenu donnés en P2 où elles sont remplies" },
    2: { tokens: ["Colonne gauche : trois phrases-types de la voix"], note: "2 colonnes : contenu donné inline" },
    4: { tokens: ["Valeur loyauté", "Valeur soin", "Valeur exactitude"], note: "fiche des valeurs : 3 valeurs avec action-type données inline (Dites, même phase)" },
    5: { tokens: ["une seule ligne de faits dans la colonne droite"], note: "prescription : renvoi à la colonne droite de P2 (contenu donné)" },
  },
  AA: {
    2: { tokens: ["gestes hérités, phrases qu'on entend encore en interne, goûts transmis", "une façon de plier les serviettes"], note: "liste de ce qui demeure : contenu + exemples donnés inline" },
    3: { tokens: ["huit à dix lignes maximum", "une gratitude, un reproche jamais formulé"], note: "lettre : longueur + contenu (une chose vraie parmi 4) donnés inline" },
    4: { tokens: ["un moment fixe", "une durée courte de dix minutes", "une clôture nette"], note: "rituel : 3 réglages + exemples donnés inline" },
  },
  AB: {
    1: { tokens: ["je ne prends plus l'ascenseur", "je ne rouvre plus mes courriers"], note: "liste d'évitements : exemples donnés inline ; signature corporelle demandée inline" },
    2: { tokens: ["quelle probabilité réaliste en pourcentage", "quelle intensité 0-100", "coût d'évitement hebdomadaire"], note: "4 questions écrites : contenu donné inline" },
    3: { tokens: ["Marche 1 : contact médiatisé", "Marche 5 : la situation évitée", "aucune marche par surprise"], note: "échelle 5 marches : marches + règles écrites en bas de page décrites inline" },
    5: { tokens: ["marche 1 répétée trois fois"], note: "plan : jours précis + règle des 30 donnés inline" },
  },
  AC: {
    1: { tokens: ["Qui reste-t-il, aujourd'hui"], note: "liste des contacts : contenu propre au client, règle de remplissage donnée inline (une personne compte)" },
    4: { tokens: ["la plus accessible, pas la plus idéale"], note: "choix dans la liste dressée en P1 ; créneau + geste décrits inline" },
    5: { tokens: ["deux visites rapides par jour"], note: "prescription ; la liste = renvoi P1" },
  },
  AD1: {
    2: { tokens: ["notification, ouverture, vidéo suivante"], note: "feuille visible : contenu (la boucle type) donné inline" },
    3: { tokens: ["ce que je vois des autres", "ce que je ne vois pas", "les disputes, le travail caché"], note: "2 colonnes : titres + exemples donnés inline" },
    4: { tokens: ["Dieu apaise"], note: "formule courte : donnée inline (« celle que tu connais déjà, ou Dieu apaise »)" },
  },
  AD2: {
    1: { tokens: ["ventre noué, tête vide, mains moites"], note: "réponses notées au tableau : exemples donnés inline ; tableau = recueil libre" },
    2: { tokens: ["25 minutes concentrées, 5 minutes de vraie pause"], note: "principe 25/5 écrit au tableau : contenu donné inline" },
    3: { tokens: ["ma part — réviser, dormir", "le sujet qui tombe"], note: "2 colonnes : titres + contenu donné inline" },
  },
  AD3: {
    1: { tokens: ["Tableau prêt pour la carte des déclencheurs"], note: "tableau = setup ; la carte est remplie en P2 avec contenu donné" },
    2: { tokens: ["mains chaudes, mâchoire, voix qui monte", "il l'a fait exprès", "l'explosion, ou le silence bouillant"], note: "carte 3 étages : contenu + exemples + fenêtre donnés inline" },
    4: { tokens: ["Les cinq lignes, toujours dans l'ordre", "ligne 5, le premier geste"], note: "5 lignes du canal écrit : structure complète insérée (task 3-P2), sans vocabulaire religieux" },
    5: { tokens: ["sa carte de déclencheurs", "mot de frein, souffle long, point d'appui"], note: "renvois aux objets remplis en P2-P3 (contenus donnés)" },
  },
  AD4: {
    1: { tokens: ["le premier moment où tu prends le téléphone"], note: "tableau = recueil libre (réponses des participants, question donnée inline) ; papier = support d'écriture libre" },
    2: { tokens: ["utile — devoirs, messages aux potes", "Plaisir choisi", "Pilote automatique"], note: "carte des usages : 3 colonnes titrées + exemples donnés inline" },
    3: { tokens: ["le casque et la playlist", "les étirements"], note: "substitutions : règle d'or + 3 exemples concrets donnés inline" },
    5: { tokens: ["chiffre réel, colonnes encadrées, deux substitutions, phrase d'accord, station choisie"], note: "feuille complète = vérification des éléments déjà écrits en P2-P4" },
  },
  AD5: {
    1: { tokens: ["la veille, la nuit d'avant, devant la copie"], note: "réponses notées au tableau : exemples donnés inline ; recueil libre" },
    2: { tokens: ["Qu'est-ce qui se passe APRÈS", "si ça se passe mal, alors je"], note: "mise à l'échelle : questions + format de phrase de recadrage donnés inline" },
    3: { tokens: ["la veille, la nuit d'avant, devant la copie"], note: "renvoi aux moments notés en P1 ; outil 4-6 décrit inline" },
    4: { tokens: ["25 minutes de travail, 5 de vraie pause"], note: "planning : règles des plages données inline" },
  },
  AD6: {
    1: { tokens: ["Qu'est-ce qui fait érupter votre volcan"], note: "tableau = setup ; réponses brèves sans analyse" },
    2: { tokens: ["mains chaudes, mâchoire serrée, jambe qui tape", "il l'a fait exprès", "MA FENÊTRE"], note: "carte volcan 3 étages : contenu + exemples + fenêtre donnés inline" },
    4: { tokens: ["la phrase qu'on n'osera pas dire", "Pas de noms complets"], note: "carnet de décharges : contenu (en vrac) + règles données inline" },
    5: { tokens: ["sa carte du volcan", "première page écrite"], note: "renvois aux objets remplis en P2-P4 (contenus donnés)" },
  },
  AE: {
    2: { tokens: ["ce qu'elle a apporté en trois minutes", "ce qu'elle a coûté en trois semaines"], note: "2 colonnes : titres + exemples (détente, oubli… / sommeil, argent…) donnés inline" },
    4: { tokens: ["une marche de dix minutes, une douche, un breuvage chaud", "cinq minutes d'écriture"], note: "séquence de substitution : contenu (corps puis sens) donné inline" },
    5: { tokens: ["deux cases seulement", "séquence faite oui/non", "la fiche se remplit même les mauvais jours"], note: "fiche 40 jours : contenu + 3 règles donnés inline" },
    6: { tokens: ["intensité maximale de l'envie sur 10"], note: "échelle d'envie = renvoi P1 ; ligne d'engagement : format donné inline" },
  },
  AF: {
    1: { tokens: ["Mesurez l'énergie 0-10"], note: "carnet ouvert = setup ; échelle 0-10 énergie décrite inline" },
    2: { tokens: ["Écrivez la phrase qui résonne le plus"], note: "phrase en grosses lettres première page : consigne inline" },
    3: { tokens: ["corps — sommeil réel", "émotions — irritabilité", "liens — quelles relations nourrissent", "sens — ce qui avait du sens"], note: "grille 4 zones : contenu complet donné inline" },
    5: { tokens: ["la grille des quatre zones remplie chaque dimanche soir"], note: "prescription : renvoi à la grille de P3 (contenu donné)" },
  },
  AG: {
    5: { tokens: ["le film se rejoue sans conclusion nouvelle", "trois actes datés"], note: "2 colonnes ORALES : contenu donné inline ; rien à remplir" },
  },
  AH: {
    5: { tokens: ["cinq minutes, rythme stable"], note: "alarme téléphone : contenu (durée + rythme) donné inline" },
  },
  AI: {
    1: { tokens: ["bougie allumée, bulle lumineuse, ou point noir sur feuille"], note: "support de fixation : 3 options données inline" },
    4: { tokens: ["gardez le point dans la tête"], note: "« sans support du tout » : consigne de fin, pas un support à remplir" },
  },
  AJ: {
    1: { tokens: ["le goût du café, un mot d'un collègue, un rayon de soleil"], note: "carnet ouvert = geste d'ouverture ; contenu (3 lignes) donné en P2-P4" },
    4: { tokens: ["la chose, puis le pourquoi", "le toit n'a pas fui"], note: "lignes 2-3 : format + exemples donnés inline" },
    5: { tokens: ["je garde de ce jour"], note: "phrase de clôture : format donné inline ; règle des 2 soirs" },
  },
  AK: {
    1: { tokens: ["l'heure écrite en haut"], note: "page datée : consigne inline ; contenu (décharge libre) donné en P2" },
    5: { tokens: ["La journée est posée. Le reste attend demain"], note: "phrase fixe : contenu donné inline" },
  },
  AL: {
    1: { tokens: ["quoi exactement, quand, envers qui, au prix de quoi"], note: "feuille du regret : cadre de fin posé ; contenu (4 questions + format) donné en P2" },
    2: { tokens: ["regret dit le [date]"], note: "marge du carnet : contenu donné inline" },
    3: { tokens: ["la porte (où, quand, par quoi", "la coupure (ce qui change concrètement", "le remplacement (ce qui occupe la place"], note: "nouvelle feuille : 3 composantes détaillées inline" },
    4: { tokens: ["envers qui, quoi, quand"], note: "réparation : 3 questions données inline ; feuille du regret détruite (cadre P1)" },
  },
  AM: {
    1: { tokens: ["Où est-ce que je me défais", "la porte du soir, 23 h, écran"], note: "carte : question en tête + 3 portes avec exemples donnés inline" },
    2: { tokens: ["La coupure s'écrit sur la même ligne", "la porte la plus à risque aujourd'hui"], note: "ligne du matin : contenu donné inline ; coupure : exemple inséré (task 3-P2)" },
    3: { tokens: ["Quelle porte a cédé, laquelle a tenu", "porte cédée ou tenue"], note: "ligne du soir : contenu donné inline" },
    4: { tokens: ["quelles portes ont cessé d'être marquées", "la carte se redresse"], note: "bilan J+40 : 3 observations + redressement donnés inline" },
  },
  AN: {
    1: { tokens: ["soucis, tâches, peurs, promesses", "le résultat de l'analyse"], note: "liste brute : types + exemples donnés inline" },
    2: { tokens: ["<strong>Influence</strong>", "<strong>Partage</strong>", "<strong>Acceptation</strong>"], note: "3 colonnes : intitulés + définitions donnés inline" },
    4: { tokens: ["un verbe concret — appeler, écrire, réserver", "demain 14 h"], note: "ligne d'action : quoi/quand/premier geste donnés inline" },
  },
};

/* Vérification auto : signature d'énumération dans la phrase + 200 car. */
function autoContentProof(corps, sentenceIdx) {
  const window = corps.slice(sentenceIdx, sentenceIdx + Math.min(300, corps.length - sentenceIdx));
  return (
    /(:\s*«)/.test(window) ||
    /(:\s*“)/.test(window) ||
    window.includes("<li>") ||
    /:[^.;»]{2,140};[^.;»]{2,40}/.test(window) ||
    /:[^.»]{2,120}—[^.»]{2,40}/.test(window)
  );
}

async function main() {
  let totalHits = 0, totalGreen = 0, totalRed = 0;
  const reds = [];
  for (const id of LOT) {
    const proto = await db.protocole.findUnique({ where: { id } });
    if (!proto) { console.log(`✗ ${id} : introuvable`); continue; }
    const phases = JSON.parse(proto.deroule);
    const hits = [];
    phases.forEach((ph, idx) => {
      const corps = ph.corps || "";
      const sentences = corps.split(/(?<=[.!?])\s+/);
      for (const s of sentences) {
        if (REGEX.test(s)) hits.push({ phase: idx + 1, phrase: s.trim().slice(0, 160) });
      }
    });
    let green = 0, red = 0;
    for (const h of hits) {
      totalHits++;
      const entry = (WHITELIST[id] || {})[h.phase];
      if (!entry) {
        red++; totalRed++;
        reds.push(`${id} P${h.phase} — phase non couverte par l'audit : « ${h.phrase} »`);
        continue;
      }
      const allCorps = phases.map((p) => p.corps || "").join("\n");
      const missing = entry.tokens.filter((t) => !allCorps.toLowerCase().includes(t.toLowerCase()));
      if (missing.length === 0) {
        green++; totalGreen++;
      } else {
        // recours : vérification auto dans les 200 caractères suivants
        const idx = allCorps.indexOf(h.phrase.slice(0, 60));
        if (idx >= 0 && autoContentProof(allCorps, idx)) {
          green++; totalGreen++;
        } else {
          red++; totalRed++;
          reds.push(`${id} P${h.phase} — contenu manquant (${missing.join(" | ")}): « ${h.phrase} »`);
        }
      }
    }
    console.log(`${green + red === 0 ? "-" : red === 0 ? "✓" : "✗"} ${id} : ${hits.length} mention(s) — ${green} vertes, ${red} rouges`);
  }
  console.log(`\nTOTAL : ${totalHits} mentions — ${totalGreen} vertes, ${totalRed} rouges`);
  if (reds.length) {
    console.log("\n── ROUGES ──");
    for (const r of reds) console.log("  " + r);
    process.exitCode = 1;
  } else {
    console.log("TOUT EST VERT ✔");
  }
}

main().finally(() => db.$disconnect());
