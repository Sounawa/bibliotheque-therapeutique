/**
 * CONTRAT PARTAGÉ — Protocoles Bibliothèque Thérapeutique Sounawa
 *
 * Chaque protocole = une séance COMPLETE avec déroulé minuté.
 * Le corps de chaque phase est du HTML simple : <strong>, <em>, <blockquote>,
 * séparateur de paragraphe = "<br><br>". Interdits : h2/h3/h4, ul/ol/li, tables.
 *
 * Qualité attendue (plancher 100 € de la séance guidée) :
 * - Chaque phase.corps = 60 à 160 mots d'instructions CONCRÈTES pour l'animateur :
 *   quoi faire exactement, quoi DIRE (scripts verbatim entre « guillemets »),
 *   quoi observer, quoi ne PAS faire.
 * - Les durées des phases somment la durée annoncée du protocole (±2 min).
 * - Aucune citation coranique inventée : on cite des références existantes
 *   (ex. 13:28) SANS re-transcrire le texte arabe de mémoire — on renvoie au verset.
 * - Protocoles cliniques : mention de sécurité/contre-indication obligatoire
 *   dans le champ `securite` ET rappel bref dans une phase du déroulé si pertinent.
 * - Jamais de promesse de guérison ; jamais "remplace un suivi médical".
 */

export interface Phase {
  /** Nom court de la phase, ex. "Accueil et cadre" */
  nom: string;
  /** Durée lisible, ex. "5 min" ou "3-5 min" */
  duree: string;
  /** HTML : instructions d'animation + scripts verbatim. 60-160 mots. */
  corps: string;
}

export interface ProtocoleDef {
  /** Lettre(s) du code : "A", "V", "AD1", "EN3"… */
  id: string;
  nom: string;
  /** "clinique" | "spirituel" | "pratique" */
  famille: string;
  /** Références de versets pour la voie musulmane, sinon "" */
  verset: string;
  /** Durée totale lisible, ex. "40'" */
  duree: string;
  /** L'ancienne consigne (une phrase, conservée) */
  consigne: string;
  /** 1-2 phrases : ce que la séance produit pour le participant */
  objectif: string;
  /** "· "-séparé : ex. "Pièce calme · chaise stable · carnet · stylo" */
  materiel: string;
  /** Contre-indications, garde-fous, orientation professionnelle si requise */
  securite: string;
  /** "musulman" | "universel" | "ados" | "enfants" */
  publicCible: "musulman" | "universel" | "ados" | "enfants";
  /** "Adultes", "12-17 ans", "6-11 ans (accompagné d'un parent)" */
  trancheAge: string;
  /** id du jumeau (même sujet, autre voie), sinon null */
  paire: string | null;
  /** 4 à 7 phases ordonnées, durées cohérentes avec `duree` */
  deroule: Phase[];
}

/* ─────────────────────────────────────────────────────────────────────
   EXEMPLAIRE DE CALIBRATION — Protocole A (rédigé par le coordinateur)
   Tout agent doit égaler ce niveau de précision.
   ───────────────────────────────────────────────────────────────────── */

