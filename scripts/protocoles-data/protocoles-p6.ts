/**
 * PROTOCOLES P6 — les trois jumeaux universels des protocoles R, S, U.
 * AL ↔ R (Tawba en trois actes) · AM ↔ S (Istighfār matin/soir) · AN ↔ U (Tawakkul — recentralisation)
 * Même mécanique technique que les jumeaux musulmans, canal laïque : self-forgiveness,
 * self-compassion (mindfulness / humanité commune / bienveillance envers soi), défusion (ACT).
 * Zéro vocabulaire religieux — le pont vers la voie musulmane est posé une fois par protocole.
 */
import { ProtocoleDef } from "./types";

export const PROTOCOLE_AL: ProtocoleDef = {
  id: "AL",
  nom: "Pardon de soi — Les Trois Actes",
  famille: "spirituel",
  verset: "",
  duree: "20'",
  consigne:
    "La faute exacte, la coupure réelle, la réparation concrète — au plus une faute.",
  objectif:
    "Accomplir un pardon de soi en trois actes sur UNE faute précise : la reconnaître exactement une fois, poser un plan de coupure daté, réparer envers la bonne personne — puis refermer, sans rouvrir.",
  materiel:
    "Feuilles brouillon · stylo · lieu privé · montre ou minuterie · carnet pour garder le plan et la réparation · récipient non inflammable si brûlage",
  securite:
    "UNE faute par séance, la plus ordinaire d'abord — jamais l'inventaire général de sa vie, qui bascule en rumination. Si la faute a blessé un tiers : la réparation ne doit pas l'exposer — pas d'aveu qui nuit à la personne blessée ; on répare le préjudice, on ne décharge pas sa conscience sur elle. Rumination qui dépasse la séance, honte écrasante ou idées noires = stop et orientation clinique (renvoi au protocole AG) : le pardon de soi n'est pas un traitement d'une dépression de la culpabilité. Ne remplace ni une obligation légale ni une réparation exigée par un tiers ou un tribunal.",
  publicCible: "universel",
  trancheAge: "Adultes",
  paire: "R",
  deroule: [
    {
      nom: "Cadre et choix de LA faute",
      duree: "3 min",
      corps:
        "On cadre d'abord ce qui NE se fera pas : pas d'inventaire, pas de plongée dans le passé, pas de généralités — « je suis une mauvaise personne » n'est pas une faute, c'est une condamnation ; elle ne s'écrit pas ici.<br><br>Script : « Aujourd'hui, une seule faute. La plus proche, la plus ordinaire, pas la plus spectaculaire. Le pardon de soi se fait sur du concret, pas sur ton opinion sur toi-même. »<br><br>Le participant nomme la faute en une phrase intérieure, sans la raconter à voix haute à l'animateur. Si plusieurs se bousculent, on prend celle qui revient depuis quelques jours — pas celle qui fait le plus peur. Les autres attendront d'autres séances : elles ne s'envolent pas.<br><br>On fixe aussi le cadre de fin dès maintenant : à la clôture, la feuille du regret ne sera pas conservée ni affichée — pliée ou détruite. Le dire maintenant évite la tentation de relire. Et l'animateur rappelle la limite de la séance : trois minutes de cadre, pas plus — ce cadre est déjà la première moitié de la coupure réelle. Pont, dit une seule fois : « Si une porte spirituelle vous parle, l'écosystème propose la même séance en version musulmane — le geste, lui, reste le même. »",
    },
    {
      nom: "Acte 1 — le regret exact",
      duree: "5 min",
      corps:
        "Le regret s'écrit UNE fois, en une phrase exacte — puis on s'arrête.<br><br>La phrase répond à quatre questions, pas plus : quoi exactement, quand, envers qui, au prix de quoi. Format attendu : « Le mardi, j'ai [fait ou dit], à [qui], et cela lui a coûté [quoi]. » Ce format force la précision et prive la rumination de son carburant : la rumination est vague par nature, l'exactitude la ferme.<br><br>Écriture : 2 minutes. Puis le participant relit sa phrase UNE fois, à voix basse, pour lui-même — et ne la relit plus jamais.<br><br>Script de coupe : « Le regret est dit. Il est exact, il est entier, il est écrit une fois. Note ce que c'est : un acte, pas une identité. Le reste de la rumination ne t'appartient plus — tu passes à l'acte 2. »<br><br>Si les larmes viennent, elles ont leur place — on ne les coupe pas. Mais on ne relance pas l'écriture : les larmes qui relancent la relecture sont la rumination qui reprend du service. En marge du carnet (pas de la feuille), on peut noter : « regret dit le [date] » — la trace reste au carnet ; la feuille, elle, disparaîtra.",
    },
    {
      nom: "Acte 2 — la coupure réelle",
      duree: "6 min",
      corps:
        "La coupure est un plan, pas une résolution.<br><br>Écrire en trois composantes, sur une nouvelle feuille : la porte (où, quand, par quoi la faute entre — l'heure, le lieu, l'émotion déclencheuse), la coupure (ce qui change concrètement : le téléphone dans une autre pièce à telle heure, le trajet modifié, la conversation refusée), et le remplacement (ce qui occupe la place : la marche, l'appel à tel ami, dix minutes de respiration au créneau).<br><br>Format exigé : UNE phrase par composante, datée. « À partir de ce soir, à 22 h, le téléphone dort dans la cuisine ; à sa place, je lis deux pages. »<br><br>Script : « Une résolution dit : je ne ferai plus. Un plan de coupure dit : quoi, où, quand, et par quoi remplacer. Écris le plan, pas la promesse. »<br><br>L'animateur teste le plan en une question : « Quelle sera la première semaine la plus difficile, et qu'est-ce qui est prévu pour elle ? » Si la réponse n'existe pas, le plan n'est pas complet — on l'ajoute avant l'acte 3. Le plan se garde dans le carnet : lui, on le relit ; c'est le seul papier de la séance qui survit.",
    },
    {
      nom: "Acte 3 — la réparation, puis la clôture",
      duree: "6 min",
      corps:
        "La réparation répond à trois questions écrites : envers qui, quoi, quand.<br><br>Si la faute a touché une personne : la réparation va d'abord à elle — le préjudice rendu ou son équivalent, l'excuse demandée si cela ne la blesse pas davantage (on répare le préjudice, on ne décharge pas sa conscience sur la personne). Si la faute n'a pas de victime identifiable : la réparation prend une forme posée — un service rendu lié au préjudice, un engagement daté envers soi ou envers quelqu'un de proche. Dans les deux cas : quoi, envers qui, quand — une date, jamais « bientôt ».<br><br>Écriture : 2 minutes. Puis la clôture verrouille tout : la feuille du regret est pliée sans relecture, ou détruite au-dessus d'un récipient, sans être retournée pour relire.<br><br>Script final : « Tu viens de faire ce que très peu de gens font : nommer exactement, couper réellement, réparer concrètement. Le pardon de soi n'est pas un sentiment qui descend — c'est une preuve que tu viens d'écrire. Le poids se pose là ; tu ne le reprends pas pour le réécrire. La prochaine séance prendra la faute suivante — ou aucune. »",
    },
  ],
};

