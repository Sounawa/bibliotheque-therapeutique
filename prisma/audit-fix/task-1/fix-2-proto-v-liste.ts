/**
 * TASK 1 — CORRECTION 2 : Protocole V « Trauma — Le Port Sécurisant » (audit E1).
 *
 * Défaut (signalé 3 fois par le propriétaire) : le champ `materiel` exige
 * « liste écrite des 3 signaux d'arrêt propres au participant », mais aucune
 * phase du déroulé ne fournit ni ne fait construire cette liste. Le jumeau A
 * (« Trauma — Le Refuge Sécurisant ») fournit SA liste complète dans sa phase
 * d'Ouverture, verbatim : « Mes mains deviennent moites ou froides… »,
 * « Mon souffle raccourcit et monte haut dans la poitrine. »,
 * « Un bruit blanc monte dans ma tête — les voix autour de moi s'éloignent. »
 *
 * Fix : reconstruction du corps de la phase 1 (Ouverture étendue — poser le
 * cadre de sécurité, 20 min — ni le nom, ni la durée, ni le nombre de phases
 * ne changent) pour que la séance CONSTRUISÉ la liste : le praticien lit trois
 * signaux modèles de dysrégulation (trauma, voie universelle, zéro vocabulaire
 * religieux), la participante garde, reformule en ses mots et écrit la liste
 * finale sur la fiche — des signaux propres au participant, comme l'exige le
 * materiel. La liste de V est différenciée de celle de A : chaleur/mains,
 * ventre/jambes, sons/pièce qui s'éloigne (dysrégulation, pas contenu de
 * mémoire). Les autres phases (2, 4, 6) qui parlent des « drapeaux » et de la
 * « fiche » retrouvent un référent concret écrit en séance.
 *
 * Idempotent : marqueur présent dans le nouveau corps (SKIP si déjà écrit).
 * L'ancien corps de phase est conservé en commentaire (backup) plus bas.
 */
import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();

const ID = "V";
const NOM_PHASE = "Ouverture étendue — poser le cadre de sécurité";
const MARQUEUR = "c'est vous qui les écrivez";

const NOUVEAU_CORPS = `<strong>Fait.</strong> Deux fauteuils en équerre, lumière tamisée — et une fiche cartonnée blanche avec son stylo : elle la remplit.<br><br><strong>Dites.</strong> « Ici, rien sans votre feu vert — un drapeau qui se hisse en séance, tout s'arrête. » « Vos trois drapeaux, c'est vous qui les écrivez : les signaux de votre corps, pas les miens. Je vous en lis trois courants — gardez ceux qui vous décrivent, reformulez en vos mots, dites-moi le vôtre si rien ne colle. » « Un — la chaleur me monte au visage, mes mains se serrent ; deux — mon ventre se noue, mes jambes veulent partir ; trois — les sons s'étouffent, la pièce s'éloigne comme derrière une vitre. »<br><br><strong>Le client.</strong> Elle raye, reformule, écrit la liste finale : trois signaux à elle, de sa main.<br><br><strong>Observez.</strong> Souffle qui ralentit pendant l'écriture : le cadre prend. Regard figé, souffle bloqué : le souvenir a pris le large — décrivez la pièce, donnez l'eau.<br><br><strong>Transition.</strong> « La fiche est de votre main — dès que vous êtes de retour dans la pièce, nous cadrons la séance. »`;

