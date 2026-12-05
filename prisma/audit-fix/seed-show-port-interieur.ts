/**
 * F3/D2 — Show podcast universel « Le Port Intérieur » : la jumelle séculière des
 * 4 shows musulmans. 13 épisodes (E0 + 12), 4 niveaux — Comprendre / Nommer /
 * Installer / Maintenir. Zéro prérequis religieux : la même rigueur thérapeutique
 * portée par la physiologie, la psychologie et la sagesse universelle.
 *
 * Ce script insère le show + l'épisode E0 (rédigé ici, gabarit de la série).
 * Les épisodes E1.1→E4.3 sont fournis par les briefs rédaction (JSON) et insérés
 * par import-podcast-universel.ts après relecture.
 */
import { PrismaClient } from "@prisma/client";

const db = new PrismaClient({ log: ["warn", "error"] });

const SHOW = {
  slug: "le-port-interieur-podcast",
  product: "le-port-interieur",
  title: "Le Port Intérieur — podcast universel",
  arabic: "",
  tagline:
    "Comprendre, nommer, installer, maintenir — la régulation émotionnelle sans prérequis de croyance. La même rigueur thérapeutique, portée par la physiologie, la psychologie et la sagesse universelle.",
  motto: "Le port ne se construit pas dans la tempête. Il se construit avant.",
  format: "13 épisodes · un parcours de régulation en 4 étapes · une pratique par épisode",
  cover: "/images/cover-port-interieur.png",
  sections: JSON.stringify([
    "Niveau 1 — Comprendre · épisodes 0 à 3",
    "Niveau 2 — Nommer · épisodes 4 à 6",
    "Niveau 3 — Installer · épisodes 7 à 9",
    "Niveau 4 — Maintenir · épisodes 10 à 12",
  ]),
  introHtml: `<h3>Concept</h3>
<p>Le parcours audio de la voie universelle : 13 épisodes de 9 à 13 minutes, à écouter dans l'ordre. L'auditeur ne « suit pas un cours » : il construit son port intérieur — le lieu d'où l'on regarde la tempête sans être la tempête — une étape par semaine, avec UNE pratique par épisode.</p>
<p>Quatre niveaux : Comprendre (le mécanisme réel de la vague émotionnelle), Nommer (l'attention qui apaise), Installer (les habitudes qui tiennent), Maintenir (la relation, les limites, le sens). Chaque niveau se tient sur un mécanisme vérifiable : physiologie du stress, labellisation émotionnelle, boucle d'habitude, résilience.</p>
<h3>Identité sonore (à produire à l'enregistrement)</h3>
<ul>
<li>Ouverture : 4 secondes de silence, puis la voix, sans musique la première fois — la marque c'est le silence avant la parole.</li>
<li>Voix posée, débit lent (≈ 140 mots/minute), respirations audibles entre les blocs.</li>
<li>Silences montés signalés dans le script par les notes de plateau entre crochets.</li>
</ul>
<h3>Le contrat de la série</h3>
<ul>
<li>Un épisode par semaine. Une seule pratique par épisode — jamais deux.</li>
<li>Chaque pratique tient moins de dix minutes par jour. Elle s'écrit quelque part : une ligne suffit.</li>
<li>Le podcast ne demande jamais de croire quoi que ce soit : il demande un relevé. Ce qui s'est passé, mesuré, noté. La donnée remplace la croyance.</li>
<li>Un épisode rate se récupère sans dette : on reprend à l'épisode courant, jamais en rattrapage.</li>
</ul>
<h3>Ce que ce podcast n'est pas</h3>
<p>Le Port Intérieur est de la psychoéducation : il enseigne des mécanismes réels et des pratiques vérifiées. Il ne remplace ni avis médical ni psychothérapie. Les signaux cliniques (angoisse persistante, idées noires, addictions en cours) renvoient au médecin d'abord — cette bibliothèque accompagne, elle ne traite pas.</p>`,
  order: 4,
};