export const PROTOCOLE_AM: ProtocoleDef = {
  id: "AM",
  nom: "Le Relevé — rituel matin/soir",
  famille: "spirituel",
  verset: "",
  duree: "7' ×2",
  consigne:
    "La carte précise du poids, l'auto-compassion des portes.",
  objectif:
    "Cartographier les portes précises par lesquelles le poids entre, tenir un relevé d'auto-compassion du matin et du soir au compte fixe, et mesurer à 40 jours ce que la carte a changé.",
  materiel:
    "Carnet dédié (carte d'un côté, lignes quotidiennes de l'autre) · stylo · compte fixe par phalanges ou perles de comptage · deux créneaux protégés (matin et soir)",
  securite:
    "Le relevé n'est pas une comptabilité de la faute : si la ligne du soir devient une chasse aux échecs qui nourrit l'obsession, réduire à une seule porte et une seule ligne. Aucune promesse d'effets : ce qui ne vient pas à J+40 ne se force pas. Dépression, honte écrasante, répétition obsessive installée : accompagnement clinique d'abord ; l'auto-compassion menée en comptable angoissé peut entretenir le scrupule au lieu de le dissoudre.",
  publicCible: "universel",
  trancheAge: "Adultes",
  paire: "S",
  deroule: [
    {
      nom: "Préparation commune — la carte du poids",
      duree: "3 min (la première fois, puis révision hebdomadaire)",
      corps:
        "Avant de compter quoi que ce soit, on dresse la carte : le relevé sans carte travaille à l'aveugle.<br><br>Une question, écrite en tête du carnet : « Où est-ce que je me défais ? » — pas « qu'est-ce que je fais mal » (le catalogue), mais PAR OÙ le poids entre. Trois portes maximum, nommées avec leur heure et leur décor : « la porte du soir, 23 h, écran », « la porte de la colère, au retour du travail », « la porte de la dureté envers moi, après chaque réunion ».<br><br>Script : « Tu ne chasses pas des défauts : tu fermes des portes. Le compte sans la carte ne ferme rien. »<br><br>La carte se révise une fois par semaine, jamais chaque soir — le soir ne fait que marquer sur la carte. Si une quatrième porte apparaît en cours de route, on l'ajoute et l'on en ferme une autre en priorité : la carte reste courte, trois portes, pour rester tenable. Pont, dit une seule fois : « Si une porte spirituelle vous parle, l'écosystème propose la même séance en version musulmane — le geste, lui, reste le même. » Cette préparation faite, elle ne se refait pas à chaque séance : le matin et le soir travaillent sur la carte existante — c'est pour cela qu'ils tiennent en sept minutes chacun.",
    },
    {
      nom: "Pratique du matin",
      duree: "7 min",
      corps:
        "Le matin, avant les écrans — le créneau protégé fait partie de la pratique.<br><br>Minute 1 : ouvrir le carnet à la carte, la lire UNE fois, sans se confesser : « Voici les portes. Aujourd'hui, la journée va les tester. »<br><br>Minutes 2-5 : le relevé au compte fixe — le même chaque matin (par exemple cent, sur les phalanges ou les perles). À chaque dizaine, la phrase d'auto-compassion choisie par le participant — elle vient de lui, jamais de vous : « Je fais ce que je peux avec ce que je sais », « Ce poids est humain, je le relève sans me flageller », « Je mérite la même patience que j'offre aux autres ». Trois critères : courte, affirmative, à la première personne. La répétition se fait lente, sans accumulation de vitesse : le compte est un cadre, pas une course.<br><br>Minutes 6-7 : une ligne dans le carnet — la porte la plus à risque aujourd'hui, nommée à l'avance : « La porte du soir sera chargée : réunion reportée. » On ne prédit pas la chute, on prépare la coupure. En auto-pratique, on ne s'évalue pas pendant le relevé : si l'esprit juge (« tu le fais mal »), on le remarque et on revient à la phrase.",
    },
    {
      nom: "Pratique du soir",
      duree: "7 min",
      corps:
        "Le soir, avant le coucher — l'autre créneau, pareillement protégé.<br><br>Minute 1 : la journée se relève en une question de carte : « Quelle porte a cédé, laquelle a tenu ? » Une seule porte est traitée par soir, même si deux ont cédé — l'autre attend demain.<br><br>Minutes 2-5 : le relevé au même compte fixe que le matin — la constance du compte est le moteur : le soir ne fait pas « plus », il fait le même. Si la porte a cédé, le relevé se fait les yeux ouverts, posé sur la ligne écrite : l'acte est adressé, pas diffus. La phrase se dit alors en deux temps — l'humain d'abord (« ce qui s'est passé arrive à des millions d'adultes »), puis le geste suivant (« demain, le plan de coupure reprend à la porte »).<br><br>Minutes 6-7 : une ligne dans le carnet — porte cédée ou tenue, et CE qui l'a tenue si elle a tenu (le plan qui a marché, la fatigue qui a aidé à dire non). Les lignes du soir ne se relisent pas chaque nuit : elles attendent le bilan des 40 jours.<br><br>Script de clôture : « La journée est relevée. Ce qui est tombé est nommé, ce qui tient est noté. Tu vas dormir — la carte travaille pendant que tu dors. »",
    },
    {
      nom: "Ce qui change en 40 jours",
      duree: "hors séance (bilan à J+40)",
      corps:
        "Le bilan se prend au jour 40 — pas avant, pas chaque semaine : c'est le délai qui rend la mesure lisible.<br><br>On relit les lignes du soir dans l'ordre, une seule passe, et l'on observe trois choses : quelles portes ont cessé d'être marquées ; quels plans de coupure sont restés debout plus de deux semaines ; et ce qui a changé hors de la carte — sommeil, parole, relations. Le changement se constate, il ne se décrète pas.<br><br>Script du bilan : « Relis sans juger. Ce qui a tenu, tu sais maintenant par quoi. Ce qui n'a pas tenu, la carte te montre par quelle porte — la séance d'après ajuste le plan, jamais la culpabilité. »<br><br>À J+40, la carte se redresse : les portes fermées sortent, les portes vivantes restent. Et si une carte est restée identique quarante jours durant, c'est un signal pour chercher de l'aide — un accompagnement humain d'abord, la pratique continue avec lui : la constance sans effet se consulte, elle ne se force pas. Puis l'on repart pour 40 jours, carte revue : le rythme est le maître-d'œuvre, pas l'intensité.",
    },
  ],
};

