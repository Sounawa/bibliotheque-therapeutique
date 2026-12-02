// Arbre d’aiguillage — Cartographie du Cœur v3 (extrait de la source audité)
export const TREE: Record<string, any> = {
  "start": {
    "q": "Pour commencer : votre cœur est-il en sécurité ?",
    "reps": [
      {
        "t": "Oui — je tiens debout, c'est un trouble intérieur ou une habitude à travailler",
        "go": "nature"
      },
      {
        "t": "Non — détresse forte, boucle rituelle, substances, ou pensées pesantes",
        "go": "triage"
      }
    ]
  },
  "triage": {
    "verdict": {
      "titre": "Clinicien d'abord — la formation ensuite",
      "text": "La sécurité passe avant tout chemin spirituel : médecin traitant ou psychologue en première ligne. Puis, en relais et sans se substituer au soin : Qalb Salim (assainissement en 12 séances calmes) comme porte, et la Comptabilité du Cœur en mode minimum (R1 seul, 21 jours). Le site n'est pas un premier soin.",
      "comb": "Qalb Salim + Comptabilité (mode minimum) — sous regard clinicien",
      "garde": "Triage non négociable (hérité de Qalb Salim) : boucle de waswas > 1 h/jour, addiction aux substances, dépression modérée et plus → prise en charge clinique. Pas d'exception, aucun diplôme ne la court-circuite."
    },
    "retry": true
  },
  "nature": {
    "q": "De quelle famille est le trouble ?",
    "reps": [
      {
        "t": "Une émotion qui me dépasse (colère, tristesse, anxiété, peur, honte, jalousie…)",
        "go": "emotion"
      },
      {
        "t": "Une habitude qui me tient (téléphone, écrans, nourriture, contenus…) ou une addiction vraie",
        "go": "addiction"
      },
      {
        "t": "Un rapport aux autres qui se tend (couple, enfants, rancune, image…)",
        "go": "foyer"
      },
      {
        "t": "Une maladie spirituelle du moi-même (orgueil, ostentation, waswas, sécheresse…)",
        "go": "esprit"
      },
      {
        "t": "Une épreuve qui m'ébranle (deuil, maladie, perte, épuisement)",
        "go": "epreuve"
      }
    ]
  },
  "emotion": {
    "q": "L'émotion est-elle constante ou vient-elle par vagues ?",
    "reps": [
      {
        "t": "Plutôt constante — un fond, chaque jour",
        "go": "fond"
      },
      {
        "t": "Par vagues ou par déclencheurs — elle culmine puis redescend",
        "go": "vague"
      }
    ]
  },
  "fond": {
    "verdict": {
      "titre": "Qalb Salim en porte — la Comptabilité en maintenance",
      "text": "Les émotions constantes veulent un assainissement progressif, pas une inspection rude : Qalb Salim — 12 séances de 90 minutes, 27 maladies adressées une à une — puis capstone : à la séance 12, bascule naturelle vers la Comptabilité du Cœur (registres 1 et 2) pour tenir l'état.",
      "comb": "Qalb Salim (toutes séances) → Comptabilité (R1+R2, R3 dès stabilisation)",
      "garde": "Si le fond devient lourd ou engourdissant (anhédonie, perte d'intérêt durable), c'est un indicateur clinique : médecin."
    },
    "retry": true
  },
  "vague": {
    "verdict": {
      "titre": "Protocole ciblé — puis Qalb Salim",
      "text": "Pour les vagues (colère, anxiété, rumination, honte…), le protocole ciblé de la Comptabilité s'ouvre tout de suite (colère, anxiété, envie, orgueil, honte : voir Bibliothèque des protocoles) — 7 jours de R1 ciblée, audit R2 le soir. Puis Qalb Salim pour la racine à moyen terme.",
      "comb": "Comptabilité (protocole ciblé) + Qalb Salim (la séance correspondante)",
      "garde": "Crise déclenchée plus de 3 fois dans la semaine : écrire la fiche-code, ne pas empiler les protocoles."
    },
    "retry": true
  },
  "addiction": {
    "q": "Écran/contenu — ou substance ?",
    "reps": [
      {
        "t": "Écrans, téléphone, réseaux, contenus — habitude forte",
        "go": "ecran"
      },
      {
        "t": "Substance (tabac, alcool, drogues) — addiction vraie",
        "go": "substance"
      }
    ]
  },
  "ecran": {
    "verdict": {
      "titre": "Madārij al-Qalb en porte — la Comptabilité en régime",
      "text": "La dérive d'écran est une histoire de porte : Madārij fait réhabiter les seuils (porte du foyer, porte du regard) — la Comptabilité tient le régime quotidien (R1 sur la première minute allumée, fenêtre fixe, mini-rituel de passage). Le podcast Madārij (adolescents) ou parents/enfants est la porte douce si c'est la jeunesse.",
      "comb": "Madārij al-Qalb + Comptabilité (R1+R2) ; podcast famille si 7-17 ans",
      "garde": "Si le contenu est compulsif au point de manger les nuits et les actes — clinicien ; la formation reste compagnon, pas combat."
    },
    "retry": true
  },
  "substance": {
    "verdict": {
      "titre": "Médecin en première ligne — formations en compagnie",
      "text": "Toute addiction aux substances exige une prise en charge médicale (médecin traitant, addictologue) : elle n'est pas un manquement de foi, c'est une maladie. Les formations tiennent la part spirituelle : dégoût raisonné, gratitude de santé, compagnie du seuil (Madārij) — aux côtés du soin, jamais à sa place.",
      "comb": "Clinicien → Madārij + Qalb Salim (séances épreuve/retour) en appui",
      "garde": "Aucune promesse de guérison spirituelle ne peut être donnée pour une substance — c'est une règle des formations, pas une prudence."
    },
    "retry": true
  },
  "foyer": {
    "verdict": {
      "titre": "PARTIE 6 de la Comptabilité — puis Madārij en rituel familial",
      "text": "Les tensions de foyer trouvent leur grammaire dans les 8 règles et la partie 6 : règle du couple (zéro trophée), une phrase au foyer, le tiroir sacré, le mini-carnet de l'enfant. Madārij en fait le rituel familial (podcast 30 épisodes : parents, ados, initiation). Pour la rancune : protocole pardon de Qalb Salim (ʿafw).",
      "comb": "Comptabilité (Partie 6 + R6-R8) + Madārij (rituels de la porte et du seuil)",
      "garde": "Violence, y compris verbale habituelle ou contrôle : protection et conseil tiers — le foyer n'est pas un théâtre de démonstration spirituelle."
    },
    "retry": true
  },
  "esprit": {
    "q": "Quelle est la pointe la plus présente ?",
    "reps": [
      {
        "t": "Le regard des autres (ostentation, image) ou le regard sur soi (orgueil)",
        "go": "regard"
      },
      {
        "t": "Les doutes et les boucles (waswas, scrupules) ou la sécheresse",
        "go": "boucle"
      }
    ]
  },
  "regard": {
    "verdict": {
      "titre": "Comptabilité du Cœur, œuvre vive — double remède paginé",
      "text": "L'arbre-racine du maître (TT p. 232) : l'amour de la renommée est la tête des fléaux ; le remède complet est paginé (cacher les œuvres + surveiller l'intention dans le secret, TT p. 386-389 ; trois degrés de gravité TT p. 250). C'est exactement le cœur de la Comptabilité du Cœur : Registres 1-2-3 avec fiches-codes.",
      "comb": "Comptabilité (cœur complet) ; Qalb Salim S. sincérité en amont",
      "garde": "Ne jamais rendre public le registre — la vertu exhibée est le vecteur même de la maladie."
    },
    "retry": true
  },
  "boucle": {
    "verdict": {
      "titre": "Protocole waswas dédié — ou voie d'approfondissement",
      "text": "Waswas/scrupules : protocole dédié de la Comptabilité (verrouillage thématique, prescription minimale, limites dures) — triage clinicien dès que la boucle dépasse l'heure. Sécheresse/volonté d'approfondir : l'Alchimie du Miroir (10 formations, 152 épisodes) est la voie longue — le monde intérieur comme œuvre, au-delà de la maintenance.",
      "comb": "Comptabilité (mode waswas) OU Alchimie du Miroir (approfondissement)",
      "garde": "Waswas : R3 interdit, une seule ablution, une seule prière — les limites ne se négocient pas."
    },
    "retry": true
  },
  "epreuve": {
    "verdict": {
      "titre": "Qalb Salim — séances épreuve &amp; retour",
      "text": "L'épreuve n'est pas un échec de la formation : Qalb Salim la prend de front (séances épreuve, retour, maintenance). Comptabilité : registre R2 à l'épreuve (localiser, clôturer par l'espérance), protocole deuil ; mode minimum en sas de repos.",
      "comb": "Qalb Salim (épreuve/retour) + Comptabilité (R2 + mode minimum)",
      "garde": "Deuil profond ou données sombres : entourage humain et si utile clinicien — la chapelle du cœur s'ouvre, parfois en compagnie."
    },
    "retry": true
  }
};
