import { ProtocoleDef } from "./types";

/* ─────────────────────────────────────────────────────────────────────
   P-3 — Protocoles UNIVERSELS (jumeaux cliniques de A-K, voie non
   religieuse). Mêmes sujets, même architecture clinique, autre manière
   d'emmener : souffle, imagerie mentale, écriture, activation
   comportementale, auto-compassion. AUCUNE référence religieuse.
   Scripts verbatim entre « guillemets ». Versets : "" (vide).
   Paires croisées : V↔A, W↔B, X↔C, Y↔D, Z↔E, AA↔F, AB↔G, AC↔H,
   AE↔I, AF↔J, AG↔K. AD réservé aux protocoles ados — n'existe pas ici.
   ───────────────────────────────────────────────────────────────────── */

export const PROTOCOLES_P3: ProtocoleDef[] = [
  {
    id: "V",
    nom: "Trauma — Le Port Sécurisant",
    famille: "clinique",
    verset: "",
    duree: "40' (+ 20' ouverture)",
    consigne:
      "La phrase-sécurité choisie par le participant, administrée à doses croissantes ; la mémoire n'est approchée que par fragments, depuis un port amarré — jamais au-delà du supportable.",
    objectif:
      "Installer un port intérieur fiable (une phrase de sécurité personnelle associée à la respiration) et approcher la mémoire traumatique par fragments, toujours depuis l'amarrage — jamais en force.",
    materiel:
      "Pièce calme à porte fermable · deux chaises en angle · carnet et stylo du participant · verre d'eau · liste écrite des 3 signaux d'arrêt propres au participant",
    securite:
      "NE PAS conduire cette séance si flashbacks quotidiens, dissociation sévère ou usage actif de substances : orientation psychiatrie/thérapie spécialisée d'abord. Ne jamais faire revivre la scène complète ; l'exposition reste fractionnée et le mot « stop » vaut arrêt immédiat, sans justification à fournir. Séance en binôme ou supervision recommandée pour tout praticien non formé au trauma. Aucune promesse de guérison : ce travail accompagne un suivi, il ne le remplace jamais.",
    publicCible: "universel",
    trancheAge: "Adultes",
    paire: "A",
    deroule: [
      {
        nom: "Ouverture longue — recentrage du cadre",
        duree: "20 min",
        corps:
          "Pour un protocole trauma, l'ouverture fait partie de la séance : elle installe la sécurité AVANT tout travail de mémoire.<br><br>Accueil sans précipitation : « Ici, rien ne sera forcé. Vous restez aux commandes de tout ce qui se passe. » Installez les deux chaises en angle (pas face à face — moins exposant). Verre d'eau à portée de main.<br><br>Reprenez la liste des 3 signaux d'arrêt et faites-la valider à voix haute : « Ces trois signaux, c'est vous qui les reconnaissez. S'ils apparaissent, nous stoppons, sans explication à donner. » Posez le cadre en une phrase : « Nous allons construire un port intérieur. Son amarre sera une phrase que VOUS choisirez — vos propres mots, ceux qui disent le vrai du calme. Chaque fois que la mémoire poussera, le port sera là, et vous déciderez du rythme. »",
      },
      {
        nom: "Accueil et contractualisation",
        duree: "5 min",
        corps:
          "Demandez en une question ouverte : « Où en êtes-vous depuis la dernière fois, sur une échelle de 1 à 10 ? » Notez la réponse — elle servira de repère de fin de séance.<br><br>Contractualisez la séance du jour : quelle dose de travail le participant accepte aujourd'hui ? « Aujourd'hui, on touche seulement la porte de la mémoire, pas la pièce entière. Êtes-vous d'accord sur ce périmètre ? » Si la réponse est hésitante, réduisez le périmètre à l'ancrage seul — une séance d'ancrage réussie vaut mieux qu'une exposition précipitée. Précisez la règle du port : à tout moment, la main sur le sternum et la phrase-sécurité permettent de revenir amarrer, sans avoir à expliquer pourquoi.",
      },
      {
        nom: "Construire le port — phrase de sécurité et souffle",
        duree: "8 min",
        corps:
          "Faites asseoir les deux pieds au sol, dos soutenu. Guidez la respiration : inspiration 4 temps, expiration 6 temps, 6 cycles.<br><br>Puis faites CHOISIR la phrase-sécurité — elle doit venir du participant, jamais de vous : « Cherchez la phrase courte qui, pour vous, dit le calme vrai. Exemples : je suis ici et je suis à l'abri / le danger est passé / je peux poser cela. Testez-en deux ou trois, prenez la vôtre. » Une phrase de 4 à 8 mots, affirmative, au présent — jamais négative (« je ne suis plus en danger » : le cerveau entend le danger).<br><br>Installation : main posée sur le sternum, phrase dite intérieurement deux fois sur l'expiration. Script d'encrage : « Cette phrase, avec ce souffle, devient votre amarre. Quand la mémoire poussera, vous n'aurez pas à combattre : vous poserez la main, vous direz votre phrase. » Faites répéter le geste une fois, à vide.",
      },
      {
        nom: "Exposition fractionnée — le bord du quai seulement",
        duree: "12 min",
        corps:
          "Demandez au participant de choisir le fragment le PLUS léger de la mémoire (jamais le noyau). « Décrivez seulement le bord de la scène : un décor, un son, une lumière. Comme vu depuis le quai, jamais depuis la vague. » 2 minutes de description maximale.<br><br>Après chaque fragment : retour immédiat au port — main sur le sternum, phrase-sécurité dite deux fois, 4 respirations longues. Observez les 3 signaux d'arrêt entre chaque fragment.<br><br>Si un signal apparaît : STOP complet, retour au présent par les 5 sens (ce que vous voyez, entendez, sentez sous les pieds). Ne jamais pousser : « Le travail se fait depuis l'amarrage, sinon il se dérobe. » Deux fragments suffisent à une séance — la dose est la protection.",
      },
      {
        nom: "Intégration — nommer sans rouvrir",
        duree: "10 min",
        corps:
          "Sortie du travail de mémoire, explicitement : « Nous remettons le reste derrière la porte du port. Elle ferme. Votre phrase reste avec vous. »<br><br>Écriture d'intégration (5 min, carnet) : le participant note en 3 phrases — ce que j'ai touché aujourd'hui, ce qui m'a aidé, ce que je m'accorde pour la prochaine étape. Ne relisez pas à voix haute : le carnet reste sien.<br><br>Reliez l'expérience à l'image sans surinterpréter : « Vous n'avez pas fui la mémoire, vous l'avez approchée depuis un port amarré. C'est ce que fait un marin prudent : il ne nie pas la tempête — il choisit quand sortir, et depuis quel quai. »",
      },
      {
        nom: "Clôture et pont vers la semaine",
        duree: "5 min",
        corps:
          "Reprenez l'échelle 1-10 du début et comparez à voix haute — l'écart, s'il est modeste, se souligne : « De 6 à 5, c'est une marche gagnée. »<br><br>Prescription de la semaine, en doses : main sur le sternum + phrase-sécurité, deux fois par jour (matin et avant le coucher), 2 minutes à chaque fois — SANS évoquer la mémoire hors séance. « Le port s'entraîne à vide ; il sera solide quand la mémoire viendra. »<br><br>Fixez le rendez-vous suivant et rappelez la consigne d'alerte : si des flashbacks quotidiens apparaissent entre deux séances, contact avant de poursuivre — c'est le seuil qui impose une orientation spécialisée. Terminez par trois respirations lentes, silencieuses, chacun pour soi.",
      },
    ],
  },
  {
    id: "W",
    nom: "Anxiété — La Résilience Par le Souffle",
    famille: "clinique",
    verset: "",
    duree: "40'",
    consigne:
      "Le rythme du souffle 4-6 comme régulateur du système nerveux ; chaque crainte remise à sa taille mesurée — pas à sa taille ressentie.",
    objectif:
      "Installer le rythme respiratoire 4-6 comme frein physiologique mobilisable partout, et réduire la charge anxieuse en remettant chaque crainte à sa taille mesurée plutôt qu'à sa taille ressentie.",
    materiel:
      "Pièce calme · chaise stable · carnet · stylo · petit galet lisse (ou équivalent tactile) · minuteur silencieux",
    securite:
      "Attaques de panique récurrentes, symptômes cardiovasculaires inexpliqués ou anxiété généralisée invalidante depuis plusieurs mois : orientation médicale/thérapeutique avant d'approfondir. La cohérence 4-6 ne remplace jamais un avis médical. Ne jamais promettre la disparition de l'anxiété : l'objectif est une anxiété gouvernable, pas une absence d'anxiété — aucune promesse de guérison.",
    publicCible: "universel",
    trancheAge: "Adultes",
    paire: "B",
    deroule: [
      {
        nom: "Accueil — mesurer le terrain",
        duree: "5 min",
        corps:
          "Question ouverte : « Sur une échelle de 1 à 10, où s'est installée l'angoisse cette semaine ? » Notez le chiffre — il servira de repère de fin de séance.<br><br>Puis localisez : « Où le corps la porte-t-il ? Poitrine, gorge, ventre, mains ? » Faites pointer la zone sans chercher à la faire disparaître — elle devient un indicateur utile, pas un ennemi.<br><br>Cadre de la séance en une phrase : « Aujourd'hui, on n'apprend pas à ne plus avoir peur. On apprend à avoir un frein — et à mesurer les craintes à leur vraie taille. » Si le participant rapporte des crises aiguës très récentes, gardez la séance au registre de l'apaisement seul : pas de travail sur les craintes aujourd'hui, le frein d'abord.",
      },
      {
        nom: "Installation du frein 4-6 et de l'ancre tactile",
        duree: "10 min",
        corps:
          "Deux pieds au sol, dos soutenu. Expliquez le mécanisme en une phrase : « L'expiration longue actionne le frein du système nerveux — c'est physiologique, pas de la croyance. »<br><br>Guidez 6 cycles : inspiration 4 temps par le nez, expiration 6 temps par la bouche entrouverte. Les 2-3 premiers cycles sont souvent inconfortables : normal, précisez-le. Comptez à voix haute les 3 premiers, puis laissez le participant compter intérieurement.<br><br>Ajoutez l'ancre : le galet dans la paume, pressé légèrement à chaque expiration, pendant 4 cycles supplémentaires. Script d'encrage : « Ce geste — galet + 4-6 — devient votre frein portable. Il fonctionne dans le métro, au bureau, à 3 heures du matin. » Faites ensuite retirer le galet et refaire 2 cycles rien qu'avec la main fermée : l'ancre doit survivre sans l'objet.",
      },
      {
        nom: "Mise à l'échelle des craintes",
        duree: "12 min",
        corps:
          "Le participant écrit ses 3 craintes dominantes de la semaine, une par ligne. Pour chacune, trois questions écrites : <strong>combien de fois, concrètement, cette crainte s'est-elle réalisée ?</strong> (histoire réelle, pas impression) ; <strong>quel est le pire scénario réaliste</strong> — réaliste, pas maximal ? ; <strong>que resterait-il debout même dans ce pire cas ?</strong> (capacités, personnes, ressources).<br><br>Entre chaque crainte : 4 cycles de 4-6 avec le galet — le corps doit rester sous le seuil d'activation.<br><br>Synthétisez sans minimiser : « Possible n'est pas probable. Votre angoisse traite le possible comme le probable — c'est exactement ce que le chiffrage démonte. » Si une crainte est fondée (danger réel, dette imminente), sortez-la du registre de l'angoisse : elle devient un problème à résoudre, avec un plan daté — pas un spectre à apaiser.",
      },
      {
        nom: "Répétition sous charge légère",
        duree: "8 min",
        corps:
          "Test en conditions réelles, à charge contrôlée : « Prenez la crainte la plus légère de votre liste. Je la laisse active une minute — vous la laissez travailler. » Après 60 secondes : galet + 4 cycles de 4-6. Mesurez l'intensité avant/après sur 0-10, à voix haute.<br><br>Refaites un second tour si le premier montre une baisse mesurable ; arrêtez s'il montre une montée — deux tours sous charge suffisent, la séance n'est pas un stress-test.<br><br>Soulignez le résultat mécanique : « Vous venez de déclencher la crainte volontairement et de la faire redescendre avec votre frein. Ce n'est plus elle qui décide de l'horaire. » Ne jamais enchaîner avec une crainte forte : le gain du jour tient à la réussite mesurable, pas à l'ambition du moment.",
      },
      {
        nom: "Clôture — la prescription du frein",
        duree: "5 min",
        corps:
          "Reprenez l'échelle 1-10 du début, comparez, soulignez tout écart à la baisse.<br><br>Prescription de la semaine : 4-6 + geste de la main fermée, deux fois par jour à heure fixe (matin et soir), 5 minutes — SANS attendre que l'angoisse soit là. « Le frein s'installe à vide ; il sera fiable sous charge. » Le galet reste dans la poche : chaque fois que la main le trouve, un cycle complet de 4-6.<br><br>Le carnet des craintes reste à la maison : une mise à l'échelle écrite par semaine suffit hors séance — au-delà, le chiffrage devient rumination. Fixez le rendez-vous suivant et rappelez : si l'angoisse devient invalidante (insomnie persistante, évitements qui s'étendent), contact avant de poursuivre et avis médical si nécessaire.",
      },
    ],
  },
  {
    id: "X",
    nom: "Dépression — Reconstruire le Fil",
    famille: "clinique",
    verset: "",
    duree: "40'",
    consigne:
      "L'activation d'abord : UNE micro-action, minuscule, réelle. La ligne du temps réécrite : la nuit n'est pas l'état du monde. Le journal démonte les pensées noires une par une.",
    objectif:
      "Relancer le moteur par une seule micro-action réalisée ou programmée dans la séance, et réinstaller la perspective temporelle : la nuit traversée est un segment de la ligne, pas l'état du monde.",
    materiel:
      "Pièce calme, lumière naturelle si possible · chaise et table · carnet · stylo · liste graduée de micro-actions préparée par le praticien",
    securite:
      "Anhédonie totale depuis 3 semaines ou plus, idées noires, pensées de mort ou d'auto-agression : orientation médicale/psychiatrique systématique AVANT de poursuivre — demandez directement, sans détour. Ne jamais formuler de « forcez-vous » : la fatigue dépressive n'est pas de la paresse. Jamais de promesse que « ça passe » ; l'objectif du jour est un premier geste, pas la guérison.",
    publicCible: "universel",
    trancheAge: "Adultes",
    paire: "C",
    deroule: [
      {
        nom: "Accueil sans exigence",
        duree: "5 min",
        corps:
          "Posez un cadre à basse intensité dès l'entrée : « Vous êtes venu. La séance a déjà commencé — rien d'autre n'est exigé aujourd'hui. »<br><br>Mesurez l'énergie sur 0-10 (énergie, pas humeur) et notez-le. Quel que soit le chiffre, accueillez-le : « Un 2 est une donnée exploitable. Un 0 aussi. »<br><br>Vérifiez les signaux d'alerte en une question directe, sans détour ni dramatisation : « Sur les deux dernières semaines, des pensées de vous faire du mal ? » Si oui — la séance devient une séance d'orientation : contact médical/psychiatrique immédiat, protocole suspendu, sans culpabilisation. Sinon, annoncez le plan : « Aujourd'hui : une micro-action, une ligne du temps, une pensée noire démontée. Pas dix. Une. »",
      },
      {
        nom: "La ligne du temps — la nuit n'est pas l'état du monde",
        duree: "10 min",
        corps:
          "Sur une page du carnet, tracez une ligne horizontale : la vie du participant, de l'enfance à la projection à 80 ans. Faites marquer le segment sombre actuel — sa durée réelle, datée le plus honnêtement possible.<br><br>Puis faites marquer ce qui existe AVANT et ce qui peut exister APRÈS. La plupart des personnes déprimées dessinent la nuit sur toute la page : faites-la ressortir au crayon, puis effacez le débordement : « La nuit occupe la place qu'elle occupe — pas tout le papier. Regardez la ligne : elle a traversé des périodes noires avant celle-ci, et elle continue après. »<br><br>Ne promettez rien sur la fin du segment : la promesse n'est pas l'outil, la géométrie l'est — la nuit est un segment, pas le cadre entier. Faites garder cette page ouverte jusqu'à la fin de la séance.",
      },
      {
        nom: "Journal de confrontation — une pensée noire",
        duree: "10 min",
        corps:
          "Choisissez UNE pensée noire récurrente, notée verbatim : « je ne vaux plus rien », « je vais toujours retomber »… Deux colonnes au carnet.<br><br>Colonne gauche : la pensée, telle quelle. Colonne droite : les faits vérifiables qui la corrigent, la nuancent ou la précisent — pas des pensées positives : des faits. Une promesse tenue la semaine dernière, une personne qui a rappelé, une tâche menée à terme malgré l'épuisement. Interdisez les adjectifs dans la colonne droite : uniquement des actes, datés.<br><br>Concluez en une phrase écrite par le participant, nuancée et crédible : « Cette pensée dit X. Les faits datés disent Y. » Relisez à voix haute une fois. C'est un journal qui se poursuit hors séance : une pensée par jour, la même mécanique, 3 minutes — jamais la pile entière d'un coup.",
      },
      {
        nom: "Activation — UNE micro-action",
        duree: "10 min",
        corps:
          "Sortez la liste graduée de micro-actions. Choisissez-en UNE avec le participant — la plus petite qui bouge quelque chose : ouvrir la fenêtre deux minutes, remplir un verre d'eau, envoyer un message d'un mot, marcher jusqu'au coin de la rue. Si elle peut se faire maintenant, dans la pièce, faites-la maintenant : le protocole gagne à se terminer sur un fait accompli.<br><br>Sinon, programmez-la comme une ordonnance : jour exact, heure exacte, durée exacte, écrite dans le carnet. « Pas d'inspiration demandée : l'action d'abord, l'énergie suit — c'est le sens réel de la mécanique. »<br><br>Anticipez l'obstacle probable (« je n'y arriverai pas ») par une réduction immédiate : si l'action paraît trop lourde, coupez-la en deux sur place, jusqu'à ce qu'elle devienne presque dérisoire. Le critère de réussite est « fait », jamais « ressenti ».",
      },
      {
        nom: "Clôture — le fil, pas la corde",
        duree: "5 min",
        corps:
          "Reprenez l'échelle d'énergie 0-10 du début — comparez sans exiger de hausse : « Stagner n'est pas échouer. La ligne bouge quand elle bouge. »<br><br>Prescription de la semaine, en doses minimales : la micro-action programmée (jour, heure, durée — déjà écrite) et le journal de confrontation, une pensée par jour, 3 minutes. Rien d'autre — la surcharge est l'ennemie du redémarrage, refusez-la explicitement si le participant en demande plus.<br><br>Fixez le rendez-vous suivant et rappelez le signal d'alerte : anhédonie qui s'installe au-delà de trois semaines, pensées noires qui montent — contact direct avant la séance, orientation si nécessaire. Terminez sur la page de la ligne du temps, encore ouverte : « La nuit est un segment. Vous êtes la ligne. »",
      },
    ],
  },
  {
    id: "Y",
    nom: "Colère — Le Mécanisme Sous le Volcan",
    famille: "clinique",
    verset: "",
    duree: "40'",
    consigne:
      "Cartographier le mécanisme sous le volcan — déclencheur, sensation, impulsion — et interposer une pause physiologique avant toute réponse. La lettre de 5 lignes s'écrit, ne s'envoie jamais.",
    objectif:
      "Décoder la chaîne déclencheur→sensation→impulsion qui précède chaque éruption et installer une pause physiologique fiable : la colère est traitée sous le seuil, jamais actionnée vers l'autre.",
    materiel:
      "Pièce calme · carnet · stylo · accès à de l'eau froide (robinet, gourde fraîche ou glaçon dans un sac) · feuille séparée pour la lettre",
    securite:
      "Violences physiques déjà commises envers soi ou autrui, ou colère comme seule émotion accessible : orientation thérapeutique spécialisée — et en contexte de violence conjugale, priorité à la sécurité et à une prise en charge dédiée : ce protocole n'est pas l'outil. Ne jamais faire lire la lettre à l'autre ni l'envoyer. Jamais de promesse que la colère « disparaît » : l'objectif est qu'elle ne décide plus à la place du participant.",
    publicCible: "universel",
    trancheAge: "Adultes",
    paire: "D",
    deroule: [
      {
        nom: "Accueil — reconstruire le dernier épisode",
        duree: "6 min",
        corps:
          "Prenez le dernier épisode de colère (pas le pire — le dernier) et reconstruisez-le en faits, sans relitigation : quand, où, avec qui, intensité 0-10.<br><br>Puis remontez la chaîne des 90 secondes PRÉCÉDANT l'éruption : « Que s'est-il passé juste avant, dans le corps ? Chaleur, mains, mâchoire, souffle ? Quelle sensation est arrivée en premier ? » La plupart des participants décrivent l'explosion et jamais l'allumage : c'est l'allumage qui nous intéresse.<br><br>Cadre de la séance : « La colère n'est pas le problème — elle est une alarme. Le problème, c'est ce qu'elle déclenche avant que vous ayez votre mot. Aujourd'hui, on installe 90 secondes de votre côté de la chaîne. »",
      },
      {
        nom: "Cartographie des déclencheurs",
        duree: "10 min",
        corps:
          "Sur le carnet, trois colonnes : <strong>déclencheur</strong> (ce qui l'allume — situation précise, pas personne-cible : « quand on me coupe la parole », pas « mon collègue ») ; <strong>sensation corporelle en premier</strong> (l'alarme physique) ; <strong>impulsion</strong> (ce que le corps veut faire avant que la raison parle).<br><br>Remplissez à partir du dernier épisode, puis élargissez aux 2-3 épisodes précédents. Cherchez le motif récurrent : la plupart des volcans ont un unique filon — être nié, humilié, débordé, injustement traité. Nommez-le : « Sous la lave, il y a un filon unique. Le vôtre semble être : … » Laissez le participant compléter la phrase par écrit.<br><br>Cette page ne quitte pas la séance : elle est un outil de repérage, pas un dossier à charge contre qui que ce soit.",
      },
      {
        nom: "La pause physiologique — 90 secondes",
        duree: "8 min",
        corps:
          "Installez le protocole d'urgence, dès la première sensation d'alarme : <strong>main froide</strong> — passer les mains sous l'eau froide, tenir un glaçon ou presser une gourde fraîche 20 secondes (le froid coupe la montée autonome) ; puis <strong>3 respirations longues</strong> — inspiration 4, expiration 6, comptées ; puis une seule phrase intérieure : « Le filon, pas la lave. »<br><br>Faites SIMULER le protocole sur place : évoquez une contrariété légère 30 secondes (un souvenir mineur), puis déclenchez la pause réelle — gourde fraîche pressée ou mains passées sous l'eau si accessible, puis 3 respirations. Mesurez 0-10 avant/après, à voix haute.<br><br>Précisez la règle d'or : pendant la pause, aucune phrase n'est prononcée, aucun message n'est envoyé — 90 secondes de silence physiologique, toujours gagnables, même au milieu d'une réunion.",
      },
      {
        nom: "La lettre de 5 lignes — jamais envoyée",
        duree: "10 min",
        corps:
          "Sur une feuille séparée, le participant écrit la lettre à la personne visée par le dernier épisode — <strong>5 lignes maximum</strong>, jamais envoyée. Structure imposée : ligne 1, le fait exact (« quand tu as fait X… ») ; ligne 2, l'effet sur moi (« j'ai ressenti… ») ; ligne 3, le besoin derrière la colère (« ce dont j'avais besoin… ») ; ligne 4, la demande pour l'avenir (« je demanderais… ») ; ligne 5, blanche — la lettre s'arrête au besoin.<br><br>Interdits : sarcasme, histoire complète, règlement de comptes rétrospectif. Si ça déborde : couper, respirer, reprendre à la ligne 3.<br><br>À la fin : la lettre reste dans le carnet, pas dans la messagerie. « Cette lettre a fait son travail dès qu'elle existe. Elle ne doit rien prouver à personne — elle a transformé la lave en texte. »",
      },
      {
        nom: "Clôture — le plan des 90 secondes",
        duree: "6 min",
        corps:
          "Reprenez l'intensité 0-10 de l'épisode d'ouverture : la cartographie a-t-elle changé la lecture ? Soulignez tout gain de distance — « Passer de 8 à 7, c'est reprendre une seconde de décision. »<br><br>Prescription de la semaine : le protocole main froide + 3 respirations dès la première alarme, appliqué AVANT toute réponse, même quand ça semble inutile ; la lettre de 5 lignes à chaque épisode notable, jamais envoyée. Écrivez les deux en tête du carnet, sous la cartographie.<br><br>Fixez le rendez-vous suivant. Rappelez la limite du protocole : si un épisode physique a lieu d'ici là, ou si la colère vise un contexte de danger réel, contact immédiat — ce n'est plus du registre de la séance, c'est du registre de la sécurité.",
      },
    ],
  },
  {
    id: "Z",
    nom: "Estime de soi — La Valeur Propre",
    famille: "clinique",
    verset: "",
    duree: "40'",
    consigne:
      "La voix critique n'a pas le monopole du commentaire : deux colonnes — ce qu'elle affirme, ce que les faits soutiennent. Attributions réalistes, puis une action alignée avec ses valeurs.",
    objectif:
      "Désamorcer la voix critique en la confrontant aux faits consignés, et réinstaller une valeur fondée sur des actes alignés avec ses propres valeurs — pas sur l'approbation extérieure.",
    materiel:
      "Pièce calme · carnet ouvert sur deux colonnes vierges · stylo · fiche des 5-6 valeurs personnelles préparée en amont",
    securite:
      "Estime de soi effondrée associée à une dépression installée, à une auto-dévalorisation obsessive ou à des comportements d'auto-agression : orientation thérapeutique d'abord. Ne jamais contredire frontalement la voix critique (« mais si, vous valez quelque chose ! ») : les démentis mal calibrés la renforcent. Jamais de promesse d'amour-propre reconstruit en une séance : l'objectif est que la voix critique ne parle plus seule, et que des actes comptent.",
    publicCible: "universel",
    trancheAge: "Adultes",
    paire: "E",
    deroule: [
      {
        nom: "Accueil — repérer la voix",
        duree: "7 min",
        corps:
          "Question d'entrée : « Quand ça va mal, quelle est la phrase qui tourne dans votre tête ? » Faites-la noter verbatim, sans adoucir : c'est un document d'expertise, pas un aveu.<br><br>Cartographiez la voix : son vocabulaire (toujours, jamais, nul, incapable…), ses heures de pointe (la nuit, après les réseaux, après les repas de famille), à qui elle ressemble — souvent un mélange d'anciennes voix : parent, professeur, hiérarchie. « Cette voix n'est pas vous. C'est un enregistrement qui se fait passer pour vous. »<br><br>Cadre de la séance : « On ne va pas la museler — on va lui retirer le monopole. Deux colonnes, des faits, une action. »",
      },
      {
        nom: "Deux colonnes — la critique contre les faits",
        duree: "10 min",
        corps:
          "Colonne gauche : 3 phrases-types de la voix critique, écrites telles quelles. Colonne droite : uniquement des faits vérifiables — promesses tenues, tâches menées à terme, aide apportée, preuves que des personnes comptent sur le participant. Règle stricte : les sentiments ne sont pas des faits, les jugements non plus ; uniquement du datable et du prouvable.<br><br>Puis confrontez colonne par colonne : « La critique affirme X. Quelle ligne de droite répond à X ? » Quand aucune ligne ne répond, cherchez ensemble le fait minimal le plus proche — la critique exagère l'échelle, les faits la recadrent.<br><br>Ne forcez jamais la conclusion : le participant écrit lui-même la phrase-croisement en bas de page. C'est sa phrase, pas la vôtre — c'est toute la différence, et c'est ce qui la rend crédible à ses propres oreilles.",
      },
      {
        nom: "Attributions réalistes",
        duree: "8 min",
        corps:
          "La spirale de la mauvaise estime a deux biais jumeaux : succès attribués au hasard, échecs attribués à l'essence. Démontez les deux.<br><br>Prenez un succès récent que le participant a minimisé (« coup de chance ») : re-attribuez avec précision — quelle compétence ? quel effort ? quelle décision a rendu le coup de chance possible ? Écrivez l'attribution corrigée.<br><br>Prenez un échec récent que le participant a absorbé en totalité : redistribuez — part de contexte, part des autres, part d'une compétence manquante (donc apprenable). « Un échec de compétence s'entraîne. Un échec d'essence ne s'entraîne pas — c'est pour ça que la spirale préfère la deuxième version. » Faites écrire la redistribution en une phrase, au bas de la page.",
      },
      {
        nom: "Une action alignée avec vos valeurs",
        duree: "10 min",
        corps:
          "Sortez la fiche des valeurs personnelles (préparée en amont ; si absente, en extraire 3 en séance : ce qui compte assez pour déplacer une journée — loyauté, soin, exactitude, création…).<br><br>Choisissez UNE valeur et UNE action de la semaine qui l'exprime, petite et datée : valeur « loyauté » → un appel à cet ami laissé de côté ; valeur « soin » → une demi-heure de cuisine réelle pour soi ; valeur « exactitude » → rendre un dossier propre au lieu de parfait. Écrivez : valeur, action, jour, heure.<br><br>Point clé : la valeur de l'action ne dépend pas du retour extérieur. « Vous ne faites pas ça pour être approuvé. Vous le faites parce que c'est à vous. » Répétez la phrase une fois et faites-la noter au bas de la page d'action — elle sera relue le soir de l'action.",
      },
      {
        nom: "Clôture — la valeur se prouve",
        duree: "5 min",
        corps:
          "Reprenez la phrase verbatim de l'ouverture et relisez-la à voix haute : demandez au participant ce qu'elle lui fait, maintenant, après les deux colonnes. Notez l'écart — souvent le même texte, un autre poids.<br><br>Prescription de la semaine : l'action de valeur (jour, heure, déjà écrite) et, chaque soir, UNE ligne de faits dans la colonne droite du carnet — pas trois, une. « La valeur ne se déclare pas, elle se consigne. »<br><br>Fixez le rendez-vous suivant et rappelez le signal d'alerte : si l'auto-dévalorisation devient intrusive jour et nuit ou s'accompagne de pensées noires, contact avant de poursuivre — c'est alors une autre affaire, qui relève d'abord d'un avis médical ou thérapeutique.",
      },
    ],
  },
  {
    id: "AA",
    nom: "Deuil — Traverser la Marée",
    famille: "clinique",
    verset: "",
    duree: "40'",
    consigne:
      "Le lien se maintient par lettre et objet de liaison — pas par l'acharnement du portrait. Aucune chronologie imposée du chagrin : les vagues arrivent, on apprend leur dosage.",
    objectif:
      "Installer un rituel laïque de lien continu avec la personne disparue (lettre, objet de liaison) et outiller le participant à doser les vagues de chagrin — sans chronologie imposée, sans déni du lien.",
    materiel:
      "Pièce calme · papier à lettre · enveloppe · stylo · mouchoirs accessibles · l'objet de liaison apporté par le participant s'il en a choisi un (photo, montre, écharpe…)",
    securite:
      "Deuil compliqué (impossible d'évoquer la personne plus de quelques secondes des mois après, symptômes post-traumatiques, alcoolisation, effondrement du fonctionnement quotidien) : orientation thérapeutique spécialisée — le deuil compliqué se soigne. Idées noires associées au deuil : orientation immédiate. Ne jamais imposer de parler de la personne si le participant refuse aujourd'hui ; ne jamais prescrire de chronologie (« un an et ça ira ») — c'est faux, et c'est cruel. Aucune promesse que « ça passe » : la marée ne se programme pas, elle s'accompagne.",
    publicCible: "universel",
    trancheAge: "Adultes",
    paire: "F",
    deroule: [
      {
        nom: "Accueil — l'état de la marée",
        duree: "6 min",
        corps:
          "Installez l'image de travail : « Le chagrin arrive en vagues. On ne commande ni la marée, ni son horaire. On peut apprendre son dosage. »<br><br>Relevez l'état des deux dernières semaines : combien de vagues, ce qui les a déclenchées (une date, une chanson, une odeur, un lieu), ce qui a aidé à passer au travers. Notez sans hiérarchiser — aucune vague n'est « trop » ou « pas assez » : il n'y a pas de chagrin bien fait.<br><br>Cadre de la séance : « Aujourd'hui, pas de chronologie imposée, pas d'étape à valider. Deux choses seulement : un lien qu'on entretient autrement, et un dosage pour les vagues. »",
      },
      {
        nom: "Nommer le lien qui reste",
        duree: "8 min",
        corps:
          "Faites l'inventaire de ce qui demeure : gestes hérités (une façon de plier les serviettes, de parler aux animaux, de ranger), phrases qu'on entend encore en interne, goûts transmis, habitudes prises à deux. Le participant liste par écrit, sans commenter — 5 minutes de listing libre.<br><br>Relisez la liste avec lui et nommez le mécanisme : « Tout ceci, c'est le lien. Il n'a pas disparu avec la personne. Le deuil n'est pas un oubli en cours — c'est un changement de forme du lien. »<br><br>Ce point est décisif pour la suite : beaucoup de participants croient que parler du lien, c'est refuser la réalité. Reprenez la distinction une fois, clairement : « La personne est morte. Le lien, lui, vit encore — et il a besoin d'entretien, pas de silence. »",
      },
      {
        nom: "La lettre au défunt",
        duree: "12 min",
        corps:
          "Papier à lettre, stylo. Consigne d'écriture : « Une lettre à la personne. 8 à 10 lignes maximum. Une seule chose vraie à dire : une gratitude, un reproche jamais formulé, une nouvelle, une excuse — ce qui pèse le plus aujourd'hui. » Écriture silencieuse, 8 minutes. Pas de brouillon, pas de relecture pour la forme : « On écrit pour elle, pas pour être bien écrit. »<br><br>Les larmes font partie du protocole : mouchoirs à portée, pauses autorisées, aucun encouragement à « tenir ».<br><br>À la fin, deux options offertes, au choix strict du participant : lire une seule ligne à voix haute, ou garder le silence total. Ne commentez pas le contenu, ne consolez pas par analyse : « C'est dit. Ça compte. » La lettre va dans l'enveloppe — elle n'est ni envoyée ni brûlée obligatoirement : elle appartient au rituel de la phase suivante.",
      },
      {
        nom: "L'objet de liaison et le rituel",
        duree: "8 min",
        corps:
          "Le participant désigne ou choisit un objet de liaison : apporté de la maison (montre, écharpe, photo) ou choisi sur place (une pierre, un carnet). Cet objet n'est pas une relique à enfermer : il a un usage précis.<br><br>Construisez le rituel laïque en trois réglages : <strong>un moment fixe</strong> — le premier dimanche du mois, la date anniversaire, le coucher du dimanche soir ; <strong>une durée courte</strong> — 10 minutes, ni plus ni moins ; <strong>une clôture nette</strong> — l'objet reprend sa place, l'enveloppe se referme, une respiration longue marque la fin. « Le rituel contient le chagrin dans un périmètre : il n'est pas là pour l'inonder, ni pour l'interdire le reste du mois. »<br><br>Faites noter les trois réglages dans le carnet, avec la date du premier rituel à venir.",
      },
      {
        nom: "Clôture — le plan des vagues",
        duree: "6 min",
        corps:
          "Établissez le plan des vagues en deux situations écrites : <strong>la vague en public</strong> — ancrage par les 5 sens, main sur l'objet de liaison s'il est portable, autorisation interne (« une vague passe en 90 secondes, je peux la laisser passer ») ; <strong>la vague à la maison</strong> — la laisser venir, la faire durer le temps qu'elle dure, l'objet et l'enveloppe disponibles mais pas obligatoires.<br><br>Reprenez l'état de la marée d'ouverture : rien à évaluer, tout à accompagner. « La marée ne sera pas plus faible la semaine prochaine — elle sera moins inconnue. »<br><br>Fixez le rendez-vous suivant. Rappelez les signaux d'alerte : si le fonctionnement s'effondre, si l'alcool devient un appui, si des idées noires apparaissent — contact immédiat, orientation. Terminez en silence, l'objet posé entre vous deux, une respiration longue chacun.",
      },
    ],
  },
  {
    id: "AB",
    nom: "Peur — Descendre du Spectre",
    famille: "clinique",
    verset: "",
    duree: "40'",
    consigne:
      "Réduire le spectre à une donnée mesurable — nommée, chiffrée, découpée en cinq marches. Sans le nier, sans le fuir : exposition graduelle, souffle 4-6 en appui, première marche franchie en séance.",
    objectif:
      "Transformer une peur floue en données mesurables (objet précis, probabilité, intensité) et construire une échelle d'exposition de cinq marches dont la première est franchie dans la séance.",
    materiel:
      "Pièce calme · carnet · stylo · minuteur · si possible un support tangible lié à la peur (photo, objet, enregistrement) pour la marche 1",
    securite:
      "Antécédents de malaise vagal, trouble cardiaque ou panique sévère : avis médical avant toute exposition. Le « stop » du participant vaut arrêt immédiat, sans justification à fournir ; jamais d'exposition surprise ou non convenue. Exposition ciblée uniquement — si la peur porte sur un danger réel et présent (violence, harcèlement, menace), ce protocole n'est PAS l'outil : priorité sécurité et orientation. Aucune promesse de disparition de la peur : l'outil vise la maîtrise par marches, pas l'insensibilité.",
    publicCible: "universel",
    trancheAge: "Adultes",
    paire: "G",
    deroule: [
      {
        nom: "Accueil — dessiner le spectre",
        duree: "6 min",
        corps:
          "Question d'ouverture : « De quoi avez-vous peur, exactement ? » Les réponses sont presque toujours floues — c'est le matériau de départ, pas un échec. Relevez ensuite ce que la peur interdit : la liste des évitements, notée telle quelle (« je ne prends plus l'ascenseur », « je ne rouvre plus mes courriers »).<br><br>Faites décrire la signature corporelle : où ça se passe dans le corps, à quel moment ça monte, combien de temps ça dure. Le spectre devient déjà moins fantomatique quand il a une anatomie.<br><br>Cadre de la séance : « On ne va pas vous jeter dans la peur. On va la mesurer, la découper en marches, et en franchir une seule aujourd'hui — la plus petite. »",
      },
      {
        nom: "Traduire le spectre en données",
        duree: "8 min",
        corps:
          "Quatre questions écrites, une par ligne : <strong>quoi, précisément ?</strong> (pas « les chiens », mais « les chiens non tenus en laisse dans le parc du quartier ») ; <strong>quelle probabilité réaliste ?</strong> en pourcentage — l'estimation d'avant est notée, la re-estimation après vérification aussi ; <strong>quelle intensité ?</strong> 0-100, à la seule évocation du mot ; <strong>quel coût d'évitement ?</strong> ce que la fuite coûte chaque semaine (temps, liens, santé, argent).<br><br>Synthétisez : « Une peur nommée avec cette précision a déjà perdu la moitié de son flou. Le reste se perd par les marches, pas par les discours. » Ne discutez pas la probabilité à la place du participant : faites-le vérifier lui-même, chiffres en main, même si le résultat reste élevé — l'honnêteté du calcul fait partie de l'outil.",
      },
      {
        nom: "Construire l'échelle — cinq marches",
        duree: "10 min",
        corps:
          "Sur une page, cinq marches de bas en haut. Marche 1 : un contact médiatisé et quasi neutre (regarder la photo de l'objet, tenir un document, passer devant le lieu fermé). Marche 5 : la situation évitée elle-même. Entre les deux, le participant définit 3 marches intermédiaires réelles — chacune avec son intensité prévue 0-100, espacées d'environ 20-30 points.<br><br>Règles écrites au bas de la page : on monte d'une marche seulement quand la précédente redescend sous 30 ; une marche se répète autant de fois que nécessaire — répéter n'est pas reculer ; aucune marche n'est franchie par surprise, jamais, même « pour lui faire plaisir ».<br><br>Validez ensemble la marche 1 : elle doit être franchissable AUJOURD'HUI, en séance. Si elle dépasse 50 d'intensité prévue, redescendez-la d'un cran sur place.",
      },
      {
        nom: "Première marche — souffle 4-6",
        duree: "10 min",
        corps:
          "Préparation : 6 cycles de respiration 4-6, pieds au sol. Puis exposition de la marche 1 convenue : photo tenue dans les mains, enregistrement écouté, lieu traversé avec vous. Minuteur en marche, intensité notée à voix haute à 0, 2 et 5 minutes.<br><br>Règle de maintien : rester en contact jusqu'à ce que l'intensité descende à moins de la moitié du pic — ou 5 minutes maximum. Pendant le contact : pas de distraction, pas de dialogue rassurant permanent — juste la respiration 4-6 et l'observation : « Regarde ce que fait ton corps. Il monte, il culmine, il redescend. »<br><br>Si « stop » est prononcé : arrêt immédiat, retour au présent par les 5 sens, aucun reproche — la marche se refait plus tard, et un stop bien exécuté est une réussite du protocole, pas un échec du participant. Notez l'intensité finale dans le carnet.",
      },
      {
        nom: "Clôture — le plan des marches",
        duree: "6 min",
        corps:
          "Comparez intensité avant séance / pic / fin de marche 1 : la courbe descendante est la donnée clé — faites-la verbaliser : « Vous venez de voir votre corps apprendre. »<br><br>Plan de la semaine : marche 1 répétée trois fois (jours précis, durées courtes), puis marche 2 seulement si la marche 1 redescend sous 30. Écrivez les jours et les créneaux — un plan non daté n'est pas un plan.<br><br>Fixez le rendez-vous suivant et rappelez la règle d'alerte : si une marche déclenche des crises de panique répétées ou si les évitements s'étendent à de nouveaux domaines, contact avant de poursuivre. Terminez sur l'échelle : « Cinq marches. Vous en avez fait une. Le spectre, lui, n'en a jamais monté aucune. »",
      },
    ],
  },
  {
    id: "AC",
    nom: "Solitude — Le Cercle et le Centre",
    famille: "clinique",
    verset: "",
    duree: "40'",
    consigne:
      "D'abord une compagnie intérieure réelle — le lieu sûr visualisé — ensuite un plan social concret : une personne, un créneau, un geste. La solitude se travaille des deux côtés.",
    objectif:
      "Installer une compagnie intérieure fiable par la visualisation d'un lieu sûr, puis transformer l'isolement en un plan social unique et daté : une personne, un créneau, un geste.",
    materiel:
      "Pièce calme · deux chaises confortables · carnet · stylo · liste (même incomplète) des personnes-contact possibles",
    securite:
      "Isolement total depuis des mois (aucun contact humain régulier), anhédonie généralisée, repli avec altération marquée du fonctionnement : orientation thérapeutique — l'isolement peut être un symptôme dépressif, pas un trait de caractère. Ne jamais culpabiliser (« sortez, voyez du monde » est interdit). La visualisation est suspendue immédiatement si elle produit un malaise : certains « lieux sûrs » sont contaminés par des souvenirs — vérifier le lieu choisi avant de commencer.",
    publicCible: "universel",
    trancheAge: "Adultes",
    paire: "H",
    deroule: [
      {
        nom: "Accueil — cartographier l'isolement",
        duree: "7 min",
        corps:
          "Inventaire sans jugement : « Qui reste-t-il, aujourd'hui, avec qui un contact est encore possible ? » Une personne compte, même lointaine, même ancienne. Notez la liste telle quelle — une liste à une ligne est un résultat, pas un échec.<br><br>Puis remontez le rétrécissement : quand le cercle s'est resserré, à quelle occasion, ce qu'il a coûté et — point délicat mais nécessaire — ce qu'il a PROTÉGÉ. La solitude a souvent une fonction : éviter un jugement, préserver une image, économiser une énergie épuisée. Nommez la fonction : « On ne va pas casser une protection sans la comprendre. »<br><br>Cadre : « Aujourd'hui, deux chantiers : une compagnie qui ne dépend de personne, et un geste vers une personne qui existe. »",
      },
      {
        nom: "La compagnie intérieure — construire le lieu sûr",
        duree: "10 min",
        corps:
          "Visualisation guidée, voix lente, pauses longues : « Fermez les yeux si c'est confortable. Choisissez un lieu — réel ou composé — où vous vous êtes senti en sécurité. Un bord de mer, une pièce, une forêt claire. » Construisez ensemble les détails sensoriels un à un : la lumière (quelle heure du jour), la température, ce qui se touche, ce qui s'entend de loin, ce qui se sent sous les pieds.<br><br>Installez la règle d'or du lieu : « C'est un lieu où rien n'est demandé à personne. Vous y êtes sans dette et sans audience. » Laissez 4 à 5 minutes de visite silencieuse, puis ramenez par trois respirations lentes.<br><br>Vérification après la visualisation : certains participants réalisent que le lieu choisi est chargé (maison d'enfance, hôpital) — si un malaise s'exprime, on change de lieu sans analyser : la séance ne fait pas d'archéologie.",
      },
      {
        nom: "Sortie et transfert — la visite rapide",
        duree: "5 min",
        corps:
          "Débriefez en une question : « Qu'est-ce qui, dans ce lieu, a le plus compté ? » La réponse donne l'élément d'ancrage — souvent un détail minuscule : la température d'un plaid, un bruit d'eau.<br><br>Entraînez la version courte, utilisable dans la vraie vie : yeux ouverts ou mi-clos, 2 minutes, trois détails sensoriels seulement + une expiration longue. Faites faire une visite rapide maintenant, chronométrée : « Deux minutes suffisent. Le lieu complet, c'est pour la maison ; la visite rapide, c'est pour la salle d'attente, le transport, la nuit. »<br><br>Cette compagnie intérieure n'a pas vocation à remplacer le social — elle le rend supportable à préparer. Posez la phrase : « Le centre n'est pas un substitut du cercle. Il est ce qui rend le cercle moins angoissant à approcher. »",
      },
      {
        nom: "Le plan social — une personne, un créneau, un geste",
        duree: "12 min",
        corps:
          "Choisissez UNE personne de la liste d'ouverture — la plus accessible, pas la plus idéale. Un créneau exact cette semaine : jour, heure, durée courte (30 minutes maximum au début). Un geste unique : un message de trois lignes, un appel de dix minutes, un café sans enjeu.<br><br>Écrivez les trois éléments, puis rédigez la première phrase du message à voix haute avec le participant — simple et sans justification : « Ça fait un moment. Je pensais à toi. Un café la semaine prochaine ? » Anticipez l'obstacle central — la peur du rejet — par le souffle : 4-6 avant l'envoi, pas après la réponse.<br><br>Règle de déception, écrite d'avance : si la réponse tarde ou est tiède, le plan ne s'annule pas — on choisit la personne suivante de la liste. Le rejet d'une personne n'est pas le verdict du cercle entier.",
      },
      {
        nom: "Clôture — le centre et le cercle",
        duree: "6 min",
        corps:
          "Reprenez les deux chantiers d'ouverture : la compagnie intérieure est installée (visite rapide deux fois par jour, matin et soir, 2 minutes) et le plan social est daté (personne, créneau, geste — déjà écrits).<br><br>Prescription de la semaine : les deux visites rapides quotidiennes, l'envoi du geste au créneau fixé, et — détail décisif — aucune analyse du résultat le soir même : « Le soir de l'envoi, on note le fait. On ne note pas la question spiralée. »<br><br>Fixez le rendez-vous suivant et rappelez le signal d'alerte : si le repli s'approfondit, si la liste se vide de toute personne envisageable, si une tristesse constante s'installe — contact avant de poursuivre, orientation thérapeutique si nécessaire.",
      },
    ],
  },
  {
    id: "AE",
    nom: "Addictions — Retrouver sa Source Interne",
    famille: "clinique",
    verset: "",
    duree: "40' + 40 jours",
    consigne:
      "La fausse source apaise trois minutes et facture trois semaines. La source interne — valeurs, liens, capacités prouvées — demande de l'entraînement et rend tout. Substitution à l'heure des rituels perdus, plan 40 jours posé en séance. Accompagnement médical toujours requis.",
    objectif:
      "Distinguer la fausse source (soulagement immédiat, coût différé) de la source interne (valeurs, liens, capacités déjà prouvées), et poser un plan de substitution concret à l'heure des rituels perdus, cadré sur 40 jours.",
    materiel:
      "Pièce calme · carnet · stylo · fiche imprimée du plan 40 jours · l'heure-type de la journée notée en amont (l'heure où la conduite prenait place)",
    securite:
      "ACCOMPAGNEMENT MÉDICAL TOUJOURS REQUIS — le sevrage non supervisé est dangereux, potentiellement mortel pour l'alcool et les benzodiazépines (convulsions, delirium). Ce protocole accompagne un suivi addictologique ; il ne le remplace JAMAIS. Aucune négociation de réduction de dose en séance : cela relève du médecin. Rechute = donnée clinique, pas échec moral : on la note, on la reprend en séance suivante, sans honte. Jamais de promesse d'arrêt définitif.",
    publicCible: "universel",
    trancheAge: "Adultes",
    paire: "I",
    deroule: [
      {
        nom: "Accueil — l'état du suivi et du corps",
        duree: "7 min",
        corps:
          "Commencez par le suivi, pas par la conduite : « Qui vous suit médicalement ? Depuis quand ? Dernier contact ? » Si aucun suivi n'existe et que la substance comporte un risque de sevrage physique (alcool, benzodiazépines, opioïdes), la séance s'arrête ici à l'orientation : c'est la décision de la séance, pas une parenthèse.<br><br>Sinon, relevez l'état de la semaine : intensité maximale de l'envie (0-10), nombre d'épisodes, ce qui a tenu quand ça a tenu. Sans moralisation : « Les chiffres de cette page sont des instruments, pas des notes. »<br><br>Cadre : « Aujourd'hui, on regarde ce que la fausse source fournissait — et ce que votre source interne peut fournir à la place. On pose aussi un plan de 40 jours. »",
      },
      {
        nom: "La fausse source — le bilan honnête",
        duree: "8 min",
        corps:
          "Deux colonnes au carnet, sur la conduite elle-même : <strong>ce qu'elle a apporté</strong> — en 3 minutes : détente, oubli, sommeil, courage social, vide moins vide. Laissez tout écrire sans censure : l'honnêteté est la condition du travail. <strong>Ce qu'elle a coûté</strong> — en 3 semaines : sommeil, argent, liens, estime, mémoire, liberté.<br><br>Lisez les deux colonnes à voix haute, l'une après l'autre, et nommez la mécanique : « Ce n'était pas de la faiblesse. C'était un analgésique — efficace trois minutes, qui facture à des taux usuriers. Vous n'êtes pas le problème : le deal l'est. »<br><br>Interdiction de transformer la colonne de droite en tribunal : on inventorie des coûts, on ne juge pas une personne. La colonne reste au carnet — elle servira de repère au moment des envies fortes.",
      },
      {
        nom: "La source interne — inventaire",
        duree: "10 min",
        corps:
          "Trois rubriques, écrites en détail : <strong>valeurs</strong> — ce qui compte assez pour déplacer une journée (être digne de confiance pour ses enfants, être présent, créer, soigner) ; <strong>liens</strong> — les personnes qui comptent encore : une seule suffit, nommée, avec la nature du lien ; <strong>capacités prouvées</strong> — une période où le participant a tenu (un mois propre, une année sans, une épreuve traversée) : la preuve existe, elle est datable.<br><br>Reliez l'inventaire au diagnostic : « La fausse source est externe : il faut l'acheter, la cacher, la renouveler. La source interne est dans cette page — rien à acheter, personne à tromper, impossible à confisquer. Mais elle exige de l'entraînement : c'est l'objet du plan. »<br><br>Faites garder cette page ouverte jusqu'à la fin de la séance : elle est le cœur du protocole.",
      },
      {
        nom: "La substitution à l'heure des rituels perdus",
        duree: "8 min",
        corps:
          "Identifiez l'heure précise du rituel perdu : le verre de 19 h, la cigarette du balcon de 22 h, le scroll de 1 h du matin. L'addiction est aussi une architecture d'horaire : c'est cette architecture qu'on reconstruit.<br><br>Concevez la séquence de substitution pour CETTE heure exacte, corps d'abord puis sens : <strong>corps</strong> — une marche de 10 minutes, une douche, un breuvage chaud dans une tasse dédiée ; <strong>sens</strong> — cinq minutes d'écriture dans le carnet, un message à la personne nommée en rubrique « liens », cinq lignes de musique aimée.<br><br>Répétez la séquence mentalement avec le participant : « 19 h sonne. Le corps demande l'ancien rituel. Vous enchaînez la séquence — pas pour oublier l'envie : pour la traverser occupé. L'envie culmine en 10-15 minutes et redescend seule. » La séquence s'écrit dans le carnet, horaire en tête de page.",
      },
      {
        nom: "Le plan 40 jours",
        duree: "5 min",
        corps:
          "Sortez la fiche imprimée et remplissez-la ensemble : date de départ = demain ; chaque jour, deux cases seulement — <strong>séquence de substitution faite : oui/non</strong> et <strong>envie maximale du jour : /10</strong> ; un mot d'honnêteté en marge si besoin.<br><br>Trois règles écrites en tête de fiche : la fiche se remplit même les mauvais jours — surtout les mauvais jours ; une rechute se NOTE, ne se cache pas, et n'annule pas le comptage de la séquence ; le rendez-vous hebdomadaire de contrôle est fixé maintenant, jour et heure, avec le praticien et/ou le médecin.<br><br>« Quarante jours, c'est assez long pour que la source interne commence à couler, assez court pour être tenu. On ne demande pas la perfection : on demande les deux cases. »",
      },
      {
        nom: "Clôture",
        duree: "2 min",
        corps:
          "Reprenez l'échelle d'envie de la semaine : le chiffre reste le chiffre — ce qui a changé, c'est le plan qui existe. Faites noter une ligne d'engagement au carnet, écrite par le participant : « Pendant 40 jours, à 19 h, je fais la séquence. »<br><br>Rappelez les deux vigilances en une phrase chacune : suivi médical incontournable — tout symptôme physique entre deux rendez-vous (tremblements, sueurs, confusion) = appel médical immédiat ; rechute notée = reprise sans honte.<br><br>Fixez le prochain rendez-vous et terminez sur la page de la source interne, encore ouverte : « Tout ce qui est sur cette page est à vous. Personne ne peut vous le confisquer. »",
      },
    ],
  },
  {
    id: "AF",
    nom: "Burnout — Raviver le Feu Juste",
    famille: "clinique",
    verset: "",
    duree: "40'",
    consigne:
      "Le repos légitimé : un arrêt prescrit est une prescription, pas une démission. Inventaire d'énergie en quatre zones, puis UNE limite posée cette semaine — pas dix.",
    objectif:
      "Légitimer le repos comme acte de reconstruction (pas comme échec), cartographier l'énergie sur quatre zones et poser une seule limite ferme et datée pour la semaine qui vient.",
    materiel:
      "Pièce calme · chaise confortable · carnet · stylo · grille d'inventaire des 4 zones (corps / émotions / liens / sens) en fiche",
    securite:
      "Symptômes physiques persistants (douleurs thoraciques, perte de poids, troubles du sommeil majeurs) ou idées noires : orientation médicale d'abord — le burnout avéré est un diagnostic médical et l'arrêt de travail relève du médecin. Ne jamais pousser au « retour d'efficacité » rapide : la rechute est la complication la plus fréquente des retours précipités. UNE seule limite par semaine — en poser dix d'un coup garantit leur effondrement. Aucune promesse de récupération complète : la reconstruction se mesure en semaines, pas en séances.",
    publicCible: "universel",
    trancheAge: "Adultes",
    paire: "J",
    deroule: [
      {
        nom: "Accueil — l'état du feu",
        duree: "6 min",
        corps:
          "Reconstituez l'arrivée à l'épuisement sans chercher de coupable : « Racontez les trois derniers mois en faits — charge, horaires, sommeil, ce que le corps a dit et quand il l'a dit. » Le corps est témoin, pas accusé.<br><br>Mesurez l'énergie sur 0-10 (énergie physique et psychique, pas humeur) et notez-le — repère de fin de séance. Demandez la première sensation du matin au réveil : c'est souvent là que l'épuisement se déclare le plus honnêtement.<br><br>Cadre de la séance : « Aujourd'hui, trois choses : légitimer le repos, mesurer ce qui s'est éteint et où, et poser UNE limite. Une seule. »",
      },
      {
        nom: "Le repos légitimé",
        duree: "8 min",
        corps:
          "Travaillez frontalement la culpabilité du repos — c'est le verrou principal du burnout. Démontez la croyance en trois temps : « Le muscle ne grossit pas à l'entraînement : il grossit entre les séances. Le repos n'interrompt pas la reconstruction — il EST la reconstruction. » ; « Un arrêt prescrit est une prescription. La prendre au sérieux, c'est suivre un traitement — la contourner, c'est le saboter. » ; « Vous ne devez pas votre valeur à votre débit. »<br><br>Faites écrire la phrase qui résonne le plus, en grosses lettres, première page du carnet. Demandez où cette légitimation se heurte encore : l'entourage, un supérieur, une voix interne — nommez-le sans le résoudre tout de suite.<br><br>Si un arrêt de travail est en cours : vérifiez qu'il est respecté à la lettre. Si non, c'est la première limite à poser — voir la phase suivante.",
      },
      {
        nom: "Inventaire d'énergie — quatre zones",
        duree: "12 min",
        corps:
          "Grille en quatre zones, chacune notée 0-10 puis commentée d'une phrase : <strong>corps</strong> — sommeil réel, douleurs, énergie au lever ; <strong>émotions</strong> — irritabilité, aplatissement, décharges ; <strong>liens</strong> — quelles relations nourrissent, quelles relations prélèvent (nommez-les) ; <strong>sens</strong> — ce qui avait du sens dans le travail avant, ce qui en reste, ce qui a été dénaturé.<br><br>Lisez la grille traversée : chez la plupart des burnouts, le corps est à sec et le sens s'est éteint AVANT les liens — faites repérer la chronologie de l'extinction. « On ne rallume pas un feu en jetant du bois sur toutes les zones d'un coup : on identifie d'abord ce qui s'est éteint en premier. »<br><br>Cette grille est répétée chaque semaine : c'est le tableau de bord du réveil, pas un diagnostic.",
      },
      {
        nom: "UNE limite posée",
        duree: "9 min",
        corps:
          "Choisissez UNE limite pour la semaine — la plus petite qui change une équation : notifications professionnelles coupées après 19 h ; un soir sans écran ; une tâche déléguée nommément ; un créneau de repos inscrit et non négociable. Si un arrêt de travail est en cours, la limite est souvent : ne plus consulter la messagerie du tout.<br><br>Rédigez la phrase exacte à dire et à qui : « À partir de lundi, je consulte la messagerie jusqu'à 18 h. Après, ça attend le lendemain. » Anticipez la résistance prévisible (insistance, urgence fabriquée) et la réponse en une phrase — répétée, calme, sans justification longue.<br><br>Faites répéter la phrase à voix haute deux fois, debout si possible. Écrivez : limite, destinataire, jour de mise en œuvre, phrase dite.",
      },
      {
        nom: "Clôture — le feu juste",
        duree: "5 min",
        corps:
          "Reprenez l'échelle d'énergie d'ouverture : comparez sans exiger de hausse — la séance ne recharge pas, elle réoriente. « Le feu juste n'est pas l'ancien brasier : il chauffe sans consumer. Il se règle semaine après semaine. »<br><br>Prescription de la semaine : la limite posée (phrase dite, jour tenu) et la grille des 4 zones remplie chaque dimanche soir, 5 minutes. Rien d'autre — la surcharge de résolutions est le réflexe même du burnout : refusez-la explicitement.<br><br>Fixez le rendez-vous suivant et rappelez le signal d'alerte : idées noires, symptômes physiques persistants, envie de reprendre « pour en finir » — contact avant de poursuivre, avis médical si nécessaire.",
      },
    ],
  },
  {
    id: "AG",
    nom: "Culpabilité — Réparer et se Libérer",
    famille: "clinique",
    verset: "",
    duree: "40'",
    consigne:
      "La culpabilité utile se convertit en trois actes : le regret exact, l'arrêt réel, la réparation concrète. Le reste est rumination — elle ne répare rien, elle facture tout.",
    objectif:
      "Convertir la culpabilité en réparation concrète par trois actes précis (regret exact, arrêt, réparation), et distinguer la responsabilité utile — qui agit et solde — de la rumination, qui refacture sans jamais libérer.",
    materiel:
      "Pièce calme · carnet · stylo · papier à lettre ou carte pour la lettre de réparation",
    securite:
      "Si la culpabilité porte sur une victimisation subie (abus, violence : le participant se culpabilise d'avoir subi), NE PAS engager de « réparation » — la responsabilité est entièrement celle de l'auteur : orientation thérapeutique spécialisée. Rumination intrusive persistante, auto-punitions ou pensées d'auto-agression : orientation. La personne lésée peut refuser la réparation : le refus n'annule ni l'acte ni la libération ; jamais de confrontation imposée. Aucune promesse que la culpabilité disparaît : elle se convertit en actes, elle ne s'efface pas.",
    publicCible: "universel",
    trancheAge: "Adultes",
    paire: "K",
    deroule: [
      {
        nom: "Accueil — nommer la dette",
        duree: "7 min",
        corps:
          "Choisissez UNE situation — la plus lourde ou la plus récente, au choix du participant, mais une seule : la pile entière ne se traite pas en une séance. Reconstituez en faits bruts, sans adjectifs : qui a été lésé, quoi exactement s'est passé, quand.<br><br>Relevez le niveau de culpabilité 0-10 et sa fréquence : combien de fois par semaine le film se rejoue. Ces chiffres sont le repère de fin de séance.<br><br>Vérification indispensable avant d'avancer : « Dans cette histoire, êtes-vous l'auteur du tort — ou celui qui l'a subi et qui se l'impute ? » Beaucoup de participants se culpabilisent de ce qu'ils ont SUBI. Si c'est le cas, stop : le protocole s'arrête, la responsabilité se réattribue intégralement à l'auteur — et l'orientation thérapeutique est la suite.",
      },
      {
        nom: "Acte 1 — le regret exact",
        duree: "8 min",
        corps:
          "La rumination parle en essence : « je suis nul », « je suis quelqu'un de mauvais ». Le regret exact parle en faits : « j'ai fait ceci, cela a eu cet effet. »<br><br>Faites écrire la phrase en deux étapes : <strong>le geste précis</strong> — pas « j'ai été mauvais », mais « ce soir-là, j'ai dit devant tous que son travail était médiocre » ; <strong>l'effet réel</strong> — sur la personne nommée, tel qu'il peut être raisonnablement établi (pas inventé au pire). « Je regrette précisément d'avoir…, et cela a eu pour effet… »<br><br>Relisez la phrase à voix haute une fois. Souvent, la douleur descend d'un cran : le flou fait payer plus cher que le fait. « La culpabilité en essence est une prison sans porte. Le regret exact a une porte : il décrit un acte — et un acte se répare. »",
      },
      {
        nom: "Acte 2 — l'arrêt réel",
        duree: "7 min",
        corps:
          "Question frontale, sans détour : « Ce comportement, aujourd'hui : arrêté ou pas encore ? » Si le tort peut encore se produire, l'arrêt précède toute réparation — réparer en cours de dommages n'est pas réparer.<br><br>Si l'arrêt est fait : datez-le par écrit — « arrêté depuis… » — et nommez ce qui a permis l'arrêt. La date compte : elle transforme « je suis » en « j'ai fait, puis j'ai cessé ».<br><br>Si l'arrêt n'est pas fait : c'est l'acte de la semaine, avant toute lettre. Définissez concrètement ce que « arrêté » veut dire, observable : « je ne relaie plus les moqueries, même en plaisantant », avec la situation à risque prévue et la parade écrite. « Un arrêt daté vaut mille remords. Un remords sans arrêt est la rumination qui s'ignore. »",
      },
      {
        nom: "Acte 3 — la réparation : lettre ou geste",
        duree: "12 min",
        corps:
          "Choisissez le format de réparation : une <strong>lettre</strong> (5 à 10 lignes) ou un <strong>geste</strong> concret, proportionné au tort et acceptable par la personne lésée — pas par la culpabilité du participant.<br><br>Structure imposée de la lettre, trois paragraphes : le regret exact (repris de l'acte 1) ; l'arrêt daté (repris de l'acte 2) ; la proposition de réparation — précise, offrable, refusable. <strong>Interdits écrits en marge :</strong> aucun paragraphe d'auto-flagellation (« je suis un monstre »), aucune demande de pardon — « La lettre ne demande rien. Elle n'achète pas d'absolution : elle paie ce qui peut se payer. »<br><br>Rédaction en séance, 8 minutes ; lecture silencieuse ou d'une ligne à voix haute, au choix du participant. La lettre part ou non cette semaine — le participant décide du moment ; le geste, lui, se programme avec jour et heure si choisi.",
      },
      {
        nom: "Responsabilité utile contre rumination",
        duree: "6 min",
        corps:
          "Tracez la frontière en deux colonnes orales : <strong>rumination</strong> — le film se rejoue sans conclusion nouvelle, l'auto-punition remplace l'action, la culpabilité monte au lieu de descendre ; <strong>responsabilité utile</strong> — elle a produit trois actes datés (regret écrit, arrêt daté, réparation programmée) et elle s'arrête là où son travail s'arrête.<br><br>Comparez les chiffres d'ouverture et de fin : la culpabilité descend rarement à zéro — et elle n'a pas à : « Une culpabilité à zéro pour un tort réel serait un mensonge. La différence, c'est qu'elle ne gouverne plus : elle informe. Elle reviendra comme un signal — il sera entendu, il ne prescrira plus rien. »<br><br>Prescription : relire la lettre ou faire le geste au jour choisi ; si le film se rejoue sans conclusion, une seule réponse écrite — « les trois actes sont faits ; le dossier se rouvrira seulement si un nouveau fait apparaît. » Fixez le rendez-vous suivant.",
      },
    ],
  },
];