export const PROTOCOLE_A: ProtocoleDef = {
  id: "A",
  nom: "Trauma — Le Refuge Sécurisant",
  famille: "clinique",
  verset: "13:28, 9:40",
  duree: "40' (+ 20' ouverture)",
  consigne:
    "Le verset-refuge administré à doses croissantes ; mémoire évoquée à la limite du supportable, jamais au-delà. Contre-indication : flashback quotidien — orientation psychiatre avant toute séance.",
  objectif:
    "Installer un refuge intérieur fiable (le verset 13:28 associé à la respiration) et approcher la mémoire traumatique par petites doses, toujours depuis la sécurité — jamais en force.",
  materiel:
    "Pièce calme à porte fermable · deux chaises en angle · carnet et stylo du participant · verre d'eau · liste écrite des 3 signaux d'arrêt (mains moites, souffle court, bruit blanc dans la tête)",
  securite:
    "NE PAS conduire cette séance si flashbacks quotidiens, dissociation sévère ou usage actif de substances : orientation psychiatrie/thérapie spécialisée d'abord. Ne jamais faire revivre la scène complète ; l'exposition reste fractionnée et le participant garde la main (« stop » vaut arrêt immédiat, sans justification). Séance en binôme ou supervision recommandée pour tout praticien non formé au trauma.",
  publicCible: "musulman",
  trancheAge: "Adultes",
  paire: "V",
  deroule: [
    {
      nom: "Ouverture longue — recentrage du cadre",
      duree: "20 min",
      corps:
        "Pour un protocole trauma, l'ouverture fait partie de la séance : elle installe la sécurité AVANT tout travail de mémoire.<br><br>Accueil sans précipitation : « Ici, rien ne sera forcé. Vous restez aux commandes de tout ce qui se passe. » Installez les deux chaises en angle (pas face à face — moins exposant). Verre d'eau à portée de main.<br><br>Reprenez la liste des 3 signaux d'arrêt et faites-la valider à voix haute : « Ces trois signaux, c'est vous qui les reconnaissez. S'ils apparaissent, nous stoppons, sans explication à donner. » Posez le cadre religieux en une phrase : « Le refuge que nous construisons aujourd'hui s'appuie sur le verset 13:28 — le rappel de Dieu apaise les cœurs. Ce verset sera votre point d'ancrage, à votre rythme. »",
    },
    {
      nom: "Accueil et contractualisation",
      duree: "5 min",
      corps:
        "Demandez en une question ouverte : « Où en êtes-vous depuis la dernière fois, sur une échelle de 1 à 10 ? » Notez la réponse — elle servira de repère de fin de séance.<br><br>Contractualisez la séance du jour : quelle dose de travail le participant accepte aujourd'hui ? « Aujourd'hui, on touche seulement la porte de la mémoire, pas la pièce entière. Êtes-vous d'accord sur ce périmètre ? » Si la réponse est hésitante, réduisez le périmètre à l'ancrage seul — une séance d'ancrage réussie vaut mieux qu'une exposition précipitée.",
    },
    {
      nom: "Établissement du refuge (verset + souffle)",
      duree: "8 min",
      corps:
        "Faites asseoir les deux pieds au sol, dos soutenu. Guidez la respiration : inspiration 4 temps, expiration 6 temps, 6 cycles.<br><br>Puis introduisez le verset-refuge à dose minimale : « Lisez intérieurement 13:28, une seule fois, en suivant votre expiration. » Recommencez 3 fois, en espaçant. Le corps doit rester sous le seuil d'activation : épaules basses, mâchoire libre.<br><br>Script d'installation : « Ce verset, associé à ce souffle, devient votre porte-refuge. Quand la mémoire poussera, vous n'aurez pas à combattre : vous poserez une main sur le sternum et vous réciterez. » Faites répéter le geste main-sternum + récitation intérieure une fois, à vide, pour l'encrer.",
    },
    {
      nom: "Exposition fractionnée — la porte seulement",
      duree: "12 min",
      corps:
        "Demandez au participant de choisir le fragment le PLUS léger de la mémoire (jamais le noyau). « Décrivez seulement le bord de la scène : un décor, un son, une lumière. » 2 minutes de description maximale.<br><br>Après chaque fragment : retour immédiat au refuge — main sur le sternum, 13:28 récitée deux fois, 4 respirations longues. Observez les 3 signaux d'arrêt entre chaque fragment.<br><br>Si un signal apparaît : STOP complet, retour au présent par les 5 sens (ce que vous voyez, entendez, sentez sous les pieds). Ne jamais pousser : « Le travail se fait dans la sécurité, sinon il se dérobe. » Deux fragments suffisent à une séance.",
    },
    {
      nom: "Intégration — nommer sans rouvrir",
      duree: "10 min",
      corps:
        "Sortie du travail de mémoire, explicitement : « Nous remettons le reste derrière la porte. Elle ferme. Le verset reste avec vous. »<br><br>Écriture d'intégration (5 min, carnet) : le participant note en 3 phrases — ce que j'ai touché aujourd'hui, ce qui m'a aidé, ce que je demande à Dieu pour la prochaine étape. Ne relisez pas à voix haute : le carnet reste sien.<br><br>Reliez l'expérience au cadre spirituel sans surinterpréter : « Vous n'avez pas fui la mémoire, vous l'avez approchée depuis un refuge. C'est exactement ce que fait le croyant : il ne nie pas l'épreuve, il l'aborde accompagné. »",
    },
    {
      nom: "Clôture et pont vers la semaine",
      duree: "5 min",
      corps:
        "Reprenez l'échelle 1-10 du début et comparez à voix haute — l'écart, s'il est modeste, se souligne : « De 6 à 5, c'est une marche gagnée. »<br><br>Prescription de la semaine, en doses : main sur le sternum + 13:28, deux fois par jour (matin et avant le coucher), 2 minutes à chaque fois — SANS évoquer la mémoire hors séance. « Le refuge s'entraîne à vide ; il sera solide quand la mémoire viendra. »<br><br>Fixez le rendez-vous suivant et rappelez la consigne d'alerte : si flashbacks quotidiens apparaissent entre deux séances, contact avant de poursuivre. Terminez par une munajat brève et silencieuse, chacun pour soi.",
    },
  ],
};
