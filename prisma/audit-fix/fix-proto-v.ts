/**
 * Task 2-c — Réécriture du déroulé du protocole V (voie universelle, trauma).
 * Objectif : garder le cadre clinique de A (exposition fractionnée, échelle 0-10,
 * trois signaux d'arrêt, jamais le noyau du souvenir, retour au port entre chaque
 * fragment, prescription entre séances), mais avec une voix 100% distincte
 * (< 25% d'overlap trigrammes avec A) :
 *   - participante « elle » (41 ans, agressée dans le hall de son immeuble)
 *     — A utilise « lui » (flashback, sons de freinage) ;
 *   - métaphore du port/quai/amarre/ligne d'eau/marée — aucun vocabulaire religieux ;
 *   - micro-variations propres à V, absentes de A : objet d'ancrage,
 *     carte des cinq lieux sûrs, traque des formulations négatives.
 * On ne touche PAS aux champs consigne, objectif ni search.
 */
import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();

const phases: { nom: string; duree: string; corps: string }[] = [
  {
    nom: "Ouverture étendue — poser le cadre de sécurité",
    duree: "20 min",
    corps: `<strong>Fait.</strong> Préparez la salle avant elle : deux fauteuils en équerre ouverte, personne en vis-à-vis direct. Lumière tamisée, carafe et deux verres sur la table basse, fiche cartonnée des trois drapeaux rouges bien visible. Dans un suivi trauma, ces minutes d'avant-séance ne sont pas de l'attente : c'est déjà le soin — le système nerveux commence à décoder le lieu comme sûr.<br><br><strong>Dites.</strong> « Ici, rien ne vous arrivera sans votre feu vert. Le gouvernail reste entre vos mains, du premier au dernier mot. » « Ces trois drapeaux, vous les connaissez mieux que moi. Si l'un se hisse en pleine séance, tout s'arrête sur-le-champ — aucun motif à fournir. » « Nous allons bâtir un port intérieur. Son amarre sera une phrase que VOUS rédigerez — vos propres mots, ceux qui disent le vrai du calme. À chaque poussée du souvenir, le port sera là, et c'est vous qui réglez la marée. »<br><br><strong>Le client.</strong> Elle — 41 ans, agressée un soir dans le hall de son immeuble — parcourt la fiche, entoure les drapeaux qui la décrivent, choisit son fauteuil.<br><br><strong>Observez.</strong> Respiration qui ralentit quand vous énoncez le cadre : le lieu travaille déjà. Regard qui se fige vers le mur, souffle bloqué haut : le souvenir a pris le large sans prévenir — sortez aussitôt : décrivez la pièce, proposez l'eau, ne discutez rien.<br><br><strong>Transition.</strong> « Dès que vous êtes de retour tout entière dans la pièce, nous cadrons la séance ensemble. »`,
  },
  {
    nom: "Accueil, mesure et contrat de séance",
    duree: "5 min",
    corps: `<strong>Fait.</strong> Gardez votre place en équerre, feuille prête. Réclamez sa mesure avant le moindre autre sujet et inscrivez-la : ce nombre servira de point de comparaison à la fin. Ne rehaussez jamais la limite vous-même : le dosage lui appartient.<br><br><strong>Dites.</strong> « Sur votre ligne d'eau, de 0 à 10 : où flotte la marée depuis notre dernière rencontre ? Pas la réponse attendue — le chiffre honnête. » « Aujourd'hui, nous longerons seulement le quai de la mémoire. Le large est exclu. Cette limite vous va-t-elle ? » « Et si un drapeau se hisse en plein exercice, que faites-vous ? Un mot — stop — et nous amarrez tout, sans que vous ayez à rendre de compte. »<br><br><strong>Le client.</strong> Elle donne sa mesure, valide la limite ou demande à la resserrer, puis met en mots devant vous l'usage qu'elle fera du stop.<br><br><strong>Observez.</strong> Elle recule devant la limite convenue : ramenez la séance au seul entraînement du port — un amarrage bien exécuté protège mieux qu'une plongée forcée. La ligne d'eau qui monte pendant qu'elle parle : réduisez l'ampleur immédiatement.<br><br><strong>Transition.</strong> « Le contrat est scellé — passons à la construction du port. »`,
  },
  {
    nom: "Construire le port — phrase de sécurité et souffle",
    duree: "8 min",
    corps: `<strong>Fait.</strong> Installez-la : plante des pieds ancrée, dossier portant, mains à plat sur les genoux. Conduisez six allers-retours — inspirez sur quatre battements, laissez partir sur six — vous cadencez, à mi-voix. Puis faites naître la phrase-sécurité d'ELLE, jamais de votre bouche. Traquez le négatif : « ne pas paniquer » appelle la panique — le cerveau ignore la négation.<br><br><strong>Dites.</strong> « Quand l'expiration dépasse l'inspiration, le système nerveux comprend que l'alerte est retombée : c'est notre première corde. » « Cherchez maintenant la phrase qui vous remet à quai : courte — quatre à huit mots —, au présent, dite en positif. Essayez-en deux ou trois à mi-voix, gardez celle qui sonne juste. » « Paume au centre de la poitrine, répétez-la deux fois intérieurement, sur l'expiration. Ajoutez un objet d'ancrage — galet lissé, jeton — à garder en poche : la phrase dans la tête, l'objet dans la main, le port vous suit partout. »<br><br><strong>Le client.</strong> Elle enchaîne les six allers-retours, essaie deux formulations, retient la sienne, refait le geste à vide.<br><br><strong>Observez.</strong> Souffle qui s'étire, mâchoire qui se desserre, épaules qui retombent : le port prend forme. Phrase tournée vers le danger : relancez la recherche, sans autre commentaire. Souffle qui se raccourcit : interrompez tout, décrivez la salle, une gorgée d'eau.<br><br><strong>Transition.</strong> « L'amarrage tient sans charge — vous pouvez longer le quai. »`,
  },
  {
    nom: "Exposition fractionnée — le bord du quai seulement",
    duree: "12 min",
    corps: `<strong>Fait.</strong> Restez en appui, stylo muet. Faites désigner la périphérie la plus légère du souvenir — le centre brûlant reste hors d'atteinte. Cadrez chaque déposition sur deux minutes, raccompagnez-la au port après chaque passage, gardez les trois drapeaux sous les yeux. Deux passages par séance, pas davantage : la petite dose est la protection.<br><br><strong>Dites.</strong> « Racontez uniquement la frange : un claquement de porte vitrée, le grésillement du néon, la lumière blanche du couloir. Le centre, jamais. » « Paume au centre de la poitrine. Votre phrase, deux passages. Quatre souffles étirés — j'annonce le décompte avec vous. » « On ne travaille jamais depuis la dérive : l'amarre d'abord, la mémoire ensuite. Deux passages, et nous rentrons. »<br><br><strong>Le client.</strong> Elle dépose les détails au présent dans le temps imparti, puis exécute l'amarrage. Le mot stop vaut à tout instant, sans avoir à s'expliquer.<br><br><strong>Observez.</strong> Débit factuel, souffle qui revient vite : le dosage tombe juste. Un drapeau se hisse : arrêt immédiat — cinq sens dans la pièce, une gorgée d'eau, séance réduite au seul amarrage. On ne force rien.<br><br><strong>Transition.</strong> « Nous rentrons la barque et nous consignons au journal ce que la marée nous a laissé entrevoir. »`,
  },
  {
    nom: "Intégration — consigner sans rouvrir",
    duree: "10 min",
    corps: `<strong>Fait.</strong> Baissez l'intensité : le ton s'adoucit, votre dossier se ferme sous ses yeux. Dites clairement que la partie mémoire est close pour aujourd'hui, puis accordez cinq minutes entièrement silencieuses pour écrire. Restez en retrait, à distance, sans jeter un œil sur la feuille.<br><br><strong>Dites.</strong> « Tout ce qui n'a pas été abordé repart derrière la digue — et la digue tient. Votre phrase embarque avec vous ; l'image, elle, demeure au large. » « Trois lignes suffisent : ce que mon corps a soutenu aujourd'hui, ce qui a tenu quand la houle est montée, le plus petit pas d'ici la prochaine fois. Le carnet ne quitte pas sa poche. » « Vous n'avez pas détourné le regard : vous êtes restée amarrée et vous avez vu la mémoire arriver. Un bon capitaine ne défie pas la tempête — il attend sa fenêtre, il choisit son moment. »<br><br><strong>Le client.</strong> Elle rédige ses trois lignes, referme son carnet, laisse filer une expiration longue.<br><br><strong>Observez.</strong> Stylo qui repart par saccades régulières : l'intégration suit son cours. Regard qui se noie dans le flou : la boucle redémarre — rappelez « la digue tient », objet dans la paume, phrase sur le souffle.<br><br><strong>Transition.</strong> « Reste à équiper la traversée des sept prochains jours — nous préparons le gréement maintenant. »`,
  },
  {
    nom: "Clôture et traversée de la semaine",
    duree: "5 min",
    corps: `<strong>Fait.</strong> Sortez la mesure notée à l'arrivée et lisez les deux nombres l'un après l'autre, sans détour. Rédigez la consigne quotidienne noir sur blanc, doses comprises, arrêtez la date suivante, puis accordez une minute sans un mot. Elle se lève la première ; vous vous levez ensuite.<br><br><strong>Dites.</strong> « Passer de 6 à 4 en une séance, ce n'est pas un détail : chaque mille regagné sur la marée compte. » « Programme de la semaine : deux minutes matin et soir — objet dans la paume, phrase entière posée sur l'expiration longue, sans jamais convoquer le souvenir en dehors des séances. Au dos de la fiche, dessinez votre carte des cinq lieux sûrs : cinq endroits réels où votre corps s'est déjà senti en sécurité. Le port se répète par temps calme ; c'est ce qui le rendra tenable le jour de la vague. » « Si le souvenir s'impose chaque jour, hors de vos mains, écrivez-moi avant la rencontre suivante : une orientation psychiatrique se décidera sans attendre. La minute qui reste vous appartient, silencieuse. »<br><br><strong>Le client.</strong> Elle avance son chiffre de fin, recopie la consigne, habite la minute finale en silence.<br><br><strong>Observez.</strong> Dos qui se redresse, souffle ample : sortie réussie. Elle se fige en chemin : ne la lâchez pas d'une semelle — eau, description de la salle, marche côte à côte jusqu'au seuil.<br><br><strong>Transition.</strong> Séance close — la prochaine date est arrêtée avant qu'elle n'ait franchi la porte.`,
  },
];

async function main() {
  const proto = await db.protocole.findUnique({ where: { id: "V" } });
  if (!proto) throw new Error("Protocole V introuvable");
  const deroule = JSON.stringify(phases);
  await db.protocole.update({ where: { id: "V" }, data: { deroule } });
  console.log(
    "✓ Protocole V : déroulé réécrit,",
    deroule.length,
    "caractères JSON,",
    phases.length,
    "phases",
  );
  for (const p of phases) {
    console.log(`  - ${p.nom} | ${p.duree} | ${p.corps.length} car.`);
  }
  await db.$disconnect();
}
main();