const E0 = {
  code: "E0",
  num: "0",
  title: "Bienvenue — pourquoi un port avant la tempête",
  audience: "Niveau 1 — Comprendre",
  meta: "Niveau 1 · bienvenue dans le parcours · cette semaine : choisir et écrire son moment fixe de relevé",
  script: `<p><span class="stage-note">[4 secondes de silence — la marque du show : le silence avant la parole]</span></p><p>18h40, un mardi ordinaire. Elle relit un mail de sept mots — « pouvez-vous préciser le délai de livraison ? » — et quelque chose monte : la gorge se serre, les mains se plantent sur le clavier, et la réponse parte presque, à trois reprises, dans un ton qu'elle n'aurait jamais pris à voix haute. Une heure plus tard, dans la voiture, la honte arrive en retard, comme toujours : « Pour quoi, tout ça ? Pour un mail. »</p><p><span class="stage-note">[3 secondes de silence]</span></p><p>Peut-être que toi, ce n'est pas un mail. C'est un commentaire dans la cuisine, un enfant qui s'obstine, un chiffre qui tombe, un coup de fil qui s'affiche. La vague ne prévient pas — c'est ça, son vrai pouvoir. Et le soir, la question revient, toujours la même : pourquoi je réagis comme ça, et comment font les autres ? Si cette question te pique, ce podcast est pour toi. Si elle te semble dure, garde-la cinq secondes de plus : elle n'est pas là pour te juger. Elle est là parce que c'est la première porte — personne ne franchit une porte qu'il n'a pas vue.</p><p>Voici ce que tu tiens : treize épisodes, quatre niveaux, une pratique par semaine. Le premier niveau s'appelle Comprendre : trois semaines pour voir le mécanisme réel de la vague — ce qui se passe dans ton corps avant que tu décides quoi que ce soit. Le deuxième, Nommer : l'attention qui apaise, l'outil le plus simple et le plus négligé de la psychologie. Le troisième, Installer : les habitudes qui tiennent quand tout va mal, construites comme on construit un mur — rangée par rangée. Le quatrième, Maintenir : les limites, les rechutes, le sens — parce qu'un port qu'on ne défend pas se dégrade. Atteins d'abord le deuxième. La règle du jeu tient en une ligne : un épisode par semaine, une seule pratique par épisode. Rien à mémoriser, rien à collectionner. Tout à vivre, en petites doses tenues.</p><p>Une image avant d'aller plus loin. Un port n'existe pas pour empêcher la tempête — personne n'a jamais empêché la mer. Il existe pour que le bateau ait où se tenir quand elle vient. C'est toute la différence entre deux phrases : « je ne veux plus réagir comme ça » — impossible, la vague est plus vieille que toi, elle était là avant le langage — et « je veux savoir où me tenir quand ça monte » — cela, c'est une construction. Un port se construit par beau temps, rangée par rangée, quand il n'y a pas d'urgence. Jamais au milieu des lames : c'est là qu'on apprend seulement à survivre, pas à vivre. Ce parcours est ta période de beau temps.</p><p>Ce podcast ne demande jamais de me croire : il demande ton relevé. Chaque pratique produit une donnée — trois respirations prises ou pas, un mot nommé ou pas, une limite posée ou pas. La donnée est honnête : elle ne flatte pas, elle ne condamne pas. Elle dit seulement ce qui s'est passé. Et ce qui s'est passé, mesuré semaine après semaine, c'est exactement ce qui change — parce qu'on ne peut pas construire ce qu'on ne mesure pas. Une ligne par jour dans un carnet suffit : quelle pratique, fait ou pas fait, un mot sur ce que ça a fait.</p><p>La pratique de cette semaine — écoute-la deux fois. Choisis ton moment fixe de relevé : soixante secondes, chaque soir, à heure écrite — après la vaisselle, dans la voiture avant de rentrer, au bord du lit. Le soir, tu notes une ligne : le moment de la journée où la vague est montée, et ce que tu as fait, sans changer rien. Ne t'améliore pas encore. Compte. C'est tout. Deux protections : si tu rates trois jours, dimanche tu ne rattrapes rien — tu relèves une fois, comme si de rien n'était, parce que rien n'était. Et ce relevé n'est pas noté sur dix : il est fait pour installer la seule habitude qui tient tout le reste — regarder ce qui se passe au lieu de subir.</p><p><strong>La vague ne prévient pas. Le port, lui, se construit par beau temps — et cette semaine, tu ne fais qu'un : tu commences à regarder.</strong></p><p>À la semaine prochaine : ce qui monte vraiment quand « tout » monte — la physiologie de la vague, mesurable en quatre sensations. Un port ne se monte pas en l'écoutant. Il se monte cette semaine.</p><p><span class="stage-note">[3 secondes de silence]</span></p><p><em>Le Port Intérieur est un podcast de psychoéducation. Il ne remplace ni avis médical ni psychothérapie.</em></p>`,
};

(async () => {
  const existing = await db.podcastShow.findUnique({ where: { slug: SHOW.slug } });
  if (existing) {
    await db.podcastShow.update({ where: { slug: SHOW.slug }, data: SHOW });
    console.log("Show mis à jour :", SHOW.slug);
  } else {
    await db.podcastShow.create({ data: SHOW });
    console.log("Show créé :", SHOW.slug);
  }
  // E0 : upsert sur (showId, code)
  const show = await db.podcastShow.findUnique({ where: { slug: SHOW.slug } });
  const existingEp = await db.podcastEpisode.findFirst({ where: { showId: show.id, code: "E0" } });
  const epData = { ...E0, showId: show.id, search: `${E0.title} ${E0.audience} ${E0.meta} ${E0.script}`.toLowerCase(), order: 0 };
  if (existingEp) await db.podcastEpisode.update({ where: { id: existingEp.id }, data: epData });
  else await db.podcastEpisode.create({ data: epData });
  console.log("E0 inséré —", E0.script.length, "caractères");
  await db.$disconnect();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
