/**
 * Seed — 46 cartes universelles (voie "universel"), une par carte musulmane,
 * même répartition de catégories. Mécanique thérapeutique identique (TCC,
 * respiration, exposition, pleine conscience, habitude inverse) en langage
 * séculier total : zéro Allah, zéro dhikr, zéro verset, zéro référence islamique.
 *
 * combo → protocoles et séances UNIVERSELS réels de la base (V, W, X, Y, Z,
 * AA-AC, AE-AQ, séances 1-24 du cycle universel, formations F6/F8 tout public).
 * versets → citations séculières RÉELLES et vérifiables (stoïciens, Frankl,
 * Kabat-Zinn, Rogers, Linehan, Neff, Nietzsche, Pascal), même format {a, f, r}.
 * paire → réciproque avec la carte musulmane jumelle.
 *
 * Idempotent : supprime d'abord les cartes voie "universel" existantes.
 * Run : bun prisma/audit-fix/seed-cartes-universelles.ts
 */
import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

/** Normalisation pour search — copie conforme du seed principal (scripts/seed.ts). */
function norm(s: string): string {
  return (s ?? "")
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "") // diacritiques arabes + tatweel
    .replace(/[أإآ]/g, "ا")
    .replace(/[ۀه]/g, "ه")
    .replace(/[ىي]/g, "ي")
    .replace(/<[^>]+>/g, " ")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 4000);
}

interface Cite {
  a: string;
  f: string;
  r: string;
}

interface UCarte {
  /** id de la carte musulmane jumelle */
  m: number;
  cat: string;
  nom: string;
  desc: string;
  combo: string;
  garde: string;
  v: Cite[];
}

