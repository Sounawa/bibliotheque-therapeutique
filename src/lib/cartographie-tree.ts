// Arbre d'aiguillage — Cartographie du Cœur v3.1
// Audit 2025 : verdicts cliquables, références vérifiées en base, voies musulmane ET laïque.
import type { View } from "@/lib/store";

export interface VerdictLink {
  label: string;
  view: View;
}

export interface VerdictNode {
  titre: string;
  text: string;
  comb?: string;
  garde?: string;
  links?: VerdictLink[];
}

export interface TreeNode {
  q?: string;
  reps?: { t: string; go: string }[];
  verdict?: VerdictNode;
  retry?: boolean;
}

export const TREE: Record<string, TreeNode> = {
  start: {
    q: "Pour commencer : votre cœur est-il en sécurité ?",
    reps: [
      {
        t: "Oui — je tiens debout, c'est un trouble intérieur ou une habitude à travailler",
        go: "nature",
      },
      {
        t: "Non — détresse forte, boucle rituelle, substances, ou pensées pesantes",
        go: "triage",
      },
    ],
  },
  triage: {
    verdict: {
      titre: "Clinicien d'abord — la formation ensuite",
      text: "La sécurité passe avant tout chemin spirituel : médecin traitant ou psychologue en première ligne. Puis, en relais et sans se substituer au soin : Qalb Salim (assainissement en 12 séances calmes) comme porte, et la Comptabilité du Cœur en mode minimum (R1 seul, 21 jours). Le site n'est pas un premier soin.",
      comb: "Qalb Salim + Comptabilité (mode minimum) — sous regard clinicien",
      garde:
        "Triage non négociable (hérité de Qalb Salim) : boucle de waswas > 1 h/jour, addiction aux substances, dépression modérée et plus → prise en charge clinique. Pas d'exception, aucun diplôme ne la court-circuite.",
      links: [
        { label: "Les 12 séances de Qalb Salim", view: { name: "bibliotheque", tab: "seances" } },
        {
          label: "Podcast La Comptabilité du Cœur (30 épisodes)",
          view: { name: "podcast-show", slug: "comptabilite-podcast" },
        },
      ],
    },
    retry: true,
  },
  nature: {
    q: "De quelle famille est le trouble ?",
    reps: [
      {
        t: "Une émotion qui me dépasse (colère, tristesse, anxiété, peur, honte, jalousie…)",
        go: "emotion",
      },
      {
        t: "Une habitude qui me tient (téléphone, écrans, nourriture, contenus…) ou une addiction vraie",
        go: "addiction",
      },
      {
        t: "Un rapport aux autres qui se tend (couple, enfants, rancune, image…)",
        go: "foyer",
      },
      {
        t: "Une maladie spirituelle du moi-même (orgueil, ostentation, waswas, sécheresse…)",
        go: "esprit",
      },
      {
        t: "Une épreuve qui m'ébranle (deuil, maladie, perte, épuisement)",
        go: "epreuve",
      },
    ],
  },
  emotion: {
    q: "L'émotion est-elle constante ou vient-elle par vagues ?",
    reps: [
      { t: "Plutôt constante — un fond, chaque jour", go: "fond" },
      { t: "Par vagues ou par déclencheurs — elle culmine puis redescend", go: "vague" },
    ],
  },
  fond: {
    verdict: {
      titre: "Qalb Salim en porte — la Comptabilité en maintenance",
      text: "Les émotions constantes veulent un assainissement progressif, pas une inspection rude : Qalb Salim — 12 séances de 90 minutes, 27 maladies adressées une à une — puis capstone : à la séance 12, bascule naturelle vers la Comptabilité du Cœur (registres 1 et 2) pour tenir l'état.",
      comb: "Qalb Salim (toutes séances) → Comptabilité (R1+R2, R3 dès stabilisation)",
      garde:
        "Si le fond devient lourd ou engourdissant (anhédonie, perte d'intérêt durable), c'est un indicateur clinique : médecin.",
      links: [
        { label: "Les 12 séances de l'assainissement", view: { name: "bibliotheque", tab: "seances" } },
        { label: "Podcast Qalb Salim (30 épisodes)", view: { name: "podcast-show", slug: "qalb-salim-podcast" } },
        {
          label: "Podcast Comptabilité du Cœur — la maintenance",
          view: { name: "podcast-show", slug: "comptabilite-podcast" },
        },
      ],
    },
    retry: true,
  },
  vague: {
    verdict: {
      titre: "Protocole ciblé — puis Qalb Salim",
      text: "Pour les vagues (colère, anxiété, culpabilité, tristesse…), un protocole de séance ciblé existe dans la Bibliothèque — 7 jours de R1 ciblée, audit R2 le soir, puis Qalb Salim pour la racine à moyen terme. Pour envie, orgueil et honte : les cartes de l'état de la Cartographie donnent le remède page par page.",
      comb: "Protocole ciblé (colère / anxiété / culpabilité / tristesse) + Qalb Salim (la séance correspondante)",
      garde:
        "Crise déclenchée plus de 3 fois dans la semaine : écrire la fiche-code, ne pas empiler les protocoles.",
      links: [
        { label: "Colère — voie musulmane : Le Miroir Relationnel", view: { name: "protocoles", openId: "D" } },
        { label: "Colère — voie laïque : Le Mécanisme Sous le Volcan", view: { name: "protocoles", openId: "Y" } },
        { label: "Anxiété — voie musulmane : La Présence Apaisante", view: { name: "protocoles", openId: "B" } },
        { label: "Anxiété — voie laïque : La Résilience Par le Souffle", view: { name: "protocoles", openId: "W" } },
        { label: "Peur — voie musulmane : Le Spectre", view: { name: "protocoles", openId: "G" } },
        { label: "Peur — voie laïque : Descendre du Spectre", view: { name: "protocoles", openId: "AB" } },
        { label: "Dépression — voie musulmane : L'Aube après la Nuit", view: { name: "protocoles", openId: "C" } },
        { label: "Dépression — voie laïque : Reconstruire le Fil", view: { name: "protocoles", openId: "X" } },
        { label: "Culpabilité — voie musulmane : Le Poids du Passé", view: { name: "protocoles", openId: "K" } },
        { label: "Culpabilité — voie laïque : Réparer et se Libérer", view: { name: "protocoles", openId: "AG" } },
        { label: "Estime — voie musulmane : La Juste Valeur", view: { name: "protocoles", openId: "E" } },
        { label: "Estime — voie laïque : La Valeur Propre", view: { name: "protocoles", openId: "Z" } },
        { label: "Solitude — voie musulmane : Le Retour à Soi", view: { name: "protocoles", openId: "H" } },
        { label: "Solitude — voie laïque : Le Cercle et le Centre", view: { name: "protocoles", openId: "AC" } },
        {
          label: "Podcast Comptabilité du Cœur — R1 ciblée",
          view: { name: "podcast-show", slug: "comptabilite-podcast" },
        },
      ],
    },
    retry: true,
  },
  addiction: {
    q: "Écran/contenu — ou substance ?",
    reps: [
      { t: "Écrans, téléphone, réseaux, contenus — habitude forte", go: "ecran" },
      { t: "Substance (tabac, alcool, drogues) — addiction vraie", go: "substance" },
    ],
  },
  ecran: {
    verdict: {
      titre: "Madārij al-Qalb en porte — la Comptabilité en régime",
      text: "La dérive d'écran est une histoire de porte : Madārij fait réhabiter les seuils (porte du foyer, porte du regard) — la Comptabilité tient le régime quotidien (R1 sur la première minute allumée, fenêtre fixe, mini-rituel de passage). Le podcast Madārij (22 épisodes, trois niveaux : l'Assise, la Contemplation, la Transmission) accompagne l'adulte ; pour les 7-17 ans, le podcast Qalb Salim (série enfants) et la Comptabilité (ados, enfants) prennent le relais.",
      comb: "Madārij al-Qalb + Comptabilité (R1+R2) ; podcast famille si 7-17 ans",
      garde:
        "Si le contenu est compulsif au point de manger les nuits et les actes — clinicien ; la formation reste compagnon, pas combat.",
      links: [
        { label: "Podcast Madārij al-Qalb — famille (22 épisodes)", view: { name: "podcast-show", slug: "madarij-podcast" } },
        {
          label: "Podcast Comptabilité du Cœur — le régime quotidien",
          view: { name: "podcast-show", slug: "comptabilite-podcast" },
        },
        { label: "Ados : Défaire la boucle du scroll", view: { name: "protocoles", openId: "AD4" } },
      ],
    },
    retry: true,
  },
  substance: {
    verdict: {
      titre: "Médecin en première ligne — formations en compagnie",
      text: "Toute addiction aux substances exige une prise en charge médicale (médecin traitant, addictologue) : elle n'est pas un manquement de foi, c'est une maladie. En relais, aux côtés du soin et jamais à sa place : le protocole addictions (voie musulmane : La Soif de l'Âme ; voie laïque : Retrouver sa Source Interne) — plan 40 jours — et le podcast Qalb Salim pour tenir la durée.",
      comb: "Clinicien → protocole addictions (I / AE) + Qalb Salim + Madārij en appui",
      garde:
        "Aucune promesse de guérison spirituelle ne peut être donnée pour une substance — c'est une règle des formations, pas une prudence.",
      links: [
        { label: "Addictions — voie musulmane : La Soif de l'Âme", view: { name: "protocoles", openId: "I" } },
        { label: "Addictions — voie laïque : Retrouver sa Source Interne", view: { name: "protocoles", openId: "AE" } },
        { label: "Podcast Qalb Salim (30 épisodes)", view: { name: "podcast-show", slug: "qalb-salim-podcast" } },
      ],
    },
    retry: true,
  },
  foyer: {
    verdict: {
      titre: "PARTIE 6 de la Comptabilité — puis Madārij en rituel familial",
      text: "Les tensions de foyer trouvent leur grammaire dans les 8 règles et la partie 6 : règle du couple (zéro trophée), une phrase au foyer, le tiroir sacré, le mini-carnet de l'enfant. Madārij en fait le rituel (podcast 22 épisodes en trois niveaux). Pour la rancune : la séance 11 — ʿafw (le pardon et la libération) de Qalb Salim.",
      comb: "Comptabilité (Partie 6 + R6-R8) + Madārij (rituels de la porte et du seuil)",
      garde:
        "Violence, y compris verbale habituelle ou contrôle : protection et conseil tiers — le foyer n'est pas un théâtre de démonstration spirituelle.",
      links: [
        { label: "Podcast Madārij al-Qalb — famille (22 épisodes)", view: { name: "podcast-show", slug: "madarij-podcast" } },
        { label: "Séance 11 — ʿafw : le pardon et la libération", view: { name: "bibliotheque", tab: "seances" } },
        {
          label: "Podcast Comptabilité du Cœur — les règles du foyer",
          view: { name: "podcast-show", slug: "comptabilite-podcast" },
        },
      ],
    },
    retry: true,
  },
  esprit: {
    q: "Quelle est la pointe la plus présente ?",
    reps: [
      { t: "Le regard des autres (ostentation, image) ou le regard sur soi (orgueil)", go: "regard" },
      { t: "Les doutes et les boucles (waswas, scrupules) ou la sécheresse", go: "boucle" },
    ],
  },
  regard: {
    verdict: {
      titre: "Comptabilité du Cœur, œuvre vive — double remède paginé",
      text: "L'arbre-racine du maître (TT p. 232) : l'amour de la renommée est la tête des fléaux ; le remède complet est paginé (cacher les œuvres + surveiller l'intention dans le secret, TT p. 386-389 ; trois degrés de gravité TT p. 250). C'est exactement le cœur de la Comptabilité du Cœur : Registres 1-2-3 avec fiches-codes. En amont, la séance 6 — al-ikhlās (la sincérité) de Qalb Salim.",
      comb: "Comptabilité (cœur complet) ; Qalb Salim séance 6 (sincérité) en amont",
      garde:
        "Ne jamais rendre public le registre — la vertu exhibée est le vecteur même de la maladie.",
      links: [
        {
          label: "Podcast La Comptabilité du Cœur (30 épisodes)",
          view: { name: "podcast-show", slug: "comptabilite-podcast" },
        },
        { label: "Séance 6 — al-ikhlās : la sincérité", view: { name: "bibliotheque", tab: "seances" } },
      ],
    },
    retry: true,
  },
  boucle: {
    verdict: {
      titre: "Boucle & scrupules — la Comptabilité au quotidien — ou la voie longue",
      text: "Waswas/scrupules : la Comptabilité en mode quotidien (fiche-code à chaque déclenchement, prescription minimale, limites dures : une seule ablution, une seule prière, R3 interdit). La séance 9 — al-muhasabah (l'auto-examen) tient le cadre sans nourrir la boucle. Triage clinicien dès que la boucle dépasse l'heure. Sécheresse / volonté d'approfondir : l'Alchimie du Miroir (podcast de 39 épisodes) est la voie longue — le monde intérieur comme œuvre, au-delà de la maintenance.",
      comb: "Comptabilité (mode quotidien) + Qalb Salim séance 9 OU Alchimie du Miroir (approfondissement)",
      garde:
        "Waswas : R3 interdit, une seule ablution, une seule prière — les limites ne se négocient pas.",
      links: [
        { label: "Séance 9 — al-muhasabah : l'auto-examen", view: { name: "bibliotheque", tab: "seances" } },
        {
          label: "Podcast La Comptabilité du Cœur (30 épisodes)",
          view: { name: "podcast-show", slug: "comptabilite-podcast" },
        },
        {
          label: "Podcast L'Alchimie du Miroir — voie longue (39 épisodes)",
          view: { name: "podcast-show", slug: "alchimie-podcast" },
        },
      ],
    },
    retry: true,
  },
  epreuve: {
    verdict: {
      titre: "Le temps de l'épreuve — Qalb Salim et le protocole deuil",
      text: "L'épreuve n'est pas un échec de la formation : Qalb Salim la prend de front (séance 3 — as-sabr, la belle patience ; séance 11 — ʿafw). Comptabilité : registre R2 à l'épreuve (localiser, clôturer par l'espérance) et le protocole deuil — voie musulmane : La Mer de l'Âme ; voie laïque : Traverser la Marée — puis mode minimum en sas de repos.",
      comb: "Qalb Salim (séances 3 et 11) + Comptabilité (R2 + protocole deuil F/AA)",
      garde:
        "Deuil profond ou données sombres : entourage humain et si utile clinicien — la chapelle du cœur s'ouvre, parfois en compagnie.",
      links: [
        { label: "Deuil — voie musulmane : La Mer de l'Âme", view: { name: "protocoles", openId: "F" } },
        { label: "Deuil — voie laïque : Traverser la Marée", view: { name: "protocoles", openId: "AA" } },
        { label: "Séance 3 — as-sabr : la belle patience", view: { name: "bibliotheque", tab: "seances" } },
        { label: "Podcast Qalb Salim (30 épisodes)", view: { name: "podcast-show", slug: "qalb-salim-podcast" } },
      ],
    },
    retry: true,
  },
};