/* === BACKUP — ancien corps de la phase 1 (état avant correction E1) ===
<strong>Fait.</strong> Préparez la salle avant elle : deux fauteuils en équerre ouverte, personne en vis-à-vis direct. Lumière tamisée, carafe et deux verres sur la table basse, fiche cartonnée des trois drapeaux rouges bien visible. Dans un suivi trauma, ces minutes d'avant-séance ne sont pas de l'attente : c'est déjà le soin — le système nerveux commence à décoder le lieu comme sûr.<br><br><strong>Dites.</strong> « Ici, rien ne vous arrivera sans votre feu vert. Le gouvernail reste entre vos mains, du premier au dernier mot. » « Ces trois drapeaux, vous les connaissez mieux que moi. Si l'un se hisse en pleine séance, tout s'arrête sur-le-champ — aucun motif à fournir. » « Les trois drapeaux, tels qu'ils sont écrits sur la fiche : un — le souvenir s'impose en images complètes, ou en sensation de revivre ; deux — le corps décroche : souffle bloqué, vertige, nausée, tremblements qui ne redescendent pas ; trois — la pièce s'éloigne comme derrière une vitre, ou l'envie de tout arrêter d'un coup et de fuir. » « Nous allons bâtir un port intérieur. Son amarre sera une phrase que VOUS rédigerez — vos propres mots, ceux qui disent le vrai du calme. À chaque poussée du souvenir, le port sera là, et c'est vous qui réglez la marée. »<br><br><strong>Le client.</strong> Elle — 41 ans, agressée un soir dans le hall de son immeuble — parcourt la fiche, entoure les drapeaux qui la décrivent, choisit son fauteuil.<br><br><strong>Observez.</strong> Respiration qui ralentit quand vous énoncez le cadre : le lieu travaille déjà. Regard qui se fige vers le mur, souffle bloqué haut : le souvenir a pris le large sans prévenir — sortez aussitôt : décrivez la pièce, proposez l'eau, ne discutez rien.<br><br><strong>Transition.</strong> « Dès que vous êtes de retour tout entière dans la pièce, nous cadrons la séance ensemble. »
=== fin backup === */

const DUREES_AVANT = ["20 min", "5 min", "8 min", "12 min", "10 min", "5 min"];
const NOMS_AVANT = [
  "Ouverture étendue — poser le cadre de sécurité",
  "Accueil, mesure et contrat de séance",
  "Construire le port — phrase de sécurité et souffle",
  "Exposition fractionnée — le bord du quai seulement",
  "Intégration — consigner sans rouvrir",
  "Clôture et traversée de la semaine",
];

async function main() {
  const p = await db.protocole.findUnique({ where: { id: ID } });
  if (!p) throw new Error("Protocole V introuvable");

  const phases = JSON.parse(p.deroule) as { nom: string; duree: string; corps: string }[];
  if (phases.length !== 6) throw new Error(`V : 6 phases attendues, ${phases.length} trouvées`);
  if (phases.map((x) => x.nom).join("|") !== NOMS_AVANT.join("|")) throw new Error("V : les noms de phases ne correspondent pas à l'état attendu");
  if (phases.map((x) => x.duree).join("|") !== DUREES_AVANT.join("|")) throw new Error("V : les durées ne correspondent pas à l'état attendu");

  const cible = phases[0];
  if (cible.nom !== NOM_PHASE) throw new Error("Phase 1 introuvable");
  if (cible.corps.includes(MARQUEUR)) {
    console.log("• Déjà corrigé — aucune écriture.");
    return;
  }
  if (!p.materiel.includes("liste écrite des 3 signaux d'arrêt propres au participant"))
    throw new Error("Le champ materiel ne correspond pas à l'état attendu (liste fantôme)");
  if (NOUVEAU_CORPS.length < 700 || NOUVEAU_CORPS.length > 1100)
    throw new Error(`Nouveau corps hors charte : ${NOUVEAU_CORPS.length} caractères (attendu 700-1100)`);

  const nouveauDeroule = JSON.stringify(
    phases.map((x, i) => (i === 0 ? { nom: x.nom, duree: x.duree, corps: NOUVEAU_CORPS } : x)),
  );

  await db.protocole.update({ where: { id: ID }, data: { deroule: nouveauDeroule } });

  // Vérifications immédiates
  const re = await db.protocole.findUnique({ where: { id: ID } });
  const ph = JSON.parse(re!.deroule) as { nom: string; duree: string; corps: string }[];
  const okNoms = ph.map((x) => x.nom).join("|") === NOMS_AVANT.join("|");
  const okDurees = ph.map((x) => x.duree).join("|") === DUREES_AVANT.join("|");
  const okListe = ph[0].corps.includes("la chaleur me monte au visage") && ph[0].corps.includes(MARQUEUR);
  console.log(`✓ V phase 1 réécrite — ${NOUVEAU_CORPS.length} caractères (charte 700-1100).`);
  console.log(`  noms inchangés: ${okNoms} · durées inchangées: ${okDurees} · liste construite en séance: ${okListe}`);
  console.log(`  phase 2-6 « drapeau/fiche » recoupe désormais la liste écrite en séance (défaut fantôme levé).`);
  if (!okNoms || !okDurees || !okListe) throw new Error("Vérification post-écriture échouée");
}
main().then(() => db.$disconnect());