/* ─── Citations réelles, réutilisées entre cartes proches (≤ 3 fois) ─── */
const Q = {
  EP1: { a: "Épictète", f: "« Certaines choses dépendent de nous, d'autres n'en dépendent pas. »", r: "Manuel, § 1" },
  EP2: { a: "Épictète", f: "« Ce qui trouble les hommes, ce ne sont pas les choses, mais les jugements qu'ils portent sur les choses. »", r: "Manuel, § 5" },
  EP3: { a: "Épictète", f: "« Ne demande pas que ce qui arrive arrive comme tu le veux ; veux-le comme il arrive — et tu vivras bien. »", r: "Manuel, § 8" },
  EP4: { a: "Épictète", f: "« Si tu veux progresser, accepte qu'on te croie ignorant dans les affaires du monde. »", r: "Manuel, § 12" },
  MA1: { a: "Marc Aurèle", f: "« Dès le matin, dis-toi : je rencontrerai l'intrus, l'ingrat, l'entêté. »", r: "Pensées, II, 1" },
  MA2: { a: "Marc Aurèle", f: "« La vraie retraite est en toi-même, toujours à portée. »", r: "Pensées, IV, 3" },
  MA3: { a: "Marc Aurèle", f: "« L'âme se teint de la couleur de ses pensées. »", r: "Pensées, V, 16" },
  MA4: { a: "Marc Aurèle", f: "« La meilleure vengeance est de ne pas ressembler à celui qui a blessé. »", r: "Pensées, VI, 6" },
  MA5: { a: "Marc Aurèle", f: "« Choisis de ne pas te sentir blessé — et tu ne te sentiras pas blessé. »", r: "Pensées, VII, 4" },
  MA6: { a: "Marc Aurèle", f: "« Regarde en toi : la source du bien jaillit toujours, si tu creuses. »", r: "Pensées, VII, 59" },
  MA7: { a: "Marc Aurèle", f: "« Si tu cherches la tranquillité, fais moins — ou mieux : fais l'essentiel. »", r: "Pensées, VIII, 47" },
  SE1: { a: "Sénèque", f: "« Nous souffrons plus souvent en imagination qu'en réalité. »", r: "Lettres à Lucilius, 13" },
  SE2: { a: "Sénèque", f: "« Le feu éprouve l'or, la misère éprouve les hommes forts. »", r: "Lettres à Lucilius, 82" },
  SE3: { a: "Sénèque", f: "« Ce n'est pas parce que les choses sont difficiles que nous n'osons pas ; c'est parce que nous n'osons pas qu'elles sont difficiles. »", r: "Lettres à Lucilius, 104" },
  SE4: { a: "Sénèque (d'après Cléanthe)", f: "« Le destin conduit celui qui consent, et entraîne celui qui résiste. »", r: "Lettres à Lucilius, 107" },
  HO1: { a: "Horace", f: "« La colère est une courte folie. »", r: "Épîtres, I, 2" },
  NI1: { a: "Nietzsche", f: "« Celui qui a un pourquoi de vivre supporte presque n'importe quel comment. »", r: "Crépuscule des idoles, Maximes et flèches, 12" },
  FR1: { a: "Viktor Frankl", f: "« Tout peut nous être ôté, sauf une chose : choisir notre attitude en toute circonstance. »", r: "L'Homme à la recherche de sens" },
  FR2: { a: "Viktor Frankl", f: "« Vivre, c'est assumer la responsabilité de répondre à ce que la vie pose à chacun. »", r: "L'Homme à la recherche de sens" },
  KZ1: { a: "Jon Kabat-Zinn", f: "« On ne peut pas arrêter les vagues, mais on peut apprendre à surfer. »", r: "Où tu vas, tu es" },
  KZ2: { a: "Jon Kabat-Zinn", f: "« La pleine conscience : prêter attention, à dessein, au moment présent, sans juger. »", r: "Au cœur de la crise, la paix" },
  KZ3: { a: "Jon Kabat-Zinn", f: "« Tant que vous respirez, il y a en vous plus de choses qui vont que de choses qui ne vont pas. »", r: "Au cœur de la crise, la paix" },
  KZ4: { a: "Jon Kabat-Zinn", f: "« Les petites choses ? Les petits moments ? Ils ne sont pas petits. »", r: "Où tu vas, tu es" },
  RO1: { a: "Carl Rogers", f: "« Le curieux paradoxe : quand je m'accepte tel que je suis, alors je peux changer. »", r: "Le développement de la personne" },
  NE1: { a: "Kristin Neff", f: "« L'auto-compassion, c'est s'offrir la même bienveillance qu'on offre aux autres. »", r: "Self-Compassion, 2011" },
  LI1: { a: "Marsha Linehan", f: "« Chacun fait de son mieux — et chacun peut faire mieux : les deux sont vrais à la fois. »", r: "Thérapie comportementale dialectique, 1993" },
  PA1: { a: "Blaise Pascal", f: "« Tout le malheur des hommes vient de ne savoir pas demeurer en repos dans une chambre. »", r: "Pensées, Lafuma 136" },
  PL1: { a: "Socrate", f: "« Connais-toi toi-même. »", r: "Apologie, 21 — maxime delphique" },
};

