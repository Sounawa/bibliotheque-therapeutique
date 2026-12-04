/**
 * fix-seances-enrich.ts — Enrichissement des 29 séances accompagnées dont le volume
 * est insuffisant (< 5,000 chars) : 24 séances du cycle 1 (12 vertus × 2 voies)
 * + 5 séances du cycle 2 (s121 trauma M, s122 anxiété M, s124 colère M,
 * s125 estime M, s113 estime U).
 *
 * Règles :
 *  - update UNIQUEMENT des champs html et search (aucun autre champ touché)
 *  - search recalculé : (meta + titre + html).toLowerCase().replace(/<[^>]+>/g, ' ')
 *  - injections DANS le html existant aux endroits précis (ancres uniques),
 *    développement des phases maigres — pas de duplication de contenu
 *  - validation de toutes les ancres AVANT la première écriture (abort si raté)
 *  - idempotence par séance : sentinelle = début du premier bloc ajouté
 *
 * Run : bun prisma/audit-fix/fix-seances-enrich.ts
 */
const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();

type Edit = { anchor: string; add: string };

const ENRICH: Record<number, Edit[]> = {
  // ─────────────────────────── CYCLE 1 · VOIE MUSULMANE ───────────────────────────

  // 85 — Séance 1 · Al-Ghaflah
  85: [
    { anchor: "on réclame une scène datée — heure, lieu, geste.",
      add: " Si le silence dépasse dix secondes, le praticien avance lui-même la première scène, la sienne : « Moi, mardi, 9 h 12, j'ai lu trois messages en marchant — je n'ai pas vu la rue. À vous. » Le modèle désarme la performance : raconter sa distraction n'exige pas d'aveu, une heure suffit. On observe : la main qui cherche le téléphone dans la poche au moment de décrire le fil — le geste dit plus que l'aveu, on le nomme sans moquerie." },
    { anchor: "si la formule coince, on repart du souffle seul.",
      add: " Si le client égrène la formule en liste rapide, le praticien retient le tempo : « La main compte, le souffle décide — une seule phrase par expiration, même si elle semble lente. » Les dix premières répétitions sont comptées à voix haute par le praticien, les suivantes le sont par le client, à mi-voix. On observe : la mâchoire qui se desserre vers la septième, les paupières qui s'alourdissent — signes d'installation, notés au carnet de suivi avec l'heure." },
    { anchor: "« Ce que vous emportez tient en trois lignes. »",
      add: " La dose se relit à voix haute par le client avant la sortie : dix répétitions au matin, avant le téléphone ; une ligne au carnet le soir. « Si vous oubliez, écrivez l'heure où vous vous en êtes aperçu — l'aperçu compte, c'est déjà un retour. » Le carnet neuf reste ouvert sur la table jusqu'au dernier geste : on ne le ferme pas à la place du client." },
    { anchor: "Un oubli noté vaut un geste réussi : le carnet observe, il ne juge pas.",
      add: " Raté probable : le client répète les dix phrases à la chaîne, sans souffle, pour « avoir fait » la dose. Traitement : on réduit à trois répétitions bien soufflées, puis on remonte — la lenteur est la dose, le chiffre n'est pas le but. Si la ligne du soir reste vide trois jours, la séance 1 se refait telle quelle la semaine suivante : le socle se reconstruit à l'identique, jamais en accéléré." },
  ],

  // 86 — Séance 2 · Al-Tawakkul
  86: [
    { anchor: "On observe : les nuits de recalcul se comptent, on ne les commente pas.",
      add: " Si le client minimise — « c'est géré » — le praticien demande le chiffre brut : « Combien de nuits cette semaine ? Un chiffre, pas un jugement. » Le chiffre posé sur la table devient la mesure de la séance : on le reprend à la clôture, une seule fois, sans promesse de baisse — la baisse se lira dans le carnet, pas dans la promesse." },
    { anchor: "On observe : la question des mains serrées arrête la plume — on attend, sans remplir.",
      add: " Si la plume reste levée plus de trente secondes, le praticien relit la fin du verset à voix basse — « une mesure à chaque chose » — puis se tait de nouveau : la phrase relue débloque plus sûrement qu'une question reformulée. On observe : la poitrine qui se soulève avant l'écriture — le souffle précède le mot, on le note." },
    { anchor: "On observe : un souci qui remonte pendant la répétition ; on le nomme, il se dépose dans les mots.",
      add: " Si un souci persiste après la dixième répétition, le praticien le fait écrire à part, en bas de colonne : « Celui-là reste à faire à fond — il n'était pas dans le dépôt. » On observe : les mains ouvertes qui se referment sur la poitrine vers la vingtième répétition — geste de reprise, pas de lutte ; on le laisse venir, on ne le corrige pas." },
    { anchor: "Une minute de silence avant de se lever : le silence fait partie du dépôt.",
      add: " La dose se précise à l'oral et se vérifie par reformulation du client : « Avant l'appel que vous redoutez : une fois Allah me suffit, puis vous appelez — l'appel reste à fond. » Raté probable : les mots dits comme un talisman qui dispenserait d'agir. Traitement : la règle se réécrit en une ligne — les mots avant, l'action entière après — et se relit à voix haute avant la sortie." },
    { anchor: "Le dimanche soir, relire les deux colonnes et cocher ce qui a été déposé.",
      add: " Si une nuit de recalcul revient malgré le dhikr du lever, la ligne se note pareil — la baisse se lit sur sept nuits, jamais sur une. Le dimanche, si rien n'a bougé, on ne repasse pas les colonnes à vide : on refait la séance 2 avec la même affaire, reprise à sa vraie taille." },
  ],

  // 87 — Séance 3 · As-Sabr al-Jamil
  87: [
    { anchor: "On observe : si la voix monte au récit, on ralentit et on revient au descriptif — heure, lieu, gestes.",
      add: " Si la scène notée au carnet est dite avec un rire nerveux — l'agacement caché sous la blague — le praticien pose la feuille : « Décrivez-la en trois faits, sans le mot drôle. » On observe : le rire qui cesse à l'écriture ; le fait écrit tient plus longtemps que la blague, on repart de la ligne écrite." },
    { anchor: "On observe : la question de la version belle fait hésiter — on laisse le silence entier.",
      add: " Si le client écrit une version tiède — « j'essaierai d'être calme » — le praticien refuse le verbe esseulé : « Ajoutez le lieu et l'heure. Une patience sans scène n'entraîne rien. » La réécriture se fait sur la même ligne, pas en dessous : la version faible n'a pas droit à une seconde page, elle se corrige sur place." },
    { anchor: "On observe : l'agacement qui remonte pendant la répétition ; on le nomme, c'est lui qu'on désarme.",
      add: " Si la répétition accélère — le corps fuit la scène — le praticien retient la main sur le cœur : « Une par expiration. La scène que vous rejouez est celle du carnet : c'est elle qu'on entraîne, pas une autre. » On observe : l'expiration qui dépasse l'inspiration dès la huitième répétition — le corps commence, l'histoire suivra." },
    { anchor: "« Allah, apprends-moi la patience qui apaise, pas celle qui cache. » — Amine. Trois respirations immobiles avant de se lever.",
      add: " La prescription se note en une ligne sous ses yeux : feu rouge — expiration longue — les deux mots. Raté probable : les mots dits après la phrase amère, en réparation. Traitement : la ligne du carnet note l'ordre d'arrivée, pas la faute — « première : amère » suffit ; le carnet entraîne l'ordre, il ne sanctionne pas le retard." },
  ],

  // 88 — Séance 4 · Ash-Shukr
  88: [
    { anchor: "On observe : réussite et raté se notent pareil, sans commentaire moral — la donnée vaut par elle-même.",
      add: " Si la scène d'agacement est revenue deux fois dans la semaine, le praticien la cite avec l'heure notée au carnet : « La même file, la même heure — voilà notre terrain d'entraînement. » On observe : la nuque qui se redresse au mot terrain — l'échec reclassé en matière première se voit dans le corps avant le discours." },
    { anchor: "On observe : la question de la grâce utilisée sans y penser arrête le stylo — on attend le mot.",
      add: " Si le stylo liste des généralités — « la santé, la famille » — le praticien descend d'un cran : « Pas une catégorie. L'eau chaude de ce matin, à 7 h 40 — nommez-la. » La grâce devient un objet daté ou reste en blanc ; la ligne blanche se reprend en fin de phase — elle se remplit presque toujours entre-temps, la perception travaille en silence." },
    { anchor: "On observe : le mot final que le client écrit — celui que la poitrine choisit, pas la politesse.",
      add: " Si la liste s'arrête à sept, on ne comble pas : le praticien relit les sept à voix haute, lente, et la huitième arrive presque toujours pendant la relecture — l'oreille liste mieux que la mémoire. On observe : la paume qui se retourne à ciel ouvert sur les genoux, geste de réception sans consigne — on le nomme une fois, en fin de phase, jamais pendant." },
    { anchor: "« Allah, rends-moi reconnaissant avant de perdre ce que je remarque trop tard. » — Amine.",
      add: " La dose se répète par le client, debout : « Trois grâces au dîner, une coche le soir. » Raté probable : la même liste chaque soir — eau, toit, repas, trois jours de suite. Traitement écrit : la règle du détail daté — « l'eau chaude du jeudi, 7 h 40 » vaut mieux que « l'eau » ; la liste figée se repère au carnet par le même mot revenu trois fois, et la séance 5 l'ouvre en premier." },
  ],

  // 89 — Séance 5 · At-Tawadu'
  89: [
    { anchor: "On observe : les coches tiennent ou non — donnée, pas note de comportement.",
      add: " Si les coches tiennent, le praticien fait citer le moment le plus banal où la gratitude a agi — pas le plus beau : « Le banal prouve que le regard a bougé, pas la chance. » On observe : la fierté de la liste qui affleure dans la voix — elle annonce la cible du jour ; la séance s'y branche sans le dire : le moi qui liste veut aussi compter, on va le mesurer." },
    { anchor: "On observe : la scène de fierté qui arrive par à-coups — on laisse décrire, on n'accélère pas.",
      add: " Si la scène se refuse — « rien de spécial cette semaine » — le praticien ouvre le carnet de la semaine 4 et relit une ligne où la fierté s'est montrée : le fait écrit passe là où l'aveu bloquait. On observe : la mâchoire serrée pendant la relecture — on attend qu'elle se desserre avant la question suivante ; le silence entre les deux dure dix secondes, il fait partie de la mesure." },
    { anchor: "On observe : le souffle qui se pose vers la dixième répétition, la mâchoire qui se desserre — mesurable.",
      add: " Si la répétition devient un martèlement — le moi qui reprend la main — le praticien baisse la cadence d'une moitié : « Plus grand que mon envie du dernier mot — y compris dans cette séance. » On observe : la posture qui s'affaisse d'un cran vers la vingtième, puis se redresse autrement — posée, pas gonflée ; l'heure de la bascule se note, elle prédit la semaine." },
    { anchor: "« Allah, rends-moi petit devant Toi et digne devant les gens — pas l'inverse. » — Amine. On se relève en un geste posé.",
      add: " La prescription précise le choix du conseiller : une personne qu'on ne tient pas pour experte, mais pas un subordonné — la question ne doit pas devenir un pouvoir exercé. Raté probable : écouter jusqu'au bout en préparant sa réponse. Traitement : après l'écoute, une ligne au carnet — « ce que j'ai failli couper » ; la ligne entraîne le silence plus sûrement que la volonté." },
  ],

  // 90 — Séance 6 · Al-Ikhlas
  90: [
    { anchor: "On observe : la franchise de la réponse — un raté noté vaut mieux qu'un succès arrangé.",
      add: " Si la réponse est arrangée — « ça s'est bien passé » — le praticien demande la date : « Quel jour, avec qui ? » La précision teste mieux qu'un débat : la date oubliée montre l'écoute bâclée sans accusation. On observe : le regard qui descend au carnet pour vérifier — la vérification est le geste attendu du jour, on la nomme honnête à voix haute." },
    { anchor: "On observe : la plume qui raye et réécrit — c'est le tri qui se fait, on ne presse pas.",
      add: " Si les deux colonnes se ressemblent trop — la vraie intention copiée sur l'intention voulue — le praticien prend une action de lui-même : « Vendredi, j'ai expliqué ce point pour être vu en train d'expliquer. » L'exemple du praticien autorise l'écriture brute ; la colonne du client se réécrit souvent dans la minute qui suit, sans commentaire supplémentaire." },
    { anchor: "— on le laisse entier.",
      add: " Si le client s'excuse pendant ce silence — « c'est bizarre de tout écrire » — le praticien tient la règle : « Personne ne lira ces deux colonnes, moi compris, si vous les pliez. » La feuille pliée reste en poche du client. On observe : la main qui couvre la feuille avant de la plier — geste de garde, pas de honte, noté tel quel." },
    { anchor: "« Allah, purifie mon intention de ce que je ne vois pas en elle. » — Amine.",
      add: " La dose se vérifie par reformulation : « L'action cachée — laquelle, quel jour ? » Une réponse floue se resserre sur place : jour, geste, absence de témoin. Raté probable : l'action cachée qui fuit en confidence à moitié — « je l'ai faite, mais je vous le dis ». Traitement : la ligne du carnet se limite à daté, oui ou non ; la saveur du retour s'écrit en une phrase, pour soi, jamais à voix haute." },
  ],

  // 91 — Séance 7 · At-Tafakkur
  91: [
    { anchor: "On observe : la voix posée — l'humilité travaillée laisse de la place, on s'appuie dessus.",
      add: " Si le « je ne sais pas » a été dit plusieurs fois dans la semaine, le praticien demande le contexte le plus concret : « Lequel, devant qui ? » La scène se raconte en deux phrases — on la garde pour le bilan de la séance 12, elle reviendra. On observe : le corps assis plus bas dans la chaise, sans effort — la posture suit le travail, on la note sans la commenter." },
    { anchor: "On observe : le regard qui sort par la fenêtre pendant la lecture — on laisse.",
      add: " Si le regard reste fixé sur la feuille, le praticien déplace la traduction du verset sous la fenêtre et relit la dernière phrase debout : le corps se déplace, le regard suit — l'ordre du geste compte, on ne demande pas de lever les yeux. On observe : la respiration qui s'arrête un instant à la première vue du ciel — arrêt noté, il ne se répète pas sur commande." },
    { anchor: "On observe : les détails précis qui arrivent — une feuille, un oiseau qui vire ; la surprise dicte le rythme.",
      add: " Si la description tourne au catalogue — « des feuilles, des branches, du vert » — le praticien pose une limite : « Une seule chose. Cinq lignes sur une seule feuille. » Le zoom remplace la liste : à la fin, le client voit plus qu'au début — c'est la seule mesure du tafakkur, et elle se constate, ligne contre ligne." },
    { anchor: "« Allah, ouvre mes yeux comme Tu as ouvert le ciel, et rends-moi de ceux qui regardent et comprennent. » — Amine.",
      add: " Raté probable : les deux minutes transformées en séance photo — le téléphone sorti pour « garder ». Traitement : la règle se redit sans transition — la fenêtre, pas l'écran ; le carnet écrit ce qui reste. Si le client dit que dehors vaut mieux, la prescription s'ajuste : deux minutes sur un banc ou au balcon valent la fenêtre — le lieu se choisit, la durée ne se négocie pas." },
  ],

  // 92 — Séance 8 · Adh-Dhikr
  92: [
    { anchor: "On observe : la qualité d'attention — elle annonce la capacité de dhikr du jour.",
      add: " Si le détail raconté reste flou — « un arbre, je crois » — le praticien précise par le lieu : « Un arbre où ? Devant quelle fenêtre ? » L'attention se réveille par le lieu, pas par l'effort ; deux questions suffisent. On observe : la respiration qui ralentit pendant la précision — le corps prépare la séance, on s'y branche sans transition." },
    { anchor: "On observe : la troisième question qui ouvre une image — on la laisse venir.",
      add: " Si l'image refuse de venir, le praticien relit la question à voix basse puis pose le carnet fermé devant lui une demi-minute : l'image arrive souvent pendant que la feuille est absente de la table. On n'attend pas plus de deux minutes : « Écrivez que rien n'est venu » compte comme réponse — l'honnêteté du carnet vaut plus qu'une image fabriquée." },
    { anchor: "On observe : l'expiration qui s'allonge ; on note à quel moment la bascule arrive.",
      add: " Si la troisième série s'égrène plus vite — la fatigue ou l'habitude qui accélère — le praticien reprend le compte à voix haute pour cinq répétitions, puis se tait : le rythme se rétablit par contagion, pas par consigne. On observe : le chapelet refusé puis pris à la deuxième série, ou l'inverse — les deux chemins se notent, aucun n'est le bon en soi." },
    { anchor: "« Allah, fais de Ton rappel la respiration de mon cœur, du matin jusqu'au soir. » — Amine. Une minute de silence avant de bouger.",
      add: " Le déclencheur se vérifie avant la sortie : le client passe mentalement par la porte choisie et dit une répétition sur place. Si elle coince, le déclencheur change maintenant — on n'entraîne pas une phrase sur un lieu qui ne vient pas. Raté probable : trois déclencheurs à la fois. Traitement : un seul, daté au carnet ; les autres attendent la semaine suivante — le rappel se fixe par répétition, pas par multiplication." },
  ],

  // 93 — Séance 9 · Al-Muhasabah
  93: [
    { anchor: "On observe : le rappel qui s'installe — on s'appuie dessus pour ouvrir l'inventaire.",
      add: " Si le mot de rappel n'est jamais venu seul cette semaine, la séance ne s'ouvre pas sur un échec : le praticien note la donnée et garde le ton — « Alors on commence par ce qui existe : la comptabilité sans rappel se fait aussi. » On observe : les épaules qui redescendent au mot aussi — la porte reste ouverte, l'inventaire ne se mérite pas." },
    { anchor: "On observe : la ligne de la faute qui hésite — on rappelle le ton : inventaire, pas amende.",
      add: " Si la faute écrite déborde en histoire — trois lignes de contexte — le praticien coupe par la règle du nom : « Le nom seul. L'histoire reste au carnet privé si elle pèse ; ici, la ligne compte les mots. » On observe : la ligne qui se raccourcit d'elle-même à la seconde écriture — le ton est entré, on n'y revient plus." },
    { anchor: "On observe : les épaules qui s'abaissent vers la dixième.",
      add: " Si une répétition déclenche une scène précise qui monte — l'image, le mot trop dur — le praticien s'arrête à la répétition en cours : « Nommez-la une fois, à voix basse, puis on reprend à la suivante. » La scène nommée une fois se remet dans le fil ; celle qui revient trois fois se note au carnet de suivi — elle ouvre la séance suivante, pas celle-ci." },
    { anchor: "« Allah, montre-moi ce qui me nuit, et répare en moi ce qui m'échappe. » — Amine.",
      add: " Raté probable : la comptabilité qui déborde sur la nuit — vingt minutes, trois feuilles. Traitement : la règle des deux minutes se réécrit en haut de la feuille comptable ; si le débordement dure deux soirs, la dose baisse à deux lignes — un bienfait, un pas — et remonte quand le ton tient. L'inventaire qui grossit n'est pas du zèle : c'est un procès qui reprend — on le coupe avant qu'il siège." },
  ],

  // 94 — Séance 10 · Attachements
  94: [
    { anchor: "On observe : le ton — visite, pas amende ; on le garde pour toute la séance.",
      add: " Si le premier pas de la semaine 9 a été fait, le praticien le fait dire en une phrase datée — la réussite devient socle, pas trophée : « Voilà le ton du jour : on relève, on ne juge pas. » Si le pas a été reporté, la donnée se note sans commentaire ; l'inventaire du jour se fait pareil — la séance ne pèse pas la semaine, elle relève." },
    { anchor: "On observe : la cinquième ligne qui sort tard — souvent la vraie ; on attend.",
      add: " Si la cinquième ligne refuse, le praticien pose une question de main : « Qu'est-ce que votre pouce touche le premier au réveil ? » Le corps liste ce que la mémoire refuse — le téléphone, la sonnette, la porte du frigo ; l'objet nommé entre en cinquième ligne tel quel. On observe : le client qui regarde sa main au moment de l'écrire — le geste passe à l'écrit sans commentaire." },
    { anchor: "On observe : l'envie de vérifier le téléphone qui monte en séance — on la note : un attachement qui se montre.",
      add: " Si un desserrement s'arrête à une prise trop lourde — la personne, la dette — le praticien ne force pas : « Celle-là reste. On prend la suivante, la plus légère des restantes. » La prise lourde se note au carnet pour une séance dédiée — l'attachement à une personne ne se desserre pas en une répétition, il s'accompagne ; on écrit la frontière sur la feuille, pour la semaine entière." },
    { anchor: "« Allah, détache mon cœur de ce qui n'est pas Toi, et attache-le à Toi. » — Amine. On reste une minute, mains ouvertes.",
      add: " La dose se précise : dix secondes, les mains visibles sur la table ou les cuisses — pas dans les poches. Raté probable : les dix secondes transformées en négociation intérieure — « j'ai le droit de vérifier une fois ? ». Traitement : la consigne remplace le débat — dix secondes, puis le geste si l'envie tient ; le carnet note le résultat, jamais l'argument. Une envie passée se coche, une envie tenue se note aussi — les deux lignes valent pareil." },
  ],

  // 95 — Séance 11 · Al-'Afw
  95: [
    { anchor: "On observe : les prises qui lâchent ou tiennent — donnée, pas note ; mouchoir préparé sans annonce.",
      add: " Si la prise desserrée a tenu toute la semaine, le praticien garde le mouchoir posé mais caché — la séance avance sur ce socle ; si la prise s'est resserrée, la dette du jour se choisit plus petite : « On prend la dette qui coûte le moins — le dépôt s'apprend sur du petit avant de tenir sur du lourd. » On observe : la poitrine qui se soulève au mot petite — le soulagement autorise l'écriture mieux qu'un discours sur le courage." },
    { anchor: "On observe : la scène qui remonte pendant la lecture — on la note sans la rejouer ; la première version suffit.",
      add: " Si la scène ramène des détails nouveaux — la deuxième version, plus riche — le praticien tient la règle : « La première version suffit. Les détails qui arrivent après servent la rancune, pas la vérité. » La reprise se note d'un trait au carnet, sans réécriture de la feuille. On observe : la main qui veut tourner la page — on la laisse fermer la feuille, c'est le dépôt qui commence." },
    { anchor: "On observe : le nom qui remonte sous les mots — on le laisse passer ; les larmes — eau à portée.",
      add: " Si le nom refuse de sortir — la phrase coule sans visage — le praticien ralentit à une répétition par deux expirations et la scène arrive presque toujours avant la quinzième. Si les larmes cassent la voix, la répétition s'arrête, l'eau passe, on reprend à la douzième — le compte ne recommence pas à zéro : le dépôt se paie en présence, pas en intégralité." },
    { anchor: "« Allah, allège ma poitrine de ce qui n'est pas à moi. » — Amine.",
      add: " Raté probable : le re-dépôt du soir transformé en relecture de la feuille — la plume repart, le procès rouvre. Traitement : la feuille reste hors de vue pendant le re-dépôt, qui se fait de mémoire, debout, sans papier ; si la scène s'installe plus de deux soirs, on raccourcit à la phrase de décision seule — une ligne, puis la lumière coupée. Le dépôt se répète, il ne se rallonge pas." },
  ],

  // 96 — Séance 12 · Al-Qalb As-Salim
  96: [
    { anchor: "On observe : la distance prise avec l'ancien état — la mesure du chemin.",
      add: " Si la ligne lue ne provoque rien — « oui, j'étais comme ça » — le praticien relit la date en bas de page : « Dix semaines en arrière. Écoutez-la encore avec cette distance. » Le chiffre fait le travail du sentiment : la distance se mesure en semaines écrites, pas en larmes. On observe : la main qui feuillette le carnet à rebours — geste de recul spontané, on le laisse durer dix secondes." },
    { anchor: "On observe : les trois changements qui sortent — les plus réels ; on écarte le brillant.",
      add: " Si un changement s'énonce en intention — « je vais mieux, je serai plus régulier » — le praticien demande la scène : « Une fois datée où ça s'est vu. » Sans scène, la ligne sort de la liste ; avec une scène, elle entre au bilan. Le brillant se reconnaît à son absence de date — règle dite une fois, appliquée sans discussion." },
    { anchor: "personnelle écrite à la fin, avec ses mots à soi.",
      add: " Si la duʿā personnelle tarde, le praticien relit trois mots du carnet — ceux que le client a écrits lui-même en semaine 3 ou 7 — et la phrase s'assemble souvent d'elle-même. Si elle reste en morceaux, on note les morceaux : la duʿā se complète en marchant, elle se dit à la sortie à voix basse. On observe : la voix qui baisse d'un ton pendant l'écriture — la demande se dit plus bas qu'elle ne se lit." },
    { anchor: "« Allah, garde mon cœur plus que je ne le garde — et si je le perds, rends-moi capable de revenir. » — Amine. On ferme les carnets.",
      add: " Le rituel permanent se choisit avant la sortie, un seul, nommé à voix haute : rappel du matin, comptabilité du soir, ou dépôt du pardon. Raté probable : garder les trois « pour être sûr ». Traitement : la règle se redit — un seul tenu deux semaines vaut trois tenus un jour chacun ; les deux autres restent au carnet, prêts à reprendre après la graduation. On ferme les carnets ensemble, le client ferme le sien en dernier." },
  ],

  // ─────────────────────────── CYCLE 1 · VOIE UNIVERSELLE ───────────────────────────

  // 97 — Séance 1 · Sortie de l'Automatisme
  97: [
    { anchor: "on réclame une scène datée — heure, lieu, geste.",
      add: " Si le silence dépasse dix secondes, le praticien donne la première scène lui-même : « Moi, ce matin, 8 h 15 : café bu sans goût, fil d'actualité trois minutes, fenêtre fermée. À vous. » Le modèle ouvre le droit au banal — aucun aveu requis, une heure suffit. On observe : la main qui tapote la table au rythme du récit — on note l'heure citée, elle sert d'ancrage au reste de la séance." },
    { anchor: "si la formule coince, on repart du souffle seul.",
      add: " Si le client égrène la phrase en liste rapide, le praticien retient le tempo : « La main compte, le souffle décide — une phrase par expiration, même lente. » Les dix premières se comptent à voix haute par le praticien ; à son rythme ensuite, le client reprend à mi-voix. On observe : les pieds qui se posent à plat vers la septième — l'ancrage descend, on le note au carnet de suivi avec l'heure." },
    { anchor: "« Ce que vous emportez tient en trois lignes. »",
      add: " La dose se relit à voix haute par le client avant la sortie : dix répétitions au matin avant le téléphone, une ligne le soir. « Si vous oubliez, notez l'heure où vous vous en apercevez — l'aperçu est déjà un retour. » Le carnet neuf reste ouvert sur la table jusqu'à la sortie : on ne le ferme pas à la place du client, c'est sa première main reprise." },
    { anchor: "Un oubli noté vaut un geste réussi : le carnet observe, il ne juge pas.",
      add: " Raté probable : les dix répétitions dites à la chaîne pour « faire » la dose. Traitement : on réduit à trois bien soufflées, puis on remonte — la lenteur est la dose, le chiffre ne décide rien. Si la ligne du soir reste vide trois jours de suite, on ne saute pas à la séance 2 : le socle se reconstruit au même endroit, au même rythme — l'automatisme ne se traverse pas en accéléré." },
  ],

  // 98 — Séance 2 · Le Dépôt du Contrôle
  98: [
    { anchor: "On observe : les nuits de recalcul se comptent, on ne les commente pas.",
      add: " Si le client minimise — « ça va, je gère » — le praticien demande le chiffre brut : « Combien de nuits cette semaine ? Un chiffre, pas un aveu. » Le chiffre posé sur la table devient la règle de mesure de la séance : on le reprend à la clôture, une fois, sans promesse de baisse — la baisse se lira dans le carnet, pas dans la promesse." },
    { anchor: "On observe : la question des mains serrées arrête la plume — on attend, sans remplir.",
      add: " Si la plume reste levée plus de trente secondes, le praticien relit à voix basse la première moitié de la boussole — « ce qui dépend de moi se fait à fond » — puis se tait de nouveau : la moitié relue débloque plus sûrement qu'une reformulation. On observe : la poitrine qui se soulève avant le premier mot écrit — le souffle précède la colonne, on le note." },
    { anchor: "On observe : un souci qui remonte pendant la répétition ; on le nomme, il se dépose dans les mots.",
      add: " Si un souci persiste après la dixième répétition, le praticien le fait écrire en bas de colonne : « Celui-là dépend de vous — il n'était pas dans le dépôt. » On observe : les mains ouvertes qui se referment sur la poitrine vers la vingtième — geste de reprise, pas de lutte ; on le laisse venir, on ne le corrige pas." },
    { anchor: "« Avant chaque décision, une fois la phrase, puis vous agissez à fond. » Une minute de silence avant de se lever : le silence fait partie du dépôt.",
      add: " La dose se vérifie par reformulation : « Avant l'appel redouté — une fois la phrase, puis vous appelez, à fond. » Raté probable : la phrase dite comme un talisman qui dispenserait d'agir. Traitement : la règle se réécrit en une ligne — phrase avant, action entière après — et se relit à voix haute avant la sortie ; le carnet du soir note les décisions précédées de la phrase, pas les promesses." },
  ],

  // 99 — Séance 3 · L'Endurance aux Jours Longs
  99: [
    { anchor: "On observe : les jours « vides » se notent, on ne les commente pas.",
      add: " Si le dépôt de la semaine 2 a tenu une fois, le praticien fait citer le jour : « Ce jour-là, la nuit de recalcul a manqué ? » La réussite sert de premier segment — la séance construit sur ce qui a tenu, pas sur ce qui manque. On observe : la voix qui se pose au moment de la date — le fait daté tient le corps plus sûrement que l'encouragement." },
    { anchor: "On observe : la question du segment arrête la plume — on attend, sans remplir.",
      add: " Si le segment écrit est une résolution — « me lever plus tôt » — le praticien refuse l'horaire inventé : « Un segment est un geste déjà fait cette semaine — prenez-le tel quel, on réduira ensuite. » Le vrai se préfère au grand. On observe : la rature qui remplace la ligne trop belle — la rature est le signe du travail, elle reste visible sur la feuille." },
    { anchor: "On observe : les épaules qui s'abaissent vers le sixième cycle, le souffle qui reprend la mesure sans qu'on le force.",
      add: " Si l'expiration sur huit temps coince — le client force le décompte — le praticien baisse à six : « Le chiffre se plie au souffle, jamais l'inverse. » Dix cycles revenus, on remonte à huit. On observe : la mâchoire qui se desserre au retour du chiffre juste — le corps vote avant la tête, on note le cycle de la bascule." },
    { anchor: "« Chaque matin, trois segments ; chaque soir, une coche par segment tenu. » Une minute de silence avant de se lever : le silence fait partie de la traversée.",
      add: " Raté probable : les trois segments écrits d'avance pour la semaine entière, le dimanche. Traitement : la règle se redit — le matin écrit le jour même, trois lignes, deux minutes ; les segments d'avance ne tiennent pas les jours réels. Si deux jours passent sans coche, on baisse à un segment — un seul tenu vaut trois rêvés ; la remontée se décide au carnet, pas au moral." },
  ],

  // 100 — Séance 4 · L'Inventaire de la Gratitude
  100: [
    { anchor: "On observe : les coches se comptent, on ne les commente pas.",
      add: " Si les segments ont tenu deux jours seulement, la séance ne s'ouvre pas sur le manque : le praticien fait citer le jour tenu, sa date, son heure — le relevé commence par ce qui marche, c'est la règle du jour. On observe : la respiration qui se pose au moment de la date citée — le corps fait le relevé avant la feuille, on le nomme en une ligne au carnet de suivi." },
    { anchor: "On observe : la plume qui hésite sur le troisième bénéfice — on attend, sans suggérer.",
      add: " Si les trois lignes listent des généralités — « le logement, la famille » — le praticien descend d'un cran : « Pas une catégorie. La porte qui ferme de ce matin, à quelle heure ? » Le bénéfice devient un objet daté ou reste en blanc ; la ligne blanche se reprend en fin de phase — elle se remplit presque toujours entre-temps." },
    { anchor: "On observe : la voix qui change à la deuxième ligne — mesurable, pas déclaré ; le praticien note le moment.",
      add: " Si la voix ne change pas — le relevé lu à plat — le praticien demande le bénéfice qui coûte le moins d'attention : « Celui qui marche depuis des années sans un seul remerciement. » Le vieux bénéfice étonne plus que le nouveau. On observe : la paume qui se pose sur la carte au moment de la relecture — geste de réception sans consigne, noté tel quel." },
    { anchor: "« Chaque soir, la carte du jour : trois lignes, cinq minutes, datées. » Une minute de silence avant de se lever : le silence fait partie du relevé.",
      add: " Raté probable : la carte qui devient la même liste chaque soir — eau, toit, repas, trois jours de suite. Traitement : la règle du détail daté se réécrit sur la carte elle-même — « l'eau chaude du jeudi, 7 h 40 » vaut mieux que « l'eau » ; la liste figée se repère au carnet par le même mot revenu trois fois. Une carte vide se note pareil : la recherche compte comme relevé." },
  ],

  // 101 — Séance 5 · La Juste Place
  101: [
    { anchor: "On observe : les cartes tiennent ou non — donnée, pas note de comportement.",
      add: " Si les cartes tiennent, le praticien fait citer le bénéfice le plus banal de la semaine — pas le plus beau : « Le banal prouve que le regard a bougé, pas la chance. » On observe : la fierté du relevé qui affleure dans la voix — elle annonce la cible du jour ; la séance s'y branche sans le dire : le moi qui liste veut aussi compter, on va le mesurer." },
    { anchor: "On observe : la scène de fierté qui arrive par à-coups — on laisse décrire, on n'accélère pas.",
      add: " Si la scène se refuse — « rien de spécial » — le praticien relit une ligne du carnet de la semaine 4 où la fierté s'est montrée : le fait écrit passe là où l'aveu bloque. On observe : la mâchoire serrée pendant la relecture — on attend qu'elle se desserre avant la question suivante ; le silence entre les deux dure dix secondes, il fait partie de la mesure." },
    { anchor: "On observe : le souffle qui se pose vers la dixième répétition, la mâchoire qui se desserre — mesurable.",
      add: " Si la répétition devient un martèlement, le praticien baisse la cadence d'une moitié : « Je tiens ma place, ni plus, ni moins — y compris ici, dans cette séance. » On observe : la posture qui s'affaisse d'un cran vers la vingtième, puis se redresse autrement — posée, pas gonflée ; l'heure de la bascule se note, elle prédit la semaine." },
    { anchor: "« Demandez conseil cette semaine à quelqu'un que vous ne considérez pas expert — et écoutez jusqu'au bout, sans corriger. Laissez aussi finir une phrase par jour sans intervenir. » On se relève en un geste posé.",
      add: " La prescription précise le choix du conseiller : ni un supérieur, ni un subordonné — la question ne doit pas devenir un pouvoir exercé ni un service rendu. Raté probable : écouter jusqu'au bout en préparant sa réponse. Traitement : après l'écoute, une ligne au carnet — « ce que j'ai failli couper » ; la ligne entraîne le silence plus sûrement que la volonté, et la séance 6 l'ouvre en premier." },
  ],

  // 102 — Séance 6 · L'Alignement Sincère
  102: [
    { anchor: "On observe : le « je ne sais pas » noté ou non — donnée, pas note.",
      add: " Si la réponse est arrangée — « tout s'est bien passé » — le praticien demande la date : « Quel jour, avec qui ? » La précision teste mieux qu'un débat : la date oubliée montre l'écoute bâclée sans accusation. On observe : le regard qui descend au carnet pour vérifier — la vérification est le geste attendu du jour, on la nomme honnête à voix haute." },
    { anchor: "On observe : la question du public qui arrête la plume — on attend, sans remplir.",
      add: " Si les deux colonnes se copient — le geste réécrit trop ressemblant — le praticien donne un exemple de lui-même : « Vendredi, j'ai résumé la réunion pour être celui qui résume. » L'exemple autorise l'écriture brute ; la colonne du client se réécrit souvent dans la minute qui suit, sans commentaire supplémentaire." },
    { anchor: "On observe : le geste qui change de registre à la réécriture — mesurable, ligne contre ligne.",
      add: " Si la réécriture reste identique au geste d'origine — le public trop incrusté — le praticien pose l'enveloppe neutre sur la table : « Cette feuille y irait à votre nom, fermée, jamais ouverte. Réécrivez le geste pour cette enveloppe seule. » La version en enveloppe sort plus basse, plus lente, souvent plus vraie ; on garde les deux versions — la comparaison travaille toute la semaine, mesurable." },
    { anchor: "« Un acte invisible cette semaine : bien fait, non publié, daté au carnet. » Une minute de silence avant de se lever : le silence fait partie du registre du fond.",
      add: " Raté probable : l'acte invisible qui fuit en confidence à moitié — « je l'ai fait, mais je vous le dis ». Traitement : la ligne du carnet se limite à deux mots — daté, oui ou non ; la saveur du retour s'écrit en une phrase pour soi, jamais à voix haute. Si la confidence arrive en séance 7 malgré tout, elle se note sans reproche : le registre se construit par répétition, pas par punition." },
  ],

  // 103 — Séance 7 · L'Attention Ouverte
  103: [
    { anchor: "On observe : le registre du fond qui s'installe — on s'appuie dessus pour ouvrir le regard.",
      add: " Si l'acte invisible a fui en confidence, le praticien le fait nommer sans commentaire : « Dit à qui, quand ? » La fuite se note comme donnée — le registre du fond vient de montrer sa limite ; la séance du jour l'entraîne ailleurs : sur les yeux. On observe : la voix qui se pose à la deuxième phrase — le fond se reconnaît au ton, on le note." },
    { anchor: "On observe : la première question qui vide la poche — on attend, sans suggérer.",
      add: " Si la liste des regards non vus reste courte — deux exemples — le praticien pose le minuteur silencieux sur la table et laisse courir deux minutes : le compte rendu du silence remplit souvent la troisième ligne au retour. « Écrire que rien ne vient » reste une réponse valable — l'honnêteté de la fiche vaut plus qu'une liste fabriquée." },
    { anchor: "On observe : les trois premières minutes qui grattent, puis l'objet qui devient précis — un bord, une fissure, une usure ; le client décrit après coup ce qu'il n'avait jamais vu.",
      add: " Si les trois minutes grattent trop — le corps qui bouge, la main qui cherche le téléphone — le praticien ne rallonge pas la consigne : « Les mains à plat sur la table, c'est leur seul travail. » Le calme des mains passe au regard dans la minute qui suit. Si l'ennui monte, il se note : « Ennui, minute 2 » — l'ennui noté passe, l'ennui combattu reste." },
    { anchor: "« Trois regards tenus cette semaine : cinq minutes, un objet réel, trois lignes après. » Une minute de silence avant de se lever : le silence fait partie du regard.",
      add: " Raté probable : le regard tenu transformé en séance photo — l'écran sorti pour « garder ». Traitement : la règle se redit sans transition — l'objet réel, pas l'écran ; le souvenir suffit, la fiche écrit ce qui reste. Si la fiche reste vide après deux regards, on baisse à deux minutes l'objet suivant — la durée se plie au regard, jamais l'inverse." },
  ],

  // 104 — Séance 8 · L'Ancrage du Quotidien
  104: [
    { anchor: "On observe : l'attention qui s'affine — on s'appuie dessus pour installer le rythme.",
      add: " Si le détail raconté reste flou — « un arbre, je crois » — le praticien précise par le lieu : « Un arbre où ? Devant quelle fenêtre ? » L'attention se réveille par le lieu, pas par l'effort ; deux questions suffisent. On observe : la respiration qui ralentit pendant la précision — le corps prépare le rythme du jour, on s'y branche sans transition." },
    { anchor: "On observe : le choix des heures qui hésite — on écrit ce qui existe déjà dans la journée, pas ce qui devrait exister.",
      add: " Si une heure choisie est une heure rêvée — « 6 h, avant tout le monde » — le praticien vérifie par le passé : « Cette heure a-t-elle déjà eu lieu trois fois ce mois-ci ? » Sans passé, l'heure se remplace par une heure réelle — le repas de midi, la fermeture du bureau, la bouilloire. Les heures inventées font des coches fantômes ; on les refuse dès la fiche." },
    { anchor: "On observe : le souffle qui se règle sur la phrase, pas l'inverse ; la formule qui raccourcit toute seule.",
      add: " Si la phrase se débite — trois mots par expiration, vite expédiée — le praticien retient le tempo d'une main levée : « Un souffle, une phrase. Le rythme est la dose, le chiffre suit. » On observe : les épaules qui descendent au retour du bon tempo — le corps reconnaît la mesure avant la tête ; l'heure du premier retour venu seul se note dès qu'elle arrive, même en séance." },
    { anchor: "« Une ligne au carnet par retour fait — ou par retour manqué : les deux comptent. » Une minute de silence avant de se lever : le silence fait partie du premier retour.",
      add: " Raté probable : trois heures fixées trop serrées — 8 h, 12 h, 18 h quand la vraie journée tient ailleurs. Traitement : la fiche des trois retours se corrige en séance, pas à la maison — chaque heure se vérifie par un souvenir daté du mois écoulé. Si la première semaine compte moins de quatre coches, on baisse à deux retours — un seul tenu vaut trois sautés ; la remontée se décide au carnet du dimanche." },
  ],

  // 105 — Séance 9 · L'Examen Daté
  105: [
    { anchor: "On observe : l'ancrage qui tient — on s'appuie dessus pour ouvrir l'inventaire.",
      add: " Si les retours ont manqué trois jours, l'inventaire ne s'ouvre pas sur un échec : le praticien note la donnée et garde le ton — « L'examen se fait aussi les semaines sans ancre — trois lignes factuelles, le même ton. » On observe : les épaules qui redescendent au mot aussi — la porte reste ouverte, l'examen ne se mérite pas, il se pratique." },
    { anchor: "On observe : la ligne de la faute qui hésite — on rappelle le ton : inventaire, pas amende.",
      add: " Si la faute écrite déborde en histoire — trois lignes de contexte — le praticien coupe par la règle du nom : « Le nom seul. L'histoire reste au carnet privé si elle pèse ; ici, la ligne compte les mots. » On observe : la ligne qui se raccourcit d'elle-même à la seconde écriture — le ton est entré, on n'y revient plus." },
    { anchor: "On observe : les épaules qui s'abaissent vers la troisième ligne.",
      add: " Si une expiration déclenche une scène précise qui monte — l'image, le mot trop dur — le praticien marque l'arrêt : « Nommez-la une fois, à voix basse, puis on reprend à la ligne suivante. » La scène nommée une fois se remet dans le fil ; celle qui revient trois fois se note au carnet de suivi — elle ouvre la séance suivante, pas celle-ci." },
    { anchor: "« Chaque soir avant de dormir, deux minutes : un avancé noté, une faute nommée, un pas daté. Une seule feuille pour la semaine — l'essentiel tient sur une page. »",
      add: " Raté probable : la comptabilité qui déborde sur la nuit — vingt minutes, trois feuilles. Traitement : la règle des deux minutes se réécrit en haut de la feuille comptable ; si le débordement dure deux soirs, la dose baisse à deux lignes — un avancé, un pas — et remonte quand le ton tient. L'inventaire qui grossit n'est pas du zèle : c'est un procès qui reprend — on le coupe avant qu'il siège." },
  ],

  // 106 — Séance 10 · Les Attachements Détachés
  106: [
    { anchor: "On observe : l'inventaire qui porte ses fruits — on s'appuie dessus pour cartographier.",
      add: " Si le premier pas a été fait, le praticien le fait citer en une phrase datée — la réussite devient socle, pas trophée : « Voilà le ton du jour : on relève, on ne juge pas. » Si le pas a été reporté, la donnée se note sans commentaire ; la cartographie se fait pareil — la séance ne pèse pas la semaine, elle relève le terrain." },
    { anchor: "On observe : la colonne « consomme » qui déborde — on attend, on ne tranche pas à sa place.",
      add: " Si la colonne « consomme » tient la page entière, le praticien ne la raccourcit pas : le débordement est la donnée du jour. Mais la colonne « nourrit » se refuse à vide : « Au moins deux lignes — ce qui vous nourrit existe, sinon vous ne seriez pas debout. » On observe : la plume qui cherche à droite après le blocage à gauche — la recherche forcée débloque souvent l'autre colonne en retour." },
    { anchor: "On observe : la main qui se pose vraiment vers la dixième — mesurable ; l'usage choisi reste nommé, jamais interdit.",
      add: " Si une dépendance trop lourde se liste — la personne, l'alcool, la dette — le praticien ne la prend pas comme cible du jour : « Celle-là s'accompagne, elle ne se desserre pas en dix expirations. On prend la suivante, la plus légère des restantes. » La dépendance lourde se note au carnet pour une séance dédiée ou une orientation — la frontière s'écrit sur la feuille, pour la semaine entière." },
    { anchor: "« Cette semaine : moins, à heure fixe, noté. Pas de coupure, pas de serment. » Une minute de silence avant de se lever : le silence fait partie du desserrement.",
      add: " Raté probable : les dix expirations transformées en négociation intérieure — « j'ai le droit de vérifier une fois ? ». Traitement : la consigne remplace le débat — dix expirations, puis le geste si l'envie tient ; le carnet note le résultat, jamais l'argument. Une envie passée dans les dix se coche, une envie tenue se note aussi — les deux lignes valent pareil au relevé du dimanche." },
  ],

  // 107 — Séance 11 · Le Pardon Libérateur
  107: [
    { anchor: "On observe : la place rendue se constate — on s'appuie dessus pour ouvrir le dossier.",
      add: " Si la prise desserrée a tenu toute la semaine, la séance avance sur ce socle ; si elle s'est resserrée, la dette du jour se choisit plus petite : « On prend la dette qui coûte le moins — le déménagement s'apprend sur du petit avant de tenir sur du lourd. » On observe : la poitrine qui se soulève au mot petite — le soulagement autorise l'écriture mieux qu'un discours sur le courage." },
    { anchor: "On observe : la première dette qui arrive avec son détail — on laisse écrire, on ne décape pas.",
      add: " Si la lettre ramène des détails nouveaux au fil de l'écriture — la deuxième version, plus riche — le praticien tient la règle de la première version : « Les détails qui arrivent après servent la rancune, pas la vérité. » La lettre se termine à la première fin, pas à la meilleure. On observe : la main qui hésite à fermer l'enveloppe — on laisse hésiter dix secondes, puis on pose la sienne sur la table, à côté, sans forcer." },
    { anchor: "On observe : la différence du corps avant et après la fermeture de l'enveloppe — mesurable.",
      add: " Si les dix cycles n'agissent pas — la mâchoire reste serrée, la nuque haute — le praticien change le lieu du geste : l'enveloppe se pose à deux mètres, sur le rebord, et la dépose reprend depuis la distance. La place rendue se voit mieux de loin. On observe : le regard qui suit l'enveloppe trois fois, puis lâche à la quatrième expiration — on note le cycle du lâcher." },
    { anchor: "« La lettre reste rangée. Si elle rouvre, on la relit à heure fixe — jamais au milieu de la nuit. » Une minute de silence avant de se lever : le silence fait partie de la dépose.",
      add: " Raté probable : la relecture du soir transformée en enrichissement — la plume repart, le dossier grossit. Traitement : l'heure fixe dure cinq minutes, lecture seule, stylo hors de la pièce ; si la lettre s'est enrichie malgré la règle, la version grossie repart à l'enveloppe sans être lue en séance — le déménagement se mesure à la place rendue, pas au volume du dossier." },
  ],

  // 108 — Séance 12 · L'Entretien du Fond
  108: [
    { anchor: "On observe : les onze semaines en un survol — le client confirme ou corrige.",
      add: " Si le survol se résume à « ça va mieux », le praticien demande une scène datée par semaine citée — deux suffisent : « Une fois où ça s'est vu. » Sans scène, la semaine sort du survol ; avec une scène, elle entre au bilan. On observe : le carnet qui se rouvre à l'envers pour chercher la date — le geste vaut la phrase, on le laisse durer." },
    { anchor: "On observe : la question de la fissure qui ralentit la plume — on attend, sans dramatiser.",
      add: " Si la fissure se cherche — « aucune en ce moment » — le praticien vérifie par le corps : « Le sommeil, la mâchoire, l'écran : où est-ce que ça craque d'abord ? » Une fissure se nomme toujours par un signal physique ; la ligne reste courte — son nom, pas son histoire, même règle que la séance 9." },
    { anchor: "On observe : le fond se touche du doigt, il ne se déclare pas.",
      add: " Si la phrase de clôture sonne creux — dite trop vite — le praticien la rebranche sur un point d'entretien précis, lu juste avant : « Je sais ce qui me tient — le retour de 12 h 30. » La phrase rebranchée descend. On observe : la voix qui baisse d'un ton à la cinquième répétition, les mains posées à plat — le fond se touche du doigt une seconde fois, mesurable ; on note l'heure." },
    { anchor: "« La révision se fait à l'heure fixe, devant la carte — trois coches, une ligne, un mois sur l'autre. » Une minute de silence : le silence fait partie de l'entretien. Le praticien nomme la séance pour ce qu'elle est : une clôture, pas une fin.",
      add: " Raté probable : garder les trois points d'entretien « pour être sûr » au lieu d'un rituel permanent unique. Traitement : la règle se redit — un point tenu un trimestre vaut trois points tenus une semaine ; les deux autres restent sur la carte, prêts à reprendre à la révision suivante. Et la séance ne se clôt pas par un encouragement : elle se clôt par l'heure — la date de la première révision, écrite en bas de carte avant que le client ne se lève." },
  ],

  // ─────────────────────────── CYCLE 2 ───────────────────────────

  // 121 — Séance 13 · Trauma (musulmane)
  121: [
    { anchor: "On observe : la question des trois signaux arrête la plume — on attend, elle reprend seule.",
      add: " Si la plume reste levée plus d'une minute, le praticien ne relit pas la question : il ramène au refuge — « Main sur le sternum, une expiration. La feuille attend, elle ne fuit pas. » Le refuge précède la question, jamais l'inverse. On observe : la respiration qui reprend au toucher du sternum, la plume qui redescend — l'ordre du geste est la sécurité elle-même." },
    { anchor: "le mot « stop » vaut ici aussi, séance ramenée à l'ancrage seul.",
      add: " Si le fragment s'ouvre à la quatrième répétition, le praticien pose sa propre main à côté de celle du client — jamais dessus sans accord, l'accord se demande en début de séance : « Si je pose la mienne près de la vôtre, dites-le moi maintenant. » On observe : le chiffre de l'échelle redit par le client à voix basse — le retour à l'ancrage se vérifie par le chiffre, pas par le visage : un visage calme ne garantit rien, le chiffre oui." },
    { anchor: "« Allah, sois mon refuge avant que la mémoire ne frappe. » — Amine. Une minute de silence, la porte refermée derrière les yeux.",
      add: " La dose se vérifie par relecture du client : sept répétitions matin et soir, jamais pendant un fragment — la règle s'écrit en gras sur la carte : main au sternum d'abord, les mots ne passent qu'après, jamais à la place. Raté probable : le dhikr tenté comme porte contre la mémoire qui frappe la nuit. Traitement : la nuit ne se compte pas — lumière allumée, eau bue, retour au lit sans chiffre ; le carnet note la nuit au matin, la séance clinique la reçoit." },
    { anchor: "le chiffre de l'échelle du protocole et un mot sur le refuge — tenu ou grince.",
      add: " Si le chiffre monte deux soirs de suite malgré le refuge, la semaine raccourcit : la séance clinique reprend la main avant la séance spirituelle suivante — l'ordre s'inverse sans débat. Raté à surveiller : le refuge devenu rituel automatique, répété à la chaîne sans chiffre noté — le chiffre est le corps du suivi ; sans lui, on repart de l'ancrage seul la semaine suivante." },
  ],

  // 122 — Séance 14 · Anxiété (musulmane)
  122: [
    { anchor: "On observe : le chiffre de l'échelle du protocole arrive avant tout commentaire ; on le note, on ne le discute pas.",
      add: " Si les deux données se contredisent — trois nuits tenues, chiffre à 7 — le praticien garde les deux : « Trois nuits tenues, chiffre haut : les deux disent vrai. L'entraînement avance et l'angoisse parle — aucun ne gomme l'autre. » On observe : le soulagement aux mots les deux disent vrai — la contradiction autorisée détend la poitrine mieux qu'une explication." },
    { anchor: "On observe : la question de la taille arrête la plume — silence entier, on attend.",
      add: " Si la plume reste levée une minute entière, le praticien ramène au souffle avant la question : « Une expiration, les mains ouvertes — la feuille attend. » La reprise passe par le corps ; la question se relit une seule fois, à voix basse. On observe : la paume qui s'ouvre avant la plume qui descend — l'ordre du geste compte, on le note au carnet de suivi." },
    { anchor: "On observe : une inquiétude qui remonte au comptage ; on la nomme, elle repart avec l'expiration suivante.",
      add: " Si le comptage tourne au contrôle — le client qui compte pour ne pas sentir — le praticien reprend le compte à voix haute pour dix répétitions puis se tait : la voix extérieure décharge la surveillance intérieure. On observe : le souffle qui s'élargit à la reprise du silence — l'adresse s'installe quand la surveillance lâche ; on note la répétition à laquelle le souffle a changé." },
    { anchor: "« Allah, Tu me suffisis — fais que ma poitrine le sache. » — Amine. Trente secondes de silence, les mains ouvertes.",
      add: " Raté probable : les dix cycles tentés à 3 h comme porte contre l'insomnie — le comptage qui se bat contre la nuit. Traitement : la règle se redit debout, lampe allumée — la nuit ne se compte pas : eau, lumière, retour au lit sans chiffre ; les dix cycles se gardent pour les décisions du jour. Si le réveil de 3 h tient trois nuits de suite, la séance clinique avance d'une semaine — l'ordre des séances se plie à la nuit, jamais l'inverse." },
    { anchor: "le chiffre d'angoisse et le nombre de fois où les mots ont passé avant le scénario.",
      add: " Si le chiffre reste plat toute la semaine — ni hausse ni baisse — le dimanche se note pareil : la stabilité après des mois de montée est déjà un cran, on l'écrit au carnet pour ne pas la négliger. Le rituel du matin se tient avant le téléphone, mains ouvertes — la ligne du soir vérifie la poitrine : « fais que ma poitrine le sache » se mesure au chiffre, pas à l'humeur." },
  ],

  // 124 — Séance 16 · Colère (musulmane)
  124: [
    { anchor: "On observe : le plan en quatre gestes du protocole a-t-il passé avant la première parole ; on note le chiffre, on ne le commente pas.",
      add: " Si le plan a passé une fois seulement, la séance ne s'ouvre pas sur le raté : le praticien fait décrire la seule fois tenue — « Sortir, eau, respirer, revenir : lequel des quatre a le plus coûté ? » Le coût se nomme, l'entraînement se branche dessus : c'est le maillon faible qui se répète, pas le plan entier. On observe : la mâchoire qui travaille au moment du maillon nommé — signal d'entrée, noté sans commentaire." },
    { anchor: "On observe : la question de la source derrière la cible ouvre plus que le débat.",
      add: " Si la source refuse — « c'était juste nul » — le praticien replace la scène du carnet et pose la question de la main : « Où était votre main à cet instant — fermée, ouverte ? » La main se souvient avant l'analyse ; la source arrive souvent à la description du poing. On observe : le poing qui se referme au récit — geste à vif, noté sans être relevé ; il servira au frein rejoué qui suit." },
    { anchor: "On observe : la troisième répétition tombe plus bas que la première — le corps lâche ; on note le cran.",
      add: " Si la montée rejouée à vide reste froide — rien ne monte — le praticien n'invente pas d'image : « Alors on entraîne la séquence sans la chaleur — elle passera en vraie. » Le frein se répète à vide trois fois, mots inclus ; le vrai test sera daté au carnet. Si la chaleur monte trop en rejouant — poing dur, souffle court — la séance s'arrête à l'eau : le verre se boit debout, le retour à la chaise se fait après, sans mots." },
    { anchor: "On observe : la réponse cite un endroit précis du corps ou de la semaine, pas une théorie du pardon.",
      add: " Si la réponse reste théorique — « c'est mieux de retenir » — le praticien revient au corps : « Où l'avez-vous senti descendre — poitrine, gorge, mains ? » L'endroit nommé vaut mieux qu'un principe : la séance n'installe pas des principes, elle installe des freins datés. On observe : la main qui s'ouvre spontanément pendant la réponse — le frein repasse tout seul, noté au carnet de suivi." },
    { anchor: "« Allah, couvre-moi au moment où ma main se ferme. » — Amine. Trois respirations avant de se lever.",
      add: " Raté probable : l'istighfar transformé en excuse sociale — trois mots dits à moitié pour éviter la munajat du soir. Traitement : la règle du protocole tient — les mots se posent sur le frein, la munajat de cinq lignes s'écrit le soir pareil ; au carnet, les deux notations l'une sans l'autre se repèrent au dimanche et se refaient. Si la parole dure quand même après les trois mots, la ligne se note telle quelle : le frein se construit en semaines — la première victoire est le chiffre, pas la perfection." },
  ],

  // 125 — Séance 17 · Estime (musulmane)
  125: [
    { anchor: "On observe : le chiffre de valeur du protocole arrive avant le récit ; on le note, on ne le console pas.",
      add: " Si le chiffre baisse malgré la semaine travaillée, le praticien garde les deux données : « Le chiffre descend, la phrase-spirale a tourné six fois : les deux disent vrai. La séance ne force pas la hausse — elle installe la citation devant la charge. » On observe : la nuque qui se redresse au mot citation — la donnée reclassée en matériau se voit dans le corps avant le discours." },
    { anchor: "On observe : la résistance écrite telle quelle — c'est elle la matière, on ne la corrige pas.",
      add: " Si la résistance tourne au réquisitoire — trois lignes contre soi — le praticien coupe par la question de la source : « Cette phrase, qui l'a dite le premier — vous, ou quelqu'un avant vous ? » La question rejoint les deux colonnes du protocole E : la spirale ne cite jamais sa source, le verset cite la sienne. On observe : la plume qui s'arrête sur « je ne sais pas » — le ne sait pas se garde : c'est la première faille du mur, elle va à la séance clinique, pas au procès." },
    { anchor: "On observe : la deuxième répétition change d'adresse — de la tâche vers la phrase-spirale.",
      add: " Si la citation coince au premier passage — la gorge qui serre — le praticien la fait dire assis, les deux pieds au sol, deux fois de plus : le sol porte ce que la gorge refuse. On observe : le dos qui s'appuie réellement au fauteuil à la troisième répétition — l'appui est le signal d'installation ; on note l'heure, elle prédit la semaine comme le chiffre du protocole." },
    { anchor: "« Allah, fais que je porte ma charge, pas celle que la spirale ajoute. » — Amine. Une minute de silence, la feuille pliée en deux.",
      add: " Raté probable : la citation transformée en démentie forcée — dix fois par jour devant chaque doute, épuisante. Traitement : la dose reste trois fois, devant les tâches qui écrasent seulement — la liste des tâches datées se relit au matin, une minute, colonne gauche ; hors liste, la phrase ne s'impose pas. Si le chiffre de valeur reste plat une semaine entière, la séance clinique reprend la main avant la séance 18 — l'ordre se plie au noyau, jamais l'inverse." },
  ],

  // 113 — Séance 17 · Estime (universelle)
  113: [
    { anchor: "On observe : ce que le client ajoute spontanément pour minimiser — « juste », « quand même », « c'était normal ».",
      add: " Si les minimiseurs arrivent en rafale — trois en une phrase — le praticien les fait compter à voix haute par le client lui-même : « Comptez-les. Trois mots pour recouvrir un fait daté : le fait a tenu vingt minutes, les trois mots ont tenu la journée. » Le comptage démonte mieux qu'une réfutation. On observe : le rire bref au troisième mot compté — rire de reconnaissance, pas de moquerie ; on le note sans l'exploiter." },
    { anchor: "On observe : la question du miroir arrête la plume — le jugement vient vite, le fait tarde ; on attend, sans remplir.",
      add: " Si le jugement arrive à la place du fait — « j'ai été nul ce jour-là » — le praticien repasse la règle des deux colonnes : « Le jugement va à droite, entre guillemets, avec sa date. Le fait attend à gauche — qui, quoi, quand. » La séparation se fait par l'écriture, jamais par le débat. On observe : la date cherchée au carnet — la recherche de date est le geste attendu du jour, on la laisse durer." },
    { anchor: "On observe : la main qui hésite avant d'écrire un fait positif ; on l'écrit quand même.",
      add: " Si l'hésitation dure — la main posée, la plume levée — le praticien baisse la barre du fait : « Une ligne suffit : l'heure, le verbe. Pas d'adjectif, pas de preuve. » Le fait minimum entre ; le registre se remplit en semaines, pas en séance. On observe : la respiration qui se raccourcit au moment d'écrire, puis se rallonge à la relecture — la plume a écrit ce que la poitrine n'osait pas ; on note les deux temps." },
    { anchor: "« La valeur ne se gagne pas le soir — elle se constate. » Une minute de silence avant de se lever : le silence fait partie du registre.",
      add: " Raté probable : les trois faits du soir qui deviennent des jugements déguisés — « j'ai été parfait ». Traitement : la règle se relit avant d'écrire — sans adjectif, un verbe, une date ; l'adjectif repéré se note d'un cercle au carnet, jamais effacé : le cercle montre le travail restant sans le transformer en faute. Si deux soirs passent sans registre, la dose baisse à un fait — un seul fait daté vaut trois faits rêvés." },
  ],
};

