import { ProtocoleDef } from "./types";

/* ─────────────────────────────────────────────────────────────────────
   P-5 — Protocoles enfants EN1..EN6 (6-11 ans, accompagnés d'un parent)
   Le PARENT est le co-animateur : toutes les instructions s'adressent à lui.
   Règles transverses : yeux JAMAIS forcés fermés, phases courtes et ludiques,
   corps impliqué, scripts verbatim entre « guillemets », aucune récitation
   coranique longue (le verset est cité par référence et raconté à hauteur
   d'enfant). Paires croisées : EN1↔EN4, EN2↔EN5, EN3↔EN6.
   ───────────────────────────────────────────────────────────────────── */

export const PROTOCOLES_P5: ProtocoleDef[] = [
  {
    id: "EN1",
    nom: "Enfant — Le Souffle du Petit Cœur",
    famille: "clinique",
    verset: "13:28",
    duree: "15-20 min",
    consigne:
      "Le souffle du ballon posé sur le ventre et la répétition douce de « mon cœur se pose », main sur le cœur, avec le verset 13:28 raconté à hauteur d'enfant — jamais les yeux forcés.",
    objectif:
      "Donner à l'enfant un réflexe d'apaisement complet — souffle du ballon, main sur le cœur, phrase « mon cœur se pose » — relié au sens du verset 13:28 : Dieu est proche, le rappel apaise le cœur.",
    materiel:
      "Pièce calme, lumière douce · petit ballon souple gonflé à moitié ou peluche léger · tapis ou lit de l'enfant · feuille blanche + crayons pour le dessin du cœur posé · sablier ou minuteur doux",
    securite:
      "L'enfant reste accompagné pendant toute la séance ; le parent est co-animateur, jamais thérapeute, et ne pose aucun diagnostic. Ne jamais minimiser ni rire d'une détresse persistante : si des peurs envahissent le quotidien (sommeil très perturbé, refus d'école, alimentation, maux de ventre répétés), consultez le médecin ou un pédopsychologue — ce protocole accompagne, il ne remplace jamais un suivi professionnel. Si l'enfant refuse la séance ou un exercice, on ne force jamais : on propose, on reprendra un autre jour. Les yeux ne sont jamais forcés fermés.",
    publicCible: "enfants",
    trancheAge: "6-11 ans (accompagné d'un parent)",
    paire: "EN4",
    deroule: [
      {
        nom: "Accueil — le super-pouvoir du calme",
        duree: "3 min",
        corps:
          "Installez-vous à deux sur un tapis ou sur le lit de l'enfant, lumière douce. Posez devant lui un petit ballon souple gonflé à moitié (ou sa peluche préférée) et laissez-le le prendre : c'est SON outil de séance, il le choisit.<br><br>Dites la règle d'or en une phrase : « Aujourd'hui on apprend un super-pouvoir de calme. Tes yeux peuvent rester ouverts tout le temps, et si tu ne veux pas faire un jeu, on passe. » Ajoutez le rappel de sécurité en douceur, sans dramatiser : ce jeu sert aux petites inquiétudes de tous les jours ; si une peur reste trop grande et revient chaque jour, vous en parlerez ensemble à un médecin.<br><br>Annoncez le programme en trois mots : « On va découvrir comment ton cœur se pose, comme un petit oiseau sur une branche. »",
      },
      {
        nom: "Le ballon sur le ventre — le souffle qui gonfle et se pose",
        duree: "4 min",
        corps:
          "Demandez à votre enfant de s'allonger confortablement, puis de poser le ballon sur son ventre : « Regarde, ton souffle est un vent magique : quand tu inspires, le ballon monte tout doucement ; quand tu souffles, il redescend se coucher. »<br><br>Faites 6 respirations en comptant ensemble à voix haute : « Je gonfle : 1, 2, 3, 4… je dégonfle : 1, 2, 3, 4. » Gardez le compte ludique, pas militaire : si l'enfant rit, le jeu fonctionne aussi. Observez : épaules relâchées, ballon qui monte bien — c'est le signe que le souffle descend dans le ventre.<br><br>Si le souffle reste court et haut (poitrine), montrez l'exemple en posant votre propre ballon sur votre ventre : les enfants copient bien plus vite qu'ils n'écoutent. Jamais de consigne « respire profondément » répétée avec insistance : c'est le jeu qui l'emmène.",
      },
      {
        nom: "La main sur le cœur — « mon cœur se pose »",
        duree: "4 min",
        corps:
          "Faites asseoir l'enfant, dos soutenu contre vous ou contre un coussin. Demandez-lui de poser sa main droite sur son cœur : « Tu sens les petits coups ? C'est ton cœur. Quand tu souffles doucement, il ralentit, comme un cheval qui passe au petit trot. »<br><br>Installez la phrase-magie, dite très doucement, à l'expiration : <strong>« Mon cœur se pose. »</strong> Répétez ensemble 3 fois : vous dites la phrase, il la répète, main sur le cœur, souffle long. Variante acceptée : s'il préfère, il peut la murmurer ou la penser sans la dire.<br><br>Encorez le geste complet : ballon sur le ventre, 2 gonflés-dégonflés, main sur le cœur, phrase dite 2 fois. Faites-le une fois à vide, en félicitant le geste, pas la performance : « Tu viens de fabriquer ton calme, tout seul. »",
      },
      {
        nom: "Le verset du cœur apaisé — 13:28 à hauteur d'enfant",
        duree: "4 min",
        corps:
          "Expliquez la référence avec vos mots, sans longue récitation : « Dans le Coran, Dieu dit une très belle chose : quand on pense à Lui, notre cœur se pose et devient tranquille — comme ton ballon qui redescend. C'est écrit dans le verset 13:28. Tu peux le lire avec papa-maman plus tard, une seule petite ligne suffit. »<br><br>Reliez au geste : « Alors quand tu mets ta main sur ton cœur et que tu dis “mon cœur se pose”, tu penses à Dieu qui est tout proche de toi, et ton cœur apprend à se calmer. » Laissez l'enfant reformuler avec ses mots — acceptez toutes les formulations sincères, corrigez seulement avec douceur si besoin.<br><br>Rejouez le geste complet une fois : ballon, deux souffles, main sur le cœur, phrase, pensée pour Dieu. Ne forcez jamais la récitation : l'essentiel aujourd'hui est le sens, pas le texte.",
      },
      {
        nom: "Fermeture — le super-pouvoir dans la poche",
        duree: "4 min",
        corps:
          "Terminez par un dessin rapide : demandez à l'enfant de dessiner son cœur posé (une forme qu'il choisit : oiseau, ballon, soleil), en 2 minutes max, sans exigence de résultat. Rangez le dessin où il veut le voir : près du lit, dans le cartable.<br><br>Prescription douce : « Ce geste, tu peux le faire au coucher, ou à l'école quand tu as un nœud dans le ventre. Trois souffles, main sur le cœur, “mon cœur se pose”. » Fixez ensemble UN moment de rappel par jour pour la semaine — le coucher est le plus facile à tenir.<br><br>Dites à l'enfant que ce protocole a un cousin : « Un autre jour, on jouera au ballon qui se gonfle et se dégonfle » (EN4). Clôturez par un geste affectueux choisi par lui : câlin, main posée, hi-cinq. Aucune question du type « ça t'a calmé ? » : on ne demande pas de preuve à un enfant.",
      },
    ],
  },
  {
    id: "EN2",
    nom: "Enfant — Le Volcan de la Colère",
    famille: "clinique",
    verset: "3:134",
    duree: "15-20 min",
    consigne:
      "Dessiner son volcan, repérer la lave (les signaux du corps), poser un geste de pause avec une petite du'a dans ses mots, puis afficher un plan de secours dessiné.",
    objectif:
      "Aider l'enfant à connaître les signaux de sa colère (la « lave ») et à installer une pause concrète : geste de pause, petite du'a formulée dans ses mots, plan de secours dessiné et affiché.",
    materiel:
      "2-3 grandes feuilles blanches · crayons de couleur · feutres rouge/orange pour la lave · place au mur ou au frigo pour afficher le plan · ruban adhésif ou aimant",
    securite:
      "L'enfant reste accompagné pendant toute la séance ; le parent est co-animateur, jamais thérapeute, et ne pose aucun diagnostic. Ne jamais minimiser ni rire d'une détresse persistante : si les colères explosent partout et tout le temps (maison, école, sommeil, alimentation), ou si l'agressivité blesse l'entourage, consultez le médecin ou un pédopsychologue — ce protocole accompagne, il ne remplace jamais un suivi professionnel. Si l'enfant refuse la séance ou un exercice, on ne force jamais : on propose, on reprendra un autre jour. Les yeux ne sont jamais forcés fermés.",
    publicCible: "enfants",
    trancheAge: "6-11 ans (accompagné d'un parent)",
    paire: "EN5",
    deroule: [
      {
        nom: "Accueil — l'histoire du volcan",
        duree: "3 min",
        corps:
          "Installez-vous à table ou au sol, feuilles et crayons déjà en place (l'enfant n'attend jamais bien). Ouvrez par une image : « Tu sais quoi ? La colère, tout le monde l'a — les enfants, les parents, même les profs. C'est un petit volcan qui vit en nous. Le problème, ce n'est pas le volcan : c'est quand la lave brûle tout autour sans qu'on s'arrête. Aujourd'hui, on apprend à connaître TA lave et à faire une pause avant l'éruption. »<br><br>Donnez la règle d'or : « Ici, on ne se fait pas gronder pour ce qu'on dit ou dessine. Tes yeux peuvent rester ouverts, et si tu ne veux pas répondre, tu as le droit. » Rappel bref et naturel : ce jeu aide pour les colères du quotidien ; si elles débordent tout le temps, partout, vous en parlerez ensemble au médecin. Ajoutez le sens du verset 3:134 en une phrase : « Le Coran dit que Dieu aime ceux qui savent retenir leur colère et pardonner — c'est exactement l'entraînement d'aujourd'hui. »",
      },
      {
        nom: "Dessiner son volcan et repérer la lave",
        duree: "5 min",
        corps:
          "Donnez une grande feuille et demandez : « Dessine ton volcan comme tu le sens : petit, énorme, avec des flammes, comme tu veux. » Ne corrigez rien, ne jugez pas le dessin.<br><br>Quand il a fini, explorez la lave = les signaux du corps. Questions une par une, en pointant le dessin : « Quand ta colère monte, qu'est-ce qui se passe dans tes mains ? Dans ton ventre ? Ta voix, elle devient comment ? Tes yeux ? » Notez SES réponses en mots simples sur le dessin : « poings serrés », « ventre chaud », « voix qui crie ». Ce vocabulaire corporel À LUI est le cœur de la séance : c'est son détecteur de lave.<br><br>Si l'enfant ne sait pas, proposez de rejouer une mini-scène fictive (le jouet cassé imaginaire) et observez ensemble. Jamais de « tu vois bien que tu serres les poings » sur une vraie colère passée : on reste dans le jeu du volcan.",
      },
      {
        nom: "Le geste de pause + la petite du'a",
        duree: "4 min",
        corps:
          "Installez le geste de pause en trois temps, répétés avec lui : 1) paumes serrées très fort 3 secondes puis ouvertes — « la lave sort par les mains et tombe en poussière » ; 2) trois grandes expirations par la bouche, comme le ballon de EN1 ; 3) main sur le cœur.<br><br>Puis la du'a, dans SES mots. Expliquez : « Tu peux demander de l'aide à Dieu avec tes mots à toi, comme tu parles à un ami qui t'aime toujours. » Proposez un modèle simple : « Aide-moi à me calmer » — puis demandez-lui de faire la SIENNE : « Comment toi, tu voudrais la dire ? » Acceptez tout : « Allah, aide-moi », « Aide-moi à pas frapper ». Faites répéter le geste de pause + sa du'a deux fois, à vide.<br><br>Ne corrigez jamais la forme de la du'a : la sincérité d'un enfant vaut mieux qu'une formulation parfaite. Et ne la transformez jamais en punition ni en leçon.",
      },
      {
        nom: "Le plan de secours dessiné",
        duree: "4 min",
        corps:
          "Sur une nouvelle feuille, dessinez ensemble SON plan de secours en 3 cases, comme une BD dont il est le héros : case 1 — je repère ma lave (redessiner un des signaux notés plus tôt) ; case 2 — je fais mon geste de pause et je dis ma du'a ; case 3 — je vais vers papa, maman ou l'adulte de confiance et je dis « j'ai besoin d'aide ».<br><br>Laissez l'enfant dessiner et dicter les mots ; vous écrivez ses mots exacts sous chaque case. Faites-lui relire son plan à voix haute une fois, dans son langage.<br><br>Affichez le plan avec lui dans sa chambre ou sur le frigo — l'emplacement doit être CHOISI par lui : c'est son plan, pas votre affiche éducative. Précisez la règle de sécurité en une phrase : « Si ta lave monte trop haut et que tu ne réussis pas ta pause, venir vers un adulte, ce n'est pas tricher : c'est même le plus fort des super-pouvoirs. »",
      },
      {
        nom: "Clôture — répéter et emporter",
        duree: "3 min",
        corps:
          "Rejouez le plan complet une fois, à vide et en jeu : « Montre-moi : ta lave monte… qu'est-ce que tu fais ? » L'enfant enchaîne les 3 cases en gestes. Félicitez la précision du geste, pas la sagesse : « Tu connais ton volcan mieux que personne. »<br><br>Prescription de la semaine : le plan reste affiché ; chaque fois qu'une vraie colère arrive, UN seul objectif — repérer UN signal de lave et faire le geste de pause, même raté après. Dites-le aussi à l'enfant : « Même les grands ratent leur pause. L'important, c'est de recommencer. »<br><br>Annoncez le cousin du protocole : « Un autre jour, on dessinera le thermomètre de la colère » (EN5). Terminez par le rituel de fin choisi par l'enfant : hi-cinq, câlin, ou une petite du'a dite ensemble, chacun avec ses mots.",
      },
    ],
  },
  {
    id: "EN3",
    nom: "Enfant — Trois Graines de Gratitude",
    famille: "pratique",
    verset: "14:7",
    duree: "10 min",
    consigne:
      "Chaque soir, trois graines dessinées dans le carnet, un merci à Dieu pour chacune dans les mots de l'enfant, et le pot qui se remplit.",
    objectif:
      "Installer un rituel quotidien de gratitude à hauteur d'enfant : trois graines par soir, un merci à Dieu dans ses mots pour chacune, matérialisé par le pot qui se remplit.",
    materiel:
      "Cahier dédié « carnet des graines » · crayons de couleur et gommettes (ou petites graines séchées à coller) · pot en verre décoré par l'enfant · billes ou graines de maïs · table de chevet près du lit",
    securite:
      "L'enfant reste accompagné pendant toute la séance ; le parent est co-animateur, jamais thérapeute, et ne pose aucun diagnostic. Ne jamais minimiser ni rire d'une détresse persistante : si l'enfant ne trouve « rien à remercier » plusieurs soirs de suite, si une tristesse ou un repli s'installent (sommeil, école, alimentation, jeux), consultez le médecin ou un pédopsychologue — ce rituel accompagne, il ne remplace jamais un suivi professionnel. Si l'enfant refuse la séance ou un exercice, on ne force jamais : la gratitude forcée n'apprend rien. Les yeux ne sont jamais forcés fermés.",
    publicCible: "enfants",
    trancheAge: "6-11 ans (accompagné d'un parent)",
    paire: "EN6",
    deroule: [
      {
        nom: "Le rituel du soir s'installe",
        duree: "2 min",
        corps:
          "Choisissez un moment fixe : au coucher, juste avant l'histoire du soir, chaque soir — la régularité fait tout le travail. Installez le carnet des graines et le pot décoré par l'enfant sur son chevet ou une petite table près du lit.<br><br>Présentez le jeu en une phrase : « Chaque soir, on va planter trois graines : trois petites choses de ta journée pour lesquelles tu veux dire merci à Dieu. » Donnez la règle d'or : les yeux peuvent rester ouverts, l'enfant choisit librement ses graines, et il a le droit d'en sauter une soir sur deux sans reproche — le rituel ne devient jamais une corvée de plus.<br><br>Précisez votre place pour vous-même : vous êtes le secrétaire du rituel (vous écrivez ses mots), pas l'examinateur de sa gratitude.",
      },
      {
        nom: "Les trois graines du jour",
        duree: "4 min",
        corps:
          "Demandez : « C'est quoi tes trois graines aujourd'hui ? » Aidez avec des exemples concrets s'il cherche : un moment (le jeu avec son copain), une personne (papa qui a fait une blague), une chose (la bonne soupe, le dessin réussi). L'enfant dessine ou colle une gommette par graine dans le carnet ; vous écrivez ses mots en dessous, exactement comme il les dit.<br><br>Pour chaque graine, invitez-le à dire merci à Dieu dans ses mots : « Merci Allah pour… » ou simplement « Merci pour… » — acceptez toutes les formulations, la sienne est la bonne. Expliquez le verset 14:7 en une phrase : « Dieu a promis : à ceux qui disent merci, Il donne encore plus de choses à aimer. »<br><br>Ne corrigez jamais un choix de graine (« plutôt remercie pour l'école ») : ce soir, c'est SON carnet.",
      },
      {
        nom: "Le pot qui se remplit",
        duree: "2 min",
        corps:
          "Après les trois graines du carnet, l'enfant dépose une vraie graine ou une bille dans le pot : une par merci. Laissez-le choisir son geste — jeter doucement, rouler la bille, compter le niveau : ce geste physique ancre mieux que n'importe quel discours.<br><br>Regardez ensemble le pot : « Tu vois, la semaine dernière il était là, ce soir il est plus haut. Ton pot de mercis grandit comme toi. » C'est tout : deux minutes, le même geste chaque soir, aucun commentaire moral supplémentaire.<br><br>Si l'enfant est très fatigué, version minimale autorisée : une seule graine dite à voix haute, une seule bille dans le pot — le rituel vaut mieux tenu petit que rompu.",
      },
      {
        nom: "Clôture douce et rendez-vous du vendredi",
        duree: "2 min",
        corps:
          "Terminez toujours par la même mini-phrase de fermeture, choisie une fois avec l'enfant : « Mes graines sont plantées, bonne nuit à mon cœur. » Ou celle qu'il inventera — l'important est la répétition, pas la formule. Rangez le carnet et le pot avec lui : le rituel se ferme comme il s'ouvre, en gestes.<br><br>Annoncez la relecture du vendredi : chaque vendredi, on relit ensemble quelques pages du carnet avant de planter les graines du soir — « On va revoir toutes tes graines de la semaine. » La nuit peut tomber : l'enfant garde ses yeux d'aujourd'hui ouverts sur son pot qui grandit.<br><br>Un dernier garde-fou pour vous : si l'enfant dit « je ne sais pas, je n'ai rien eu de bien aujourd'hui » plusieurs soirs de suite, ne forcez pas les graines — écoutez ce que cette phrase raconte, et parlez-en à un professionnel si cette tristesse s'installe.",
      },
    ],
  },
  {
    id: "EN4",
    nom: "Enfant — Le Ballon Qui Se Gonfle et Se Dégonfle",
    famille: "clinique",
    verset: "",
    duree: "15-20 min",
    consigne:
      "Respiration du ballon 4-4 avec peluche ou main sur le ventre, lieu sûr imagé (cabane ou nid), et une clé de poche pour le coucher et l'école.",
    objectif:
      "Apprendre à l'enfant la respiration du ballon 4-4 et un lieu sûr imagé, transformés en « clé de poche » utilisable au coucher comme à l'école.",
    materiel:
      "Petit ballon souple ou peluche léger · tapis ou coussin au sol · feuille + crayons pour le dessin du refuge · boîte à trésors facultative · oreiller pour le coucher",
    securite:
      "L'enfant reste accompagné pendant toute la séance ; le parent est co-animateur, jamais thérapeute, et ne pose aucun diagnostic. Ne jamais minimiser ni rire d'une détresse persistante : si des peurs envahissent le quotidien (sommeil très perturbé, refus d'école, maux de ventre répétés, alimentation), consultez le médecin ou un pédopsychologue — ce protocole accompagne, il ne remplace jamais un suivi professionnel. Si l'enfant refuse la séance ou un exercice, on ne force jamais : on propose, on reprendra un autre jour. Les yeux ne sont jamais forcés fermés.",
    publicCible: "enfants",
    trancheAge: "6-11 ans (accompagné d'un parent)",
    paire: "EN1",
    deroule: [
      {
        nom: "Accueil — on joue au ballon",
        duree: "3 min",
        corps:
          "Installez-vous au sol sur un tapis ou un coussin, l'enfant en face de vous ou adossé à vous. Posez au centre un petit ballon souple et une peluche légère : « Aujourd'hui, on apprend le secret du ballon : il sait se gonfler ET se dégonfler, et c'est comme ça qu'il reste souple. » Laissez l'enfant choisir son support : ballon sur le ventre, peluche sur le ventre, ou simplement sa main — les trois marchent, le sien est le bon.<br><br>Donnez la règle d'or : « On ne ferme jamais les yeux si tu ne veux pas. Tu peux regarder le plafond, la fenêtre, ou ta peluche. Et si un jeu te fatigue, on s'arrête, aucun souci. » Ajoutez en une phrase, naturellement : ce jeu aide pour les gros nœuds du ventre du quotidien ; si une inquiétude reste énorme et tous les jours, vous en parlerez ensemble à un médecin.",
      },
      {
        nom: "Gonfler et dégonfler — le souffle 4-4",
        duree: "5 min",
        corps:
          "Demandez à l'enfant de s'allonger et de poser son choix (ballon, peluche ou main) sur le ventre. Montrez l'exemple avec votre propre main : « Regarde mon ballon : j'inspire par le nez, il gonfle… 1, 2, 3, 4. J'expire par la bouche, il dégonfle… 1, 2, 3, 4. » Faites 6 cycles ensemble, comptés à voix haute par l'enfant ou à tour de rôle.<br><br>Jouez ensuite des variations d'air, c'est là que les enfants adhèrent : « Souffle comme la petite bise qui pousse une feuille » (expiration longue et légère), « comme le gros vent d'hiver » (expiration plus forte), « comme tu souffles sur une soupe chaude ». Retour ensuite au 4-4 de base, le rythme-maison.<br><br>Observez sans commenter la performance : ballon qui monte = souffle bien descendu. Si l'enfant force, ramenez au jeu : « Un ballon, ça gonfle doucement, jamais en éclatant. »",
      },
      {
        nom: "La cabane ou le nid — le lieu sûr",
        duree: "4 min",
        corps:
          "Demandez à l'enfant de choisir son refuge imaginaire : « Une cabane dans les arbres ? Un nid tout doux ? Un vaisseau ? C'est toi le chef. » Les yeux restent ouverts ou mi-clos, comme il veut.<br><br>Guidez très simplement, trois détails suffisent : « Comment est la lumière dans ta cabane ? Qu'est-ce qu'on entend dehors, très loin ? Qu'est-ce qui est tout doux à l'intérieur ? » Laissez des silences : il construit. Puis ancrez : « Ton lieu sûr est toujours là, dans ta tête. Il ne se casse pas, il attend que tu rentres. »<br><br>Reliez au souffle : « Chaque fois que tu gonfles-dégonfles ton ballon 4-4, tu rentres un petit pas dans ta cabane. » Faites tester une fois : 3 respirations + un détail du refuge nommé à voix haute. Si l'enfant refuse l'imagerie, passez directement à la clé de poche : rien n'est obligatoire.",
      },
      {
        nom: "La clé de poche — au coucher et à l'école",
        duree: "4 min",
        corps:
          "Installez la version de poche du protocole, celle qui voyage : main sur le ventre, 3 gonflés-dégonflés à 4, et un mot-du-refuge choisi par l'enfant (« cabane », « nid », ou le sien). Répétez-le 2 fois à vide, debout, comme on répète un geste de sport.<br><br>Ancrez les deux usages principaux. Au coucher : « Allongé dans ton lit, peluche sur le ventre, 4-4, puis ta cabane. » À l'école : « Avant un contrôle ou quand le ventre fait un nœud dans la cour : main sur le ventre, 3 fois 4-4, personne ne voit rien — c'est une clé invisible. » Demandez à l'enfant de vous montrer chaque version, en acteur sérieux.<br><br>Prévenez le piège : « La clé ne marche pas toujours du premier coup, comme tout pouvoir : plus on l'entraîne, plus elle devient forte. »",
      },
      {
        nom: "Fermeture — carnet et pont",
        duree: "3 min",
        corps:
          "Demandez à l'enfant de dessiner en 2 minutes son ballon et son refuge (une seule feuille, aucun critère de beauté). Rangez le dessin où IL choisit : sous l'oreiller, dans le cartable, sur la porte.<br><br>Prescription de la semaine, en une phrase simple : « Chaque soir au coucher, 2 minutes de ballon 4-4, et ta clé de poche à l'école quand tu en as besoin. » Fixez UN rappel concret : la peluche posée sur l'oreiller fait penser au jeu.<br><br>Pour vous, parent : si votre enfant vit des peurs qui envahissent son quotidien — sommeil très perturbé, refus d'école, maux de ventre répétés — ce protocole reste un aide-copain, mais parlez-en à votre médecin ou à un pédopsychologue ; il n'y a aucune honte à être aidé. Annoncez enfin la suite possible : « Un jour, on apprendra le secret du petit cœur qui se pose » (EN1). Clôturez par le geste affectueux choisi par l'enfant.",
      },
    ],
  },
  {
    id: "EN5",
    nom: "Enfant — Le Volcan et le Magma Calme",
    famille: "clinique",
    verset: "",
    duree: "15-20 min",
    consigne:
      "Dessiner le volcan et le thermomètre de la colère de 0 à 10, tester des techniques de refroidissement, puis construire un plan de secours dessiné.",
    objectif:
      "Apprendre à l'enfant à graduer sa colère (thermomètre 0-10), repérer ses signaux et refroidir la lave avec des techniques testées en séance, puis afficher un plan de secours.",
    materiel:
      "3 grandes feuilles blanches · crayons de couleur + feutres rouge/orange · un bol d'eau fraîche (pour tester les mains) · ruban adhésif ou aimant pour afficher le plan",
    securite:
      "L'enfant reste accompagné pendant toute la séance ; le parent est co-animateur, jamais thérapeute, et ne pose aucun diagnostic. Ne jamais minimiser ni rire d'une détresse persistante : si les colères explosent partout et tout le temps (maison, école, sommeil, alimentation), ou si l'agressivité blesse l'entourage, consultez le médecin ou un pédopsychologue — ce protocole accompagne, il ne remplace jamais un suivi professionnel. Si l'enfant refuse la séance ou un exercice, on ne force jamais : on propose, on reprendra un autre jour. Les yeux ne sont jamais forcés fermés.",
    publicCible: "enfants",
    trancheAge: "6-11 ans (accompagné d'un parent)",
    paire: "EN2",
    deroule: [
      {
        nom: "Accueil — mon volcan à moi",
        duree: "3 min",
        corps:
          "Installez-vous à table, feuilles, crayons et feutres rouge/orange déjà en place. Ouvrez par l'image directe : « La colère, c'est un volcan : normal, utile, il est là pour dire que quelque chose ne va pas. Aujourd'hui on ne va pas l'effacer — on va apprendre à refroidir sa lave avant qu'elle déborde. »<br><br>Donnez la règle d'or : « Ici, aucune parole de colère est interdite : on peut tout dire, tout dessiner, personne n'est grondé pour ce qui sort. Tes yeux restent ouverts si tu veux, et si un jeu t'ennuie, on passe. » Rappel bref et naturel : ce jeu aide pour les colères du quotidien ; si elles explosent partout, tout le temps, vous en parlerez ensemble au médecin — sans honte, comme pour un rhume qui dure. Annoncez le programme : « On va dessiner ton volcan, un thermomètre de colère, et fabriquer des techniques de refroidissement. »",
      },
      {
        nom: "Dessiner le volcan et les signaux",
        duree: "4 min",
        corps:
          "Demandez : « Dessine ton volcan comme tu le sens aujourd'hui. » Sans juger le résultat, explorez ensuite ce qui monte AVANT l'éruption, en questions une par une : « Dans tes mains, ça fait quoi ? Ton cœur, il tape comment ? Ton ventre, ta nuque, ta voix ? » Notez SES mots sur le dessin : « mains qui serrent », « tête chaude », « je crie ». Ce lexique corporel à lui est le vrai gain de la séance : les signaux arrivent toujours avant la rage, donc ils permettent la pause.<br><br>Si l'enfant ne sait pas répondre, rejouez une mini-scène fictive et rigolote (quelqu'un casse sa tour de cubes en douce) : observez ensemble son corps de comédien. Ne fouillez jamais une vraie colère récente : on reste dans le dessin et le jeu.",
      },
      {
        nom: "Le thermomètre de la colère, de 0 à 10",
        duree: "4 min",
        corps:
          "Dessinez ensemble un grand thermomètre gradué de 0 à 10 : 0 = tout calme, 10 = éruption totale, lave partout. Faites situer des situations concrètes de SA vie, en jeu : « Ton frère prend ton stylo : quel chiffre ? Tu perds un match : quel chiffre ? On te traite de tricheur : quel chiffre ? » Écrivez ses réponses près des graduations.<br><br>Marquez avec lui DEUX repères précieux : son seuil « je peux encore choisir » (souvent entre 3 et 5) et le seuil « j'appelle un adulte » (souvent à 7-8) : « Au-dessus de ce trait, demander de l'aide n'est pas tricher : c'est le réflexe des champions. »<br><br>Rejouez une fois : « Montre-moi sur le thermomètre comment tu es maintenant. » Notez le chiffre, sans commentaire moral — c'est un repère de fin de séance, pas une note.",
      },
      {
        nom: "Techniques de refroidissement",
        duree: "5 min",
        corps:
          "Faites tester, en vrai, deux ou trois techniques : l'eau froide des mains (bol d'eau fraîche prévu : y plonger les poignets 10 secondes, constater la sensation), la bougie imaginaire (inspirer par le nez, souffler très longuement pour « faire trembler la flamme sans l'éteindre », 4 fois), et le scan des couleurs (nommer 5 couleurs visibles autour de soi, le plus vite possible).<br><br>Après chaque test, demandez : « Sur ton thermomètre, combien ça t'a fait descendre ? » L'enfant choisit SA technique préférée — ou en invente une autre (grognement en douceur, écraser une pâte à modeler) : la sienne sera la meilleure.<br><br>Installez la version de poche : main sur le ventre + 3 souffles de bougie imaginaire. Répétez-la deux fois, debout, comme un geste de sport. Ne promettez jamais « ça t'arrêtera à chaque fois » : dites « c'est ton parachute, on l'entraîne ».",
      },
      {
        nom: "Plan de secours et clôture",
        duree: "3 min",
        corps:
          "Sur une dernière feuille, dessinez SON plan en 3 cases façon BD : 1 — je vois mon thermomètre monter (redessiner un signal à lui) ; 2 — je sors ma technique de refroidissement ; 3 — si ça reste au-dessus de mon trait d'aide, je vais vers un adulte et je dis « j'ai besoin d'aide ». Écrivez ses mots exacts sous chaque case, affichez le plan où IL choisit : chambre, frigo, cartable.<br><br>Rejouez le plan complet une fois, à vide et en jeu. Prescription de la semaine : UN seul objectif — repérer UN signal et tester SA technique, même ratée après : « Les pompiers s'entraînent tous les jours, et ils éteignent quand même des feux. »<br><br>Annoncez le cousin du protocole (EN2) : « Un autre jour, on donnera un nom à ta pause avec ta petite prière. » Terminez par le rituel de fin choisi par l'enfant : hi-cinq, câlin, ou geste inventé.",
      },
    ],
  },
  {
    id: "EN6",
    nom: "Enfant — Le Pot de Graines",
    famille: "pratique",
    verset: "",
    duree: "10 min",
    consigne:
      "Chaque soir, trois graines déposées dans le pot avec un « parce que » dit en une phrase enfant, et une relecture ensemble chaque semaine.",
    objectif:
      "Installer un rituel quotidien de reconnaissance : trois graines déposées dans le pot, chacune justifiée en une phrase enfant, relue ensemble une fois par semaine.",
    materiel:
      "Pot en verre ou bocal décoré par l'enfant · petits papiers colorés découpés en forme de graines · billes de verre (alternative au papier) · feutres · carnet ou boîte d'archive de la semaine",
    securite:
      "L'enfant reste accompagné pendant toute la séance ; le parent est co-animateur, jamais thérapeute, et ne pose aucun diagnostic. Ne jamais minimiser ni rire d'une détresse persistante : si le pot reste vide plusieurs semaines, si le « rien ne compte » s'installe partout (école, jeux, amis) avec sommeil ou alimentation perturbés, ne forcez pas le rituel et consultez le médecin ou un pédopsychologue — c'est un signal à écouter, pas un échec du jeu ; ce rituel accompagne, il ne remplace jamais un suivi professionnel. Si l'enfant refuse la séance ou un exercice, on ne force jamais. Les yeux ne sont jamais forcés fermés.",
    publicCible: "enfants",
    trancheAge: "6-11 ans (accompagné d'un parent)",
    paire: "EN3",
    deroule: [
      {
        nom: "Le pot et son rituel",
        duree: "2 min",
        corps:
          "Choisissez un moment fixe du soir — juste avant l'histoire du soir est idéal — et installez le pot décoré par l'enfant avec les petits papiers-graines ou les billes à côté.<br><br>Présentez le jeu : « Chaque soir, tu mets trois graines dans ton pot : trois petites choses de ta journée qui comptent pour toi. » Donnez les règles en une phrase : les yeux peuvent rester ouverts, tout choix est bon, et un soir sur deux il peut n'en déposer qu'une — le rituel ne devient jamais une obligation de plus.<br><br>Précisez le cadre pour vous : aucune correction de choix, aucune leçon de gratitude, vous êtes le gardien du pot, pas l'examinateur.",
      },
      {
        nom: "Les trois graines du jour",
        duree: "4 min",
        corps:
          "Demandez : « Quelles sont tes trois graines aujourd'hui ? » S'il cherche, proposez des pistes concrètes : un moment (la récré), une personne (mamie au téléphone), une chose (le chocolat du goûter). L'enfant écrit ou dessine chaque graine sur un petit papier — ou dépose une bille par graine s'il préfère le geste au mot.<br><br>Le cœur du jeu : pour CHAQUE graine, il dit pourquoi elle compte, en une phrase enfant, la sienne : « Le chocolat, parce que ça me fait une fête dans la bouche. » « Mamie, parce que sa voix me fait chaud au cœur. » Vous notez ses phrases exactes au dos des papiers ou dans le carnet d'archive.<br><br>Ce « parce que » est le vrai muscle de l'exercice : il transforme une liste en expérience vécue. N'imposez jamais le niveau du « parce que » : une phrase courte d'enfant fatigué vaut une dissertation.",
      },
      {
        nom: "Dans le pot",
        duree: "2 min",
        corps:
          "L'enfant dépose ses trois graines une par une dans le pot — papier plié ou billes — avec le petit geste qu'il choisit : les faire rouler, les compter, les jeter doucement « comme dans une fontaine ». Ce geste physique, répété chaque soir, ancre le rituel mieux que tout discours.<br><br>Regardez ensemble le niveau du pot : « La semaine passée, il était ici. Ce soir, il monte. Ton pot de choses qui comptent grandit. » Un commentaire suffit, puis on ferme.<br><br>Version minimale les soirs difficiles : une seule graine, une seule phrase, une seule bille — le rituel tenu court vaut mieux que le rituel rompu. Si l'enfant déclare « aujourd'hui il n'y a rien », ne contrez pas : proposez « une graine difficile quand même ? », et acceptez le silence.",
      },
      {
        nom: "La relecture du dimanche",
        duree: "2 min",
        corps:
          "Fixez le rendez-vous hebdomadaire, le même jour chaque semaine (le dimanche soir fonctionne bien) : on vide le pot ensemble et on relit les graines de la semaine. Laissez l'enfant piocher, lire ou faire lire, redire pourquoi il avait choisi tel papier.<br><br>Ajoutez un seul geste : garder les TROIS graines préférées de la semaine — l'enfant les choisit librement — dans le carnet d'archive ou une boîte à trésors ; les autres retournent dans la réserve de papiers pour resservir.<br><br>Pour vous, parent : si les graines restent vides plusieurs semaines, si le « rien ne compte » s'installe partout, ne forcez pas le rituel et parlez-en à votre médecin ou à un pédopsychologue — c'est un signal à écouter, pas un échec du jeu. Clôturez chaque relecture par la phrase de fin choisie par l'enfant : « Pot plein, bonne nuit. »",
      },
    ],
  },
];