const CARTES: UCarte[] = [
  /* ─── Émotions (18) ─────────────────────────────────────────── */
  {
    m: 323, cat: "Émotions", nom: "Colère",
    desc: "Le feu décide avant la tête, le regret arrive après. Porte : délai de dix minutes, souffle 4-6, sortir de la pièce — le volcan se mécanise.",
    combo: "Y — Le Mécanisme Sous le Volcan + séance 16 (Le Volcan)",
    garde: "Violence ou actes commis sous le feu : sécurité et tiers de confiance d'abord.",
    v: [Q.HO1, Q.EP2],
  },
  {
    m: 324, cat: "Émotions", nom: "Tristesse",
    desc: "Cœur au ras du sol depuis des semaines, sans décrochage. Porte : protocole du fil — un acte tenu par jour, trois lignes le soir.",
    combo: "X — Reconstruire le Fil + séance 15",
    garde: "Perte d'intérêt durable, poids ou pleurs sans fin : clinicien.",
    v: [Q.KZ3],
  },
  {
    m: 325, cat: "Émotions", nom: "Anxiété / inquiétude",
    desc: "Tempête d'anticipation, sans acte réel à poser. Porte : séparer l'inquiétude qui agit de celle qui tourne à vide — puis souffle 4-6.",
    combo: "W — La Résilience Par le Souffle + séance 14",
    garde: "Crises de panique ou envahissement durable : médecin.",
    v: [Q.KZ1, Q.EP2],
  },
  {
    m: 326, cat: "Émotions", nom: "Peur",
    desc: "Le spectre grossit chaque fois qu'on l'évite. Porte : échelle d'exposition — un cran par semaine, jusqu'à la plate-forme du haut.",
    combo: "AB — Descendre du Spectre + séance 19",
    garde: "Phobie entravante : clinicien.",
    v: [Q.SE1],
  },
  {
    m: 327, cat: "Émotions", nom: "Jalousie / envie",
    desc: "L'œil vissé au jardin d'à côté, le sien qui s'assèche. Porte : acte inverse — nommer trois biens déjà sur votre table, faits datés.",
    combo: "AJ — Carnet De Gratitude Laïque + AN (Trois Cercles)",
    garde: "Envie qui tourne au sabotage ou à l'hostilité : accompagnement psychologique.",
    v: [Q.EP1],
  },
  {
    m: 328, cat: "Émotions", nom: "Honte / culpabilité",
    desc: "Distinguer la honte qui garde de celle qui écrase. Porte : feuille à deux colonnes — le fait, l'intention, puis réparer le réparable.",
    combo: "AG — Réparer et se Libérer + séance 23 (La Réparation)",
    garde: "Honte ancienne, écrasée depuis l'enfance : accompagnement professionnel.",
    v: [Q.RO1, Q.NE1],
  },
  {
    m: 329, cat: "Émotions", nom: "Désespoir",
    desc: "La chute après l'attente, la nuit sans horizon. Porte : mode minimum — un seul fil tenu par jour ; l'horizon revient par morceaux.",
    combo: "X (mode minimum) + AK — Journal Du Soir",
    garde: "Pensées noires ou idée de disparaître : urgence — 3114, clinicien, entourage.",
    v: [Q.NI1, Q.SE2],
  },
  {
    m: 330, cat: "Émotions", nom: "Rumination / plainte",
    desc: "Le même dossier rouvert chaque nuit, jamais signé. Porte : le dossier sort de la chambre ; carnet du soir, trois lignes, jour déchargé.",
    combo: "AK — Journal Du Soir + séance 9 (L'Examen Daté)",
    garde: "Boucle au-delà d'une heure par jour : avis clinique — ne pas empiler les outils.",
    v: [Q.MA3],
  },
  {
    m: 331, cat: "Émotions", nom: "Procrastination",
    desc: "Le meilleur connu, le geste reporté — le bon soir n'existe pas. Porte : cinq minutes posées, minutées, maintenant.",
    combo: "AM — Le Relevé (rituel matin/soir) + séance 8",
    garde: "Évitement généralisé avec perte de repères : dépistage dépression.",
    v: [Q.SE3],
  },
  {
    m: 332, cat: "Émotions", nom: "Solitude",
    desc: "Maison peuplée de silence, personne à qui le dire. Porte : carte du cercle réel — trois noms, un contact réel cette semaine.",
    combo: "AC — Le Cercle et le Centre + séance 20",
    garde: "Isolement qui s'installe, plus rien qui relie : clinicien ou association d'entraide.",
    v: [Q.MA2],
  },
  {
    m: 333, cat: "Émotions", nom: "Sentiment de manque",
    desc: "L'œil sur la table d'en face — la vôtre pleine mais invisible. Porte : trois biens du soir, faits, pas intentions.",
    combo: "AJ — Carnet De Gratitude Laïque + séance 4",
    garde: "Manque qui pousse à l'endettement : conseiller budgétaire d'abord.",
    v: [Q.KZ4],
  },
  {
    m: 352, cat: "Émotions", nom: "Peur sociale / regard d'autrui",
    desc: "Le regard d'autrui projeté avant chaque geste — la salle devant la tâche. Porte : exposition graduée au gêne, tenue jusqu'à la baisse.",
    combo: "AB (exposition) + séance 17 (La Valeur)",
    garde: "Évitement qui rétrécit la vie (travail, études) : thérapie spécialisée.",
    v: [Q.MA5],
  },
  {
    m: 353, cat: "Émotions", nom: "Impatience",
    desc: "Tout devrait être déjà là — le fruit, la réparation, le retour. Porte : cohérence cardiaque, puis un pas daté, le seul qui dépende de vous.",
    combo: "AH — Cohérence Cardiaque + séance 3 (Jours Longs)",
    garde: "Impatience avec actes précipités (routes, démissions) : règle du délai — 48 h avant tout engagement.",
    v: [Q.EP3],
  },
  {
    m: 354, cat: "Émotions", nom: "Comparaison / sentiment d'injustice",
    desc: "« Pourquoi lui et pas moi ? » — la mesure entre vies est fausse. Porte : la juste place — trois biens propres, un pas sur votre couloir.",
    combo: "AJ — Carnet De Gratitude Laïque + séance 5 (La Juste Place)",
    garde: "Sentiment d'injustice qui tourne au ressentiment envahissant : accompagnement.",
    v: [Q.KZ4],
  },
  {
    m: 355, cat: "Émotions", nom: "Hypersensibilité / susceptibilité",
    desc: "Paroles longues, blessures rapides — le mot entendu deux fois. Porte : entendre avant de répondre ; relier la piqûre à sa vraie aiguille.",
    combo: "AN — Trois Cercles + séance 20 (Le Cercle)",
    garde: "Blessures qui déclenchent crises ou repli durable : avis professionnel.",
    v: [Q.MA1],
  },
  {
    m: 356, cat: "Émotions", nom: "Insomnie",
    desc: "La nuit retournée comme un vêtement, le corps couché la tête debout. Porte : veille calme à trois segments — corps, respiration, papier.",
    combo: "AQ — La veille calme à trois segments + AH (Cohérence)",
    garde: "Nuits cassées au-delà de trois semaines : médecin — l'insomnie chronique se traite.",
    v: [Q.SE1],
  },
  {
    m: 359, cat: "Émotions", nom: "Estime de soi basse",
    desc: "Se croire petit dans sa propre maison. Porte : registre des faits, pas des humeurs — une preuve d'expérience par jour, notée.",
    combo: "Z — La Valeur Propre + séance 17 (La Valeur)",
    garde: "Dévalorisation permanente avec retrait : dépistage dépression.",
    v: [Q.KZ3],
  },
  {
    m: 360, cat: "Émotions", nom: "Peur du lendemain / insécurité matérielle",
    desc: "Le frigo comme pensée permanente, le chiffre qui défile. Porte : recentralisation — ce qui dépend de vous ce mois-ci, sur papier, daté.",
    combo: "AN — Trois Cercles (recentralisation) + AM — Le Relevé",
    garde: "Précarité réelle : le problème est d'abord matériel — aide sociale et conseiller d'abord.",
    v: [Q.SE3],
  },

  /* ─── Épreuves (5) ──────────────────────────────────────────── */
  {
    m: 334, cat: "Épreuves", nom: "Deuil / perte",
    desc: "La marée a emporté un visage — le temps n'a pas de raccourci. Porte : protocole de la marée — rituel de lien continu, la durée honorée.",
    combo: "AA — Traverser la Marée + séance 18 (La Marée)",
    garde: "Deuil profond : entourage, et si utile clinicien.",
    v: [Q.SE4],
  },
  {
    m: 335, cat: "Épreuves", nom: "Maladie",
    desc: "Le corps a dit : maintenant, autrement. Porte : le soin d'abord, jamais suspendu ; trois segments tenables par jour, gratitude factuelle.",
    combo: "Séance 3 (L'Endurance aux Jours Longs) + AJ — Gratitude Laïque",
    garde: "Soins et traitements jamais suspendus : le travail intérieur accompagne, ne remplace jamais.",
    v: [Q.EP3],
  },
  {
    m: 336, cat: "Épreuves", nom: "Épuisement / burn-out",
    desc: "La flamme a brûlé le combustible : plus d'énergie, plus de goût. Porte : grille des quatre zones — médecin du travail d'abord, feu juste ensuite.",
    combo: "AF — Raviver le Feu Juste + séance 22 (Le Feu)",
    garde: "Burn-out avéré (épuisement, cynisme, chute d'efficacité) : médecin du travail ou clinicien d'abord.",
    v: [Q.MA7],
  },
  {
    m: 357, cat: "Épreuves", nom: "Rupture / divorce",
    desc: "Le récit à deux s'arrête ; le vôtre continue, à voix seule. Porte : registre de l'épreuve — zéro trophée entre anciens compagnons.",
    combo: "AA — Traverser la Marée + AK — Journal Du Soir",
    garde: "Contrôle, menace ou violence : protection et conseil juridique d'abord.",
    v: [Q.FR1],
  },
  {
    m: 358, cat: "Épreuves", nom: "Oppression subie / injustice",
    desc: "Harcèlement, pression, dépendance réelle : sécuriser d'abord. Porte : l'amarrage sécurisé — là où la situation résiste, l'attitude reste.",
    combo: "V — Le Port Sécurisant + AN (Trois Cercles)",
    garde: "Danger actuel : personnes ressources et institutions d'abord — toujours.",
    v: [Q.FR1],
  },

  /* ─── Addictions (5) ────────────────────────────────────────── */
  {
    m: 337, cat: "Addictions", nom: "Téléphone & réseaux",
    desc: "Le pouce décide avant l'esprit ; la porte du salon a disparu. Porte : seuils réhabités — fenêtre fixe, chambre sans écran, nuit protégée.",
    combo: "AE — Retrouver sa Source Interne + AQ (veille calme)",
    garde: "Compulsion qui mange nuits et actes : clinicien ; l'outil accompagne, il ne combat pas.",
    v: [Q.PA1, Q.KZ2],
  },
  {
    m: 338, cat: "Addictions", nom: "Nourriture émotionnelle",
    desc: "Manger pour apaiser, pas pour vivre. Porte : dix minutes avant la main — nommer l'émotion, respirer, puis choisir en pleine attention.",
    combo: "AE — Retrouver sa Source Interne + AH (Cohérence)",
    garde: "Restriction, purge, peur des aliments : diététicien et psychologue — pas d'outil en solo.",
    v: [Q.KZ2],
  },
  {
    m: 339, cat: "Addictions", nom: "Tabac, alcool, drogues (substances)",
    desc: "Le soin médical avant tout chemin intérieur : ici l'outil accompagne le soin, jamais l'inverse. Porte : plan 40 jours sous regard clinicien.",
    combo: "AE — Retrouver sa Source Interne + séance 21 (La Vague)",
    garde: "Sevrage sans suivi médical : interdit — règle du site, pas prudence.",
    v: [Q.NI1],
  },
  {
    m: 340, cat: "Addictions", nom: "Contenus sensibles",
    desc: "Le geste qu'on cache même au journal. Porte : exposition graduée à l'ennui — réapprendre le seuil, une porte fermée à la fois.",
    combo: "AE — Retrouver sa Source Interne + AI (Point Unique)",
    garde: "Contenus impliquant des mineurs : fait grave, signalement — aucun protocole ne s'y substitue.",
    v: [Q.MA3],
  },
  {
    m: 361, cat: "Addictions", nom: "Jeux d'argent / paris",
    desc: "L'aléa comme autoroute — le prochain tour réparerait le précédent. Porte : sevrage complet du jeu, interdits de paiement, zéro exception.",
    combo: "AE — Retrouver sa Source Interne + AK — Journal Du Soir",
    garde: "Dette de jeu ou perte de contrôle : interdiction bancaire et aide spécialisée d'abord.",
    v: [Q.EP1],
  },

  /* ─── Relations (5) ─────────────────────────────────────────── */
  {
    m: 341, cat: "Relations", nom: "Tensions de couple",
    desc: "Deux registres, aucun n'est trophée ; la phrase part avant la pensée. Porte : une phrase par jour, le tiroir du soir, zéro compteur.",
    combo: "Séance 11 (Le Pardon Libérateur) + AG — Réparer et se Libérer",
    garde: "Violence, y compris verbale habituelle ou contrôle : protection et tiers d'abord.",
    v: [Q.LI1],
  },
  {
    m: 342, cat: "Relations", nom: "Enfants / parental",
    desc: "Petits miroirs de nos grands états — on travaille sur soi d'abord. Porte : un rituel partagé par jour, mini-carnet à l'enfant.",
    combo: "F8 — Parents tout public (7-11) + F6 en appui",
    garde: "Maltraitance suspectée : organismes de protection de l'enfance — sans délai.",
    v: [Q.NE1],
  },
  {
    m: 343, cat: "Relations", nom: "Soif de validation",
    desc: "Le like comme souffle vital — l'œuvre vaut si on la regarde. Porte : cacher une œuvre par semaine ; l'intention notée dans le secret.",
    combo: "AO — Lecture Lente (la seule question) + AN (Trois Cercles)",
    garde: "Dépendance au regard qui désorganise le travail et les liens : avis professionnel.",
    v: [Q.EP4],
  },
  {
    m: 344, cat: "Relations", nom: "Rancune / pardon difficile",
    desc: "Tenir le livre des offenses, le refermer, le rouvrir. Porte : clôture écrite — l'acte, la réparation, la ligne du soir, la page tournée.",
    combo: "Séance 11 (Le Pardon Libérateur) + AL — Pardon de soi",
    garde: "Toute réparation passe par le réel : excuse, acte, recours — pas seulement le carnet.",
    v: [Q.MA4],
  },
  {
    m: 362, cat: "Relations", nom: "Colère des enfants / préado",
    desc: "Le volcan du préado — la sécurité d'abord, la parole ensuite. Porte : compter jusqu'à dix à deux voix, puis la fiche du volcan.",
    combo: "AD3 — Colère et Impulsivité + F6 (rituels du foyer)",
    garde: "Violence qui dépasse le mot ou le meuble : protection et conseil tiers.",
    v: [Q.MA1],
  },

  /* ─── Maladies de l'âme (13) ────────────────────────────────── */
  {
    m: 345, cat: "Maladies de l'âme", nom: "Orgueil",
    desc: "La tête haute contre toute tête — la supériorité comme habit du matin. Porte : acte inverse discret — demander un avis, citer un autre.",
    combo: "AN — Trois Cercles + AM — Le Relevé",
    garde: "Traits envahissants qui abîment durablement entourage et travail : accompagnement professionnel — le travail intérieur ne le remplace pas.",
    v: [Q.PL1],
  },
  {
    m: 346, cat: "Maladies de l'âme", nom: "Autosatisfaction aveugle",
    desc: "L'œuvre s'admire dans le miroir en secret — le grade attribué, le progrès prêté. Porte : deux faits contre un titre ; mesurer l'œuvre.",
    combo: "Séance 9 (L'Examen Daté) + AK — Journal Du Soir",
    garde: "Dévalorisation compensatoire chronique (tout succès minimisé) : avis professionnel.",
    v: [Q.MA6],
  },
  {
    m: 347, cat: "Maladies de l'âme", nom: "Vie d'apparence",
    desc: "Jouer pour la salle — l'acte vaut ce que vaut le public. Porte : un acte caché chaque semaine ; la scène s'éteint, l'acte reste.",
    combo: "AI — Méditation Du Point Unique + séance 6 (Alignement)",
    garde: "Aucun registre public : l'image exhibée nourrit exactement ce qu'elle prétend guérir.",
    v: [Q.EP4],
  },
  {
    m: 348, cat: "Maladies de l'âme", nom: "Scrupules compulsifs",
    desc: "La boucle qui re-questionne l'acte déjà fait — vérifier encore. Porte : une seule vérification, puis on sort ; jamais de règle en plus.",
    combo: "Séance 9 (L'Examen Daté) + AH — Cohérence Cardiaque",
    garde: "Boucle au-delà d'une heure par jour : avis clinique (trouble TOC) — aucune règle supplémentaire, jamais.",
    v: [Q.EP2],
  },
  {
    m: 349, cat: "Maladies de l'âme", nom: "Ingratitude / déni des acquis",
    desc: "Voir le manque en pleine table dressée. Porte : trois biens du soir — faits datés, pas intentions ; la table se revoit chaque soir.",
    combo: "AJ — Carnet De Gratitude Laïque + séance 12 (Entretien du Fond)",
    garde: "Déni des acquis sur fond d'anhédonie : dépister la dépression, pas sermonner.",
    v: [Q.EP1],
  },
  {
    m: 350, cat: "Maladies de l'âme", nom: "Vide intérieur",
    desc: "Ni élan ni feu — les gestes debout, l'envie assise. Porte : lecture lente d'un texte porteur, une seule question — l'eau revient par gouttes.",
    combo: "AO — Lecture Lente (la seule question) + AP (pause sans mots)",
    garde: "Vide qui s'étire en anhédonie (plus rien ne touche) : dépistage clinique.",
    v: [Q.MA2],
  },
  {
    m: 351, cat: "Maladies de l'âme", nom: "Crise du sens",
    desc: "Les questions pressent sans réponse encore — le sens vacille, pas la personne. Porte : lecture lente, la seule question à la fois.",
    combo: "AO — Lecture Lente (la seule question) + X (mode minimum)",
    garde: "Questionnement qui enlève le goût de vivre : clinicien — le doute se porte accompagné.",
    v: [Q.FR2],
  },
  {
    m: 363, cat: "Maladies de l'âme", nom: "Course à l'accumulation",
    desc: "Toujours plus — le grenier plein, le cœur au vide. Porte : tri du réel — donner ce qui dort, mesurer ce qui reste, une pièce par semaine.",
    combo: "AK — Journal Du Soir + séance 10 (Attachements Détachés)",
    garde: "Accumulation qui envahit le logement : avis professionnel — le tri n'est pas la thérapie.",
    v: [Q.MA7],
  },
  {
    m: 364, cat: "Maladies de l'âme", nom: "Fermeture / centrage sur soi",
    desc: "La main fermée se garde — et tient la personne au dedans. Porte : acte inverse discret — un geste ouvert par semaine, sans public.",
    combo: "AN — Trois Cercles + AJ — Gratitude Laïque",
    garde: "Fermeture liée à une précarité réelle : aide sociale d'abord — le cœur suit le réel.",
    v: [Q.MA6],
  },
  {
    m: 365, cat: "Maladies de l'âme", nom: "Cycle de rechute cachée",
    desc: "Retomber, retomber, vouloir tout jeter — le secret nourrit la boucle. Porte : un tiers de confiance ; le cycle se rompt à voix haute.",
    combo: "AE — Retrouver sa Source Interne + AG — Réparer et se Libérer",
    garde: "Boucle cachée qui s'aggrave (auto-punition, pensées noires) : clinicien sans délai.",
    v: [Q.LI1],
  },
  {
    m: 366, cat: "Maladies de l'âme", nom: "Dispersion / inconsistance",
    desc: "Commencer cent fois, finir deux — l'énergie coupée en dix livres. Porte : un engagement par jour, noté le matin, coché le soir.",
    combo: "AM — Le Relevé + AI — Méditation Du Point Unique",
    garde: "Chute d'attention marquée au travail ou aux études : avis médical.",
    v: [Q.PA1],
  },
  {
    m: 367, cat: "Maladies de l'âme", nom: "Narcissisme / égocentrisme rampant",
    desc: "Se voit centre, les autres figurants. Porte : le cercle réel — qui compte sur vous, et sur qui comptez-vous cette semaine ?",
    combo: "AN — Trois Cercles + AC — Le Cercle et le Centre",
    garde: "Traits qui vident les liens (tout revient au centre) : accompagnement professionnel.",
    v: [Q.PL1],
  },
  {
    m: 368, cat: "Maladies de l'âme", nom: "Culpabilité parentale",
    desc: "« Ne pas faire assez pour eux » — la mesure sans règle. Porte : trois gestes comptés comme faits ; l'acceptation d'abord, l'ajustement ensuite.",
    combo: "F6 — Parents tout public + AG (Réparer)",
    garde: "Culpabilité qui bascule en surinvestissement ou épuisement : avis professionnel.",
    v: [Q.RO1],
  },
];