export const PROTOCOLE_AN: ProtocoleDef = {
  id: "AN",
  nom: "Trois Cercles — recentralisation",
  famille: "spirituel",
  verset: "",
  duree: "12'",
  consigne:
    "Répartir l'énergie en trois cercles (influence/partage/acceptation) puis lâcher le troisième par la défusion.",
  objectif:
    "Trier l'énergie dispersée en trois cercles — influence, partage, acceptation — écrire le tri, lâcher le troisième cercle par la défusion (ACT), et repartir avec une seule action datée dans le premier.",
  materiel:
    "Feuille A4 en paysage · trois stylos de couleur ou un surligneur · carnet · 12 minutes sans interruption · téléphone hors de portée",
  securite:
    "Lâcher ne remplace pas l'action : sans plan ni acte, l'exercice devient résignation déguisée — il se termine TOUJOURS par une action datée du cercle d'influence. À l'inverse, aucun cercle ne s'appelle contrôle absolu : ce que l'on croit contrôler est précisément ce qu'on lâche. Si l'anxiété de la liste dépasse la séance (insomnie, crises répétées), orientation clinique : ce tri est un outil d'hygiène, pas un traitement d'un trouble anxieux installé.",
  publicCible: "universel",
  trancheAge: "Adultes",
  paire: "U",
  deroule: [
    {
      nom: "Installation et liste brute",
      duree: "3 min",
      corps:
        "Feuille en paysage, trois colonnes tracées mais vides — les intitulés n'arrivent qu'à la phase suivante, sinon le tri se fait avant la collecte.<br><br>Écriture brute, 2 minutes, sans tri ni censure : tout ce qui occupe l'énergie en ce moment — soucis, tâches, peurs, promesses, réponses attendues, nouvelles qui tournent en boucle. Une ligne par item, même mal formulée : « le résultat de l'analyse », « la conversation avec mon associé », « ce que ma mère pensera ». Le cahier des charges : tout se vide, y compris ce qui semble ridicule — le ridicule a parfois le plus gros poids.<br><br>Script : « Tu ne résous rien maintenant. Tu vides les poches. Le tri vient après ; si tu tries en écrivant, tu perds des items. »<br><br>Si la liste dépasse vingt items, on la coupe à vingt : le reste attend la prochaine séance — la séance n'est pas un inventaire d'existence. Le téléphone reste hors de portée : la moitié de la liste serait sinon écrite par les notifications.",
    },
    {
      nom: "Le tri en trois cercles",
      duree: "4 min",
      corps:
        "Les trois colonnes reçoivent leurs intitulés, écrits au-dessus : <strong>Influence</strong> — je peux poser un acte seul ; <strong>Partage</strong> — cela demande quelqu'un d'autre d'abord ; <strong>Acceptation</strong> — ce que je m'acharne à piloter sans en avoir les clés : les résultats, les autres, le passé.<br><br>Chaque item passe dans UNE colonne, au surligneur ou à la flèche, en trois secondes maximum : si un acte concret existe cette semaine, influence ; si l'affaire a besoin d'une conversation ou d'une aide demandée, partage ; si le mouvement dépend du cœur d'un autre, d'un verdict, de ce qui est déjà fait — acceptation, c'est-à-dire lâcher.<br><br>Script : « Le piège classique : mettre en influence ce qui est en réalité de la surveillance. Relire le message dix fois n'est pas agir. Si tu ne peux pas nommer l'acte en une phrase, ce n'est pas de l'influence. »<br><br>Les hésitants se marquent d'un point d'interrogation — ils se tranchent à la phase suivante. Et le compte des colonnes n'est pas une note : une liste à 80 % en cercle d'acceptation n'est pas un échec, c'est le constat qui rend le lâcher possible.",
    },
    {
      nom: "Lâcher le troisième cercle — défusion",
      duree: "3 min",
      corps:
        "Le cercle d'acceptation se traite maintenant, avant toute action : c'est le cœur de la séance.<br><br>Les items de la troisième colonne se relisent une fois, à voix basse, chacun nommé. Puis la remise se fait en une phrase du participant, dans sa langue, qu'il gardera pour toutes les séances : « Ceci n'est pas à moi. Je lâche ce que je ne pilote pas. »<br><br>Puis la défusion, item par item : nommer la pensée qui tourne, puis la reformuler — « le résultat de l'analyse » devient « je remarque que je pense que le résultat sera mauvais ». La pensée redevient une pensée, pas un verdict. Observez le souffle du participant : quand la reformulation touche, les épaules baissent d'elles-mêmes — c'est le seul indicateur nécessaire.<br><br>Script : « Remettre n'est pas oublier. Quand la main reviendra vers l'item remis : tu redis ta phrase une fois, tu remarques la pensée, et tu reviens à ta colonne d'influence. »<br><br>Pont, dit une seule fois : « Si une porte spirituelle vous parle, l'écosystème propose la même séance en version musulmane — le geste, lui, reste le même. » La colonne Partage attend son heure : demander de l'aide est un acte à part entière, mais la séance d'aujourd'hui n'en choisit qu'un seul — dans l'influence.",
    },
    {
      nom: "UNE action dans le cercle d'influence",
      duree: "2 min",
      corps:
        "La séance se termine par un seul engagement : UNE action, dans la colonne d'influence, la plus petite qui existe.<br><br>Trois précisions écrites : quoi (un verbe concret — appeler, écrire, réserver, poser la question), quand (un créneau daté : « demain 14 h », jamais « cette semaine »), et le premier geste physique (ouvrir le contact, sortir le document, noter la question sur un papier visible).<br><br>Script : « Lâcher commence par la part qui m'appartient : tu poses ta part, ensuite seulement tu lâches le reste. Ton action, c'est cette part. Une seule par séance — trois, c'est zéro. »<br><br>L'action s'inscrit aussi dans le carnet, sur une ligne : date de la séance, action, créneau. À la séance suivante, cette ligne se relit en premier, faite ou non, sans jugement : non faite, elle se réinscrit — ou rejoint le cercle d'acceptation si la réalité l'a déplacée.<br><br>Les colonnes d'influence et de partage, feuille pliée, se gardent : elles nourrissent les séances suivantes. La colonne d'acceptation, elle, peut partir à la poubelle — elle a été lâchée, et le lâcher a une adresse.",
    },
  ],
};

export const PROTOCOLES_P6: ProtocoleDef[] = [PROTOCOLE_AL, PROTOCOLE_AM, PROTOCOLE_AN];