/** normalize search exactement comme demandé */
function buildSearch(meta: string, titre: string, html: string): string {
  return (meta + titre + html).toLowerCase().replace(/<[^>]+>/g, " ");
}

async function main() {
  const ids = Object.keys(ENRICH).map(Number).sort((a, b) => a - b);

  // ── 1) Lecture + validation de toutes les ancres avant toute écriture ──
  const before: Record<number, { html: string; meta: string; titre: string; len: number }> = {};
  let errors = 0;
  for (const id of ids) {
    const s = await db.seance.findUnique({ where: { id } });
    if (!s) { console.log(`✗ séance ${id} : INTROUVABLE`); errors++; continue; }
    before[id] = { html: s.html, meta: s.meta, titre: s.titre, len: s.html.length };
    const firstAdd = ENRICH[id][0].add.slice(0, 40);
    if (s.html.includes(firstAdd)) {
      console.log(`= séance ${id} : déjà enrichie (sentinelle trouvée) — skip`);
      continue;
    }
    for (const e of ENRICH[id]) {
      const count = s.html.split(e.anchor).length - 1;
      if (count !== 1) {
        console.log(`✗ séance ${id} : ancre ${count === 0 ? "INTROUVABLE" : "NON UNIQUE (x" + count + ")"} → « ${e.anchor.slice(0, 70)}… »`);
        errors++;
      }
    }
  }
  if (errors > 0) {
    console.log(`\nABORT : ${errors} erreur(s) d'ancre — aucune écriture effectuée.`);
    await db.$disconnect();
    process.exit(1);
  }

  // ── 2) Application : html + search uniquement ──
  let totalAdded = 0;
  const report: { id: number; titre: string; voie: string; before: number; after: number }[] = [];
  for (const id of ids) {
    const s = await db.seance.findUnique({ where: { id } });
    if (!s) continue;
    const firstAdd = ENRICH[id][0].add.slice(0, 40);
    if (s.html.includes(firstAdd)) continue; // déjà enrichie

    let html = s.html;
    for (const e of ENRICH[id]) {
      const idx = html.indexOf(e.anchor);
      html = html.slice(0, idx) + e.anchor + e.add + html.slice(idx + e.anchor.length);
    }
    const search = buildSearch(s.meta, s.titre, html);
    await db.seance.update({ where: { id }, data: { html, search } });
    totalAdded += html.length - s.html.length;
    report.push({ id, titre: s.titre, voie: s.voie, before: s.html.length, after: html.length });
    console.log(`✓ séance ${id} : ${s.html.length} → ${html.length} chars (+${html.length - s.html.length})`);
  }

  // ── 3) Vérification finale : relecture DB + volume + champ search présent ──
  console.log("\n── Vérification finale (relecture DB) ──");
  const final = await db.seance.findMany({ where: { id: { in: ids } }, orderBy: [{ voie: "asc" }, { num: "asc" }] });
  let below = 0;
  for (const s of final) {
    const b = before[s.id]?.len ?? 0;
    const flag = s.html.length < 5600 ? "  ← SOUS LE SEUIL" : s.html.length > 7000 ? "  ← AU-DESSUS DE 7,000" : "";
    if (s.html.length < 5600) below++;
    const searchOk = s.search === buildSearch(s.meta, s.titre, s.html);
    console.log(`s${s.id} [${s.voie}] n°${s.num} ${s.titre.slice(0, 34).padEnd(34)} ${String(b).padStart(5)} → ${String(s.html.length).padStart(5)} (+${s.html.length - b}) search:${searchOk ? "OK" : "KO"}${flag}`);
  }
  console.log(`\nTotal chars ajoutés : ${totalAdded}`);
  console.log(`Séances encore < 5,600 : ${below}`);
  if (report.length === 0) console.log("(aucune écriture cette exécution — déjà enrichies)");
  await db.$disconnect();
}

main().catch((e) => { console.error(e); process.exit(1); });