async function main() {
  console.log("Seed cartes universelles…");

  /* garde-fous de cohérence avant écriture */
  if (CARTES.length !== 46) throw new Error("Il faut exactement 46 cartes, trouvé " + CARTES.length);
  const noms = new Set<string>();
  const mIds = new Set<number>();
  for (const c of CARTES) {
    if (noms.has(c.nom)) throw new Error("Nom en collision : " + c.nom);
    noms.add(c.nom);
    if (mIds.has(c.m)) throw new Error("Jumelle musulmane dupliquée : " + c.m);
    mIds.add(c.m);
  }
  const banned = /Allah|dhikr|Coran|verset|sourate|ruqya|wuḍū|prophète|prière|ablution|islam|mouss|islamique/i;
  for (const c of CARTES) {
    const blob = [c.nom, c.desc, c.combo, c.garde, JSON.stringify(c.v)].join(" ");
    const hit = blob.match(banned);
    if (hit) throw new Error("Fuite religieuse dans la carte " + c.m + " : " + hit[0]);
    for (const q of c.v) {
      if (!q || !q.a || !q.f || !q.r) throw new Error("Citation incomplète ou absente dans la carte " + c.m);
    }
  }

  /* réinitialisation idempotente de la voie universelle */
  await db.carte.deleteMany({ where: { voie: "universel" } });

  const mus = await db.carte.findMany({ where: { voie: "musulman" } });
  const musById = new Map(mus.map((c) => [c.id, c]));
  for (const c of CARTES) {
    const m = musById.get(c.m);
    if (!m) throw new Error("Carte musulmane " + c.m + " introuvable en base");
    if (m.cat !== c.cat) throw new Error("Catégorie discordante pour " + c.m + " : " + m.cat + " vs " + c.cat);
  }

  const maxAgg = await db.carte.aggregate({ _max: { id: true } });
  const nextId = (maxAgg._max.id ?? 0) + 1;

  /* création des 46 cartes universelles */
  const m2u: Record<number, number> = {};
  for (let i = 0; i < CARTES.length; i++) {
    const c = CARTES[i];
    const id = nextId + i;
    m2u[c.m] = id;
    const versets = JSON.stringify(c.v);
    await db.carte.create({
      data: {
        id,
        cat: c.cat,
        arabe: "",
        nom: c.nom,
        desc: c.desc,
        combo: c.combo,
        garde: c.garde,
        versets,
        voie: "universel",
        search: norm(c.nom + " " + c.desc + " " + c.combo + " " + c.garde + " " + versets),
      },
    });
  }

  /* paires réciproques : musulmane → universelle, universelle → musulmane */
  for (const c of CARTES) {
    await db.carte.update({ where: { id: c.m }, data: { paire: m2u[c.m] } });
    await db.carte.update({ where: { id: m2u[c.m] }, data: { paire: c.m } });
  }

  console.log("cartes universelles créées : " + CARTES.length + " (ids " + nextId + " → " + (nextId + CARTES.length - 1) + ")");
  console.log("paires réciproques posées : " + CARTES.length + " ↔ " + CARTES.length);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
