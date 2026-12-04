/**
 * Enrichissement Qalb Salim (23 épisodes courts) + requalification C1/C3/C8/C9 (Alchimie, protagonistes adultes → ados).
 *
 * - Séries A5/A9-A12 : +300-600 chars (dépannage de raté / application datée).
 * - Séries B1-B10 et E1-E8 : +1 scène concrète datable (prénom+âge) + anti-mesure, insérée AU SEIN du script.
 * - C1/C3/C8/C9 : protagonistes transposés en ados 15-17 ans, structure/techniques/versets intacts, volume ±5%.
 * - search recalculé : (title + ' ' + script).toLowerCase().replace(/<[^>]+>/g,' ').normalize('NFD').replace(/[\u0300-\u036f]/g,' ')
 * - Idempotent : chaque épisode porte un marqueur unique ; re-run = 0 écriture.
 * - `--dry` : calcule et affiche sans écrire.
 */
import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();

// ---------- helpers ----------
const buildSearch = (title: string, script: string) =>
  (title + " " + script).toLowerCase().replace(/<[^>]+>/g, " ").normalize("NFD").replace(/[\u0300-\u036f]/g, " ");

/** Pliage apostrophes/ellipsis/nbsp pour des ancres robustes ; map pour revenir aux index originaux. */
function foldMap(s: string): { f: string; map: number[] } {
  let f = "";
  const map: number[] = [];
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === "\u2019" || c === "\u2018") { f += "'"; map.push(i); }
    else if (c === "\u2026") { f += "..."; map.push(i, i, i); }
    else if (c === "\u00A0" || c === "\u202F") { f += " "; map.push(i); }
    else { f += c; map.push(i); }
  }
  return { f, map };
}

function locate(hay: string, needle: string): { start: number; end: number; count: number } | null {
  const H = foldMap(hay), N = foldMap(needle);
  let count = 0, first = -1;
  let i = H.f.indexOf(N.f);
  while (i !== -1) {
    if (first === -1) first = i;
    count++;
    i = H.f.indexOf(N.f, i + 1);
  }
  if (first === -1) return null;
  const start = H.map[first];
  const end = H.map[first + N.f.length - 1] + 1;
  return { start, end, count };
}

const CLOSERS = ["</p>", "</blockquote>", "</h4>", "</ol>", "</ul>", "</li>"];

/** Insère un bloc juste après la fermeture du bloc HTML contenant l'ancre. */
function insertAfterBlock(script: string, anchor: string, html: string): string {
  const m = locate(script, anchor);
  if (!m) throw new Error("ancre introuvable : " + anchor.slice(0, 50));
  if (m.count > 1) console.warn("  ⚠ ancre multiple (" + m.count + ") : " + anchor.slice(0, 40));
  let best = -1;
  for (const c of CLOSERS) {
    const idx = script.indexOf(c, m.end);
    if (idx !== -1 && (best === -1 || idx < best)) best = idx;
  }
  if (best === -1) throw new Error("aucun bloc fermant après l'ancre : " + anchor.slice(0, 50));
  const at = best + (script.slice(best).match(/^<\/[a-z0-9]+>/i)?.[0].length ?? 4);
  return script.slice(0, at) + html + script.slice(at);
}

/** Remplace le paragraphe <p>…</p> entier contenant l'ancre. */
function replaceParagraph(script: string, anchor: string, html: string): string {
  const m = locate(script, anchor);
  if (!m) throw new Error("ancre introuvable : " + anchor.slice(0, 50));
  const pStart = script.lastIndexOf("<p>", m.start);
  const pEndRaw = script.indexOf("</p>", m.end);
  if (pStart === -1 || pEndRaw === -1) throw new Error("paragraphe mal borné pour : " + anchor.slice(0, 50));
  return script.slice(0, pStart) + html + script.slice(pEndRaw + 4);
}

/** Remplace une sous-chaîne unique. */
function replaceSub(script: string, find: string, replace: string): string {
  const m = locate(script, find);
  if (!m) throw new Error("sous-chaîne introuvable : " + find.slice(0, 50));
  if (m.count > 1) throw new Error("sous-chaîne multiple (" + m.count + ") : " + find.slice(0, 50));
  return script.slice(0, m.start) + replace + script.slice(m.end);
}

type Op = { anchor: string; html: string };
type RequalOp = { kind: "para"; anchor: string; html: string } | { kind: "sub"; find: string; replace: string };

// ---------- Enrichissements Qalb Salim (23 épisodes) ----------
type Enrich = { code: string; marker: string; ops: Op[] };

const ENRICH: Enrich[] = [
  // ===== A5 — TAWADU' (+ dépannage de raté) =====
  {
    code: "A5",
    marker: "Un dépannage, parce qu'il y en aura",
    ops: [{
      anchor: "elle suffit toujours.",
      html: "<p>Un dépannage, parce qu'il y en aura : jeudi, vous corrigez quelqu'un à voix haute — encore. La faute n'est pas dans le fait d'avoir corrigé ; elle est au moment d'après. Le tawāduʿ se joue là : revenir deux minutes plus tard, à voix basse : « Je vous ai coupé, pardon — donnez-moi votre phrase. » Pas de pavane publique, pas d'autoflagellation : une correction à la même hauteur que la faute. Comptez ces retours à part, sur la colonne d'à côté : c'est la deuxième moitié du compteur — celle qui prouve que la mesure est revenue. Elle descend plus vite que la première ; c'est toujours son signe.</p>",
    }],
  },
  // ===== A9 — MUHASABAH (+ dépannage de raté) =====
  {
    code: "A9",
    marker: "Un dépannage pour la nuit où vous zappez",
    ops: [{
      anchor: "laisse le sommeil passer.",
      html: "<p>Un dépannage pour la nuit où vous zappez — elle viendra : le lendemain, ne rattrapez pas trois jours en un registre. Refaites le cahier du jour manqué, trois lignes, cinq minutes, et notez en marge pourquoi il a sauté — fatigue, dîner, écran. Le registre qui enregistre même ses propres trous est le seul qui tient l'année. Anti-mesure : transformer le cahier du soir en procès du jour manqué — la comptabilité qui se déteste elle-même rouvre le tribunal que la méthode ferme. Trois lignes, puis l'istighfār, puis la lumière coupée. Rien d'autre.</p>",
    }],
  },
  // ===== A10 — ATTACHEMENTS (+ application datée) =====
  {
    code: "A10",
    marker: "Application datée, pour voir le geste",
    ops: [{
      anchor: "celle qui ne fluctue pas.",
      html: "<p>Application datée, pour voir le geste en vrai : vendredi, 16 h 20, Yusuf a senti le serrage monter avant même l'ouverture du marché. Il a dit la duʿā une fois — avant de rouvrir l'onglet, comme convenu — puis il a attendu le temps d'un café avant de consulter. Le chiffre avait bougé ; le serrage, non. « C'est la première fois que j'ai vu la différence entre le marché et moi », m'a-t-il dit à la séance suivante. Le portefeuille fluctue ; celui qui regarde peut tenir la même note. C'est tout l'exercice, et il se joue sur des moments aussi petits que celui-là — le café, l'onglet fermé, la respiration qui redescend d'elle-même.</p>",
    }],
  },
  // ===== A11 — PARDON (+ dépannage de raté) =====
  {
    code: "A11",
    marker: "Un dépannage, car le dossier rouvrira",
    ops: [{
      anchor: "depuis des années.",
      html: "<p>Un dépannage, car le dossier rouvrira : mardi prochain, un détail — une chanson, une odeur, une liste de contacts qui défile — et vous voilà de nuit, scène par scène. Ce n'est pas une rechute : c'est le dossier qui demande une deuxième passe — le geste le prévoit. Reprenez-le une fois, identique : le nom, en silence, puis la duʿā. Anti-mesure : croire qu'un pardon qui rouvre est un pardon raté — les valises lourdes se posent en plusieurs fois ; ce qui compte n'est pas la nuit où ça repart, c'est que vous sachiez désormais pourquoi, et vers quel geste repartir. Le reste est de la route déjà parcourue.</p>",
    }],
  },
  // ===== A12 — CŒUR SAIN (+ exemple du test des trois mois) =====
  {
    code: "A12",
    marker: "Un exemple de ce test, pour vous donner envie",
    ops: [{
      anchor: "est votre progrès réel.",
      html: "<p>Un exemple de ce test, pour vous donner envie : un frère de la promotion précédente a relu son premier cahier en octobre — trois mois après. Première page du premier soir : « j'en peux plus, je dors mal, je viens ici parce qu'on m'a poussé ». Page du dernier soir : trois lignes, posées, avec un nom réparable à la fin. Il m'a dit : « Je pensais que rien n'avait bougé — l'écriture, elle, a voté contre. » C'est ça, la distance entre les deux écritures : elle ne se sent pas de l'intérieur, elle se lit. Votre premier cahier est déjà en train de devenir ce témoignage-là.</p>",
    }],
  },
  // ===== B1 — SCROLL (+ 2e scène Maryam + anti-mesure) =====
  {
    code: "B1",
    marker: "Deuxième scène, parce qu'il n'y a pas qu'une façon",
    ops: [
      {
        anchor: "passée comme spectateur",
        html: "<p>Deuxième scène, parce qu'il n'y a pas qu'une façon de disparaître : lundi, 21 h 40, Maryam, 14 ans, a ouvert une vidéo « pour se détendre » après les devoirs. Elle s'est surprise à la fin — pas de la vidéo : d'elle-même, debout au milieu de sa chambre, le téléphone en main, sans savoir depuis combien de minutes elle était debout. Ce qu'elle m'a décrit ensuite est exact : « Ce n'est pas l'écran qui fait mal. C'est le blanc autour. » Son test a été différent de celui de Wassim : téléphone dans le tiroir de la cuisine — pas le salon, le TIROIR, fermé — et le temps noté sur l'ardoise du frigo. Premier soir : 47 minutes de scroll avant de s'apercevoir. Dimanche : 11. Le tiroir n'a pas changé son caractère ; il a arrêté de négocier à sa place.</p>",
      },
      {
        anchor: "chaque fois qu'on s'aperçoit.",
        html: "<p>Anti-mesure : passer la semaine à supprimer toutes les applications pour « être propre » — la privation totale casse le compteur : on ne compte pas ce qui n'existe plus. Le compte des retours se fait sur un téléphone qui reste là, comme un gouvernail se vérifie sur un bateau qui navigue. Tu comptes tes retours, pas tes interdits.</p>",
      },
    ],
  },
  // ===== B2 — STRESS CONTRÔLE (+ 2e scène Ilyes + anti-mesure) =====
  {
    code: "B2",
    marker: "Autre scène, autre forme du même prix",
    ops: [
      {
        anchor: "pour un examen qui ne compte pas.",
        html: "<p>Autre scène, autre forme du même prix : jeudi, 20 h 15, Ilyes, 15 ans, avait révisé trois heures pour le contrôle de sciences. À 22 h, il relisait le chapitre une quatrième fois — pas pour apprendre : pour ne pas sentir. Je lui ai demandé de nommer ce qu'il révisait vraiment. Silence, puis : « peur de décevoir mon père ». Le contrôle, il le savait depuis mardi. Le père, lui, ne figurait sur aucun chapitre — et c'est lui qui tournait dans la chambre à 22 h, qui montait avec le café du matin, qui s'asseyait à la place du ventre pendant l'épreuve. Les deux examens ne portent pas le même nom. Le deuxième n'est jamais affiché sur l'emploi du temps, et il coûte les nuits entières. Sa moyenne n'a pas bougé d'un dixième cette semaine-là — seules les nuits ont raccourci.</p>",
      },
      {
        anchor: "du poids que tu portes gratuitement.",
        html: "<p>Anti-mesure : réviser jusqu'à l'heure du sommeil « pour être sûr » — la colonne de gauche se ferme aussi. Ta part s'arrête à une heure que TU choisis, pas à l'heure où la peur tombe de fatigue. Passée cette heure, tu n'es plus en train de réviser le chapitre : tu révises la panique — et la panique, elle, n'a jamais été notée.</p>",
      },
    ],
  },
  // ===== B3 — RAGE (+ 2e flash Yassine + anti-mesure) =====
  {
    code: "B3",
    marker: "Deuxième flash, hors serveur",
    ops: [
      {
        anchor: "c'est toi qui signes.",
        html: "<p>Deuxième flash, hors serveur, parce que la rage ne connaît pas les écrans : samedi, 19 h 07, Yassine a perdu le dernier mot contre sa grande sœur à table. Mains chaudes, chaise qui recule. Il s'est assis — la règle, même à table, surtout à table — et il a compté dix expirations sans parler. Ce qu'il a découvert en comptant n'était pas prévu au protocole : la phrase qu'il préparait n'était pas pour sa sœur. Elle était pour la game de la veille, encore rangée dans la poitrine. La rage fait des reports de charge : elle te fait payer à table ce qu'un serveur t'a facturé la veille. Dix expirations, et la facture est repartie chez son vrai destinataire — la sœur n'a jamais eu à la lire.</p>",
      },
      {
        anchor: "une seconde qui s'entraîne.",
        html: "<p>Anti-mesure : compter en attendant de riposter. Le compte n'est pas une pause dans l'attaque — c'est le coupe-circuit. Si tu comptes en préparant ta phrase, tu n'as pas quitté la partie : tu as juste rechargé. Assis vraiment, expirations réelles, mâchoire desserrée — puis la décision. Même si la décision, ce soir-là, reste le silence : le silence aussi est une décision, et la seule qui ne se signe pas.</p>",
      },
    ],
  },
  // ===== B4 — COMPARAISON (+ saison du dimanche + anti-mesure) =====
  {
    code: "B4",
    marker: "La comparaison a une saison",
    ops: [
      {
        anchor: "quinze secondes d'effacement.",
        html: "<p>La comparaison a une saison, en plus d'un instant : dimanche soir, la veille de la reprise. Inès l'a vérifiée deux dimanches de suite : les stories du dimanche soir sont les plus lourdes — tout le monde publie ses meilleurs restes de semaine au moment où toi tu prépares ton cartable. Elle a testé un dimanche inversé : les cinq lignes de la liste AVANT d'ouvrir l'application, pas après. Même téléphone, même dimanche, même cousin. La story n'a plus eu la même taille. Ce n'était pas la story qui avait grossi le premier dimanche — c'était son regard, changé d'échelle en la regardant les mains vides, depuis une chambre passée au noir sans préavis. Le troisième dimanche, elle a carrément inversé l'ordre du soir : cartable, liste, application — et si l'application venait, elle venait en visiteuse, plus en propriétaire.</p>",
      },
      {
        anchor: "retour à la liste.",
        html: "<p>Anti-mesure : la liste écrite pendant la story — c'est une défaite déguisée en exercice. La reconnaissance se fait à froid, hors du champ de l'autre : tu redresses la visée d'abord, tu regardes ensuite. Jamais l'inverse. Écrite dans la brûlure, la liste ne fait que contester la brûlure ; écrite avant, elle éteint.</p>",
      },
    ],
  },
  // ===== B5 — ORGUEIL (+ version scolaire + anti-mesure) =====
  {
    code: "B5",
    marker: "L'exercice a une version scolaire",
    ops: [
      {
        anchor: "lui le premier.",
        html: "<p>L'exercice a une version scolaire, la plus difficile : mardi, 10 h 25, Bilal a levé la main pour la question qu'il savait — et le prof a donné la parole à un autre. Le premier réflexe intérieur : la remarque qui désigne l'erreur du camarade, prête à sortir, « pour rétablir l'équilibre ». Il l'a tenue. Trente-trois « Subhanallahi wa bihamdihi » sous la table, sur les doigts, invisibles. À la sortie, il s'est approché du camarade : « explique-moi le 3a, j'ai eu un doute » — une phrase exacte, à hauteur d'élève, sans podium. Et le doute était vrai. Voilà la mesure : savoir, et se passer du spectacle de le prouver. Le couloir de 10 h 25 ne l'a pas su — c'est exactement pour ça que ça compte.</p>",
      },
      {
        anchor: "Demain, il sera plus petit.",
        html: "<p>Anti-mesure : proposer d'expliquer « pour aider » quand tu veux seulement être vu — la salle de spectateurs a une odeur que les couloirs connaissent bien. L'exercice du soir se fait sans témoin ; l'explication se propose quand on te la demande, ou au camarade qui lève la main et n'ose pas. La différence entre les deux, tu la sens dans la gorge : c'est la démangeaison.</p>",
      },
    ],
  },
  // ===== B6 — LIKES/MASQUE (+ réussite Maya + anti-mesure) =====
  {
    code: "B6",
    marker: "La mission a déjà une première réussite",
    ops: [
      {
        anchor: "elle tient dans une ligne.",
        html: "<p>La mission a déjà une première réussite dans le groupe : mercredi dernier, Maya, 15 ans, a refait la fiche de révision d'une camarade malade — envoyée sans signature, « comme si c'était le prof qui l'avait retapée ». Trois jours sans indice, sans story, sans même le dire à sa mère. Le jeudi suivant, la camarade a montré la fiche à la moitié de la classe : « je sais pas qui me l'a envoyée, mais c'est elle qui m'a sauvée ». Maya m'a décrit le point exact du muscle : « Le plus dur n'a pas été de le faire. C'est de tenir le vendredi midi, quand elle parlait de la fiche devant moi — la phrase était prête, là, dans ma gorge : c'est moi. Je l'ai avalée avec le pain. » La démangeaison, elle l'a notée : 8 sur 10 à midi, 3 sur 10 le soir. Elle descend — c'est le thermomètre qui marche.</p>",
      },
      {
        anchor: "semaine après semaine.",
        html: "<p>Anti-mesure : l'action invisible filmée « pour toi » — la caméra change l'adresse, même éteinte, même jamais publiée. Si tu as besoin de la preuve pour y croire, le geste n'est pas encore parti à la bonne adresse : reprends-le plus petit, mais sans témoin. Plus petit et invisible vaut toujours mieux que plus grand et filmé.</p>",
      },
    ],
  },
  // ===== B7 — 200 ONGLETS (+ réussite Assia + anti-mesure) =====
  {
    code: "B7",
    marker: "Une réussite du groupe, pour te donner la texture",
    ops: [
      {
        anchor: "et c'est leur magie.",
        html: "<p>Une réussite du groupe, pour te donner la texture exacte : lundi, 22 h 05, Assia, 15 ans, a fait les trois minutes sur la plante du salon — le ficus, celui que personne ne regarde jamais. Elle m'a raconté le chargement : les quinze premières secondes, elle pensait à sa disserte. À la trentième, elle a vu la couleur du bord des feuilles — « vert plus foncé au milieu, et une qui jaunit, je ne l'avais jamais vue ». À la deuxième minute, la question est arrivée toute seule : « qui a fait que ça pousse tout seul ? ». Elle n'a pas eu de réponse — c'est le but : la question reste ouverte, et c'est elle qui chauffe. Le lendemain, elle a refait trois minutes sans que personne le lui demande. Son mot de retour, dans le cahier : « lourde, mais calme ».</p>",
      },
      {
        anchor: "la texture du retour.",
        html: "<p>Anti-mesure : chronométrer les trois minutes sur le téléphone — l'outil qui disperse devient l'horloge du tafakkur, et tu passes les trois minutes à attendre l'alarme au lieu de regarder. Une bougie, une horloge à aiguilles, ou ton souffle : trois minutes, ça se sent de l'intérieur. Le jour où tu perds la notion du temps pendant les trois minutes, tu as trouvé le vrai chronomètre.</p>",
      },
    ],
  },
  // ===== B8 — WIFI DU CŒUR (+ relevé Wassim + anti-mesure) =====
  {
    code: "B8",
    marker: "Le programme a déjà tourné dans le groupe",
    ops: [
      {
        anchor: "surtout d'une soirée nulle.",
        html: "<p>Le programme a déjà tourné dans le groupe : Wassim — celui de la première soirée — l'a fait pendant une semaine de contrôles, celle où on en a le moins envie et où ça marche le mieux. Son relevé : lundi, « serré » ; mercredi, « moyen » ; vendredi, après les trois comptages sur les doigts avant de dormir, un mot qu'il n'avait jamais écrit dans le cahier : « calme ». Ce qui l'a convaincu n'est pas le mot : c'est le délai. Le son du silence d'après a mis quatre soirs à descendre d'un cran — comme une barre qui remonte sans wifi. Il a mis le programme en rappel récurrent, 22 h 15 : « c'est le seul rappel qui ne me coupe pas pendant la game », m'a-t-il dit. La barre ne monte pas par envie ; elle monte par répétition — c'est pour ça qu'elle est fiable.</p>",
      },
      {
        anchor: "les barres : elles montent.",
        html: "<p>Anti-mesure : faire le programme comme on fait une mise à jour — vite, pour que ce soit fait. Les chiffres avalés à toute vitesse remplissent la langue et laissent le cœur hors du coup : si tu finis en quarante secondes, tu as fait la version démo de l'exercice, celle qui n'installe rien. La vitesse n'est pas la barre ; la régularité l'est — et elle se voit au son du silence, pas au nombre de soirées cochées.</p>",
      },
    ],
  },
  // ===== B9 — COMPTES DU SOIR (+ replay à l'œuvre Zakaria, différencié de A9 + anti-mesure) =====
  {
    code: "B9",
    marker: "Deuxième cas, pour montrer le replay à l'œuvre",
    ops: [
      {
        anchor: "la partie la plus importante — ta journée.",
        html: "<p>Deuxième cas, pour montrer le replay à l'œuvre sur une journée entière, pas sur une game : Zakaria, 16 ans, du même groupe, a adopté le cahier en version « VOD de la journée ». Sa méthode de gamer, transposée mot pour mot : il regarde la journée UNE fois, à froid, comme un replay — jamais à chaud, en pleine partie. Deux questions, les mêmes qu'avant de queue : « où j'ai perdu le point ? » et « qu'est-ce que je garde pour la prochaine ? ». Lundi, son replay a donné : point perdu à 12 h 40 — la réponse sèche à la question de la prof, prise de vitesse, pas une décision ; à garder pour la prochaine : dix secondes de silence avant de répondre, même en sachant. Trois lignes, la partie est close, la file avance. Son mot à lui : « Le replay qu'on refait trois fois, ce n'est plus un replay — c'est un spectateur qui bloque la file d'attente. » Une vue, une analyse, next game.</p>",
      },
      {
        anchor: "plus tôt dans la soirée.",
        html: "<p>Anti-mesure : le replay du replay — relire le cahier de la veille au lit pour vérifier que la réparation a bien été cochée. Le registre se lit une fois, le soir, quand il est complet. La nuit, elle, n'a pas droit au VOD : c'est toute la différence avec le film du plafond, qui, lui, diffuse en continu.</p>",
      },
    ],
  },
  // ===== B10 — PARDON SANS EXCUSE (+ saison complète Lina + anti-mesure) =====
  {
    code: "B10",
    marker: "Le geste a déjà une première saison complète",
    ops: [
      {
        anchor: "sur du sol qui ne tremble plus.",
        html: "<p>Le geste a déjà une première saison complète dans le groupe : Lina — oui, celle des stories — a porté un dossier lourd : une amie de longue date qui a répété son secret devant toute la classe, en octobre, sans jamais présenter d'excuses. Elles sont dans le même établissement, elles croisent les mêmes couloirs. Trois soirs : le nom une fois, en silence, la duʿā trois fois. Ce qu'elle a noté n'était pas la paix tout de suite : premier soir, « lourde » ; deuxième, « pareil » ; troisième, en pleine récré, quand la voix de l'autre a traversé la cour, elle a remarqué ses mains — libres. « Le nom m'a fait le même effet qu'avant. Mais il n'a plus rien attrapé. » Le dossier n'était pas clos ; il ne pesait plus dans les mains qui font la journée.</p>",
      },
      {
        anchor: "tu as fermé le tribunal.",
        html: "<p>Anti-mesure : pardonner à voix haute, devant le groupe, pour que ça se sache — l'annonce reconstitue l'audience du tribunal et te remet le dossier entre les mains, avec un micro cette fois. Le geste de cette semaine est silencieux. Si un jour la relation se répare, elle se réparera à deux, jamais en public d'abord.</p>",
      },
    ],
  },
  // ===== E1 — LAMPE (+ scène Sami + jeu + attention) =====
  {
    code: "E1",
    marker: "Un soir d'hiver, mardi, 19 h 30",
    ops: [
      {
        anchor: "dans mon cœur.",
        html: "<p>Un soir d'hiver, mardi, 19 h 30, la lampe de Sami, sept ans, avait bien baissé : il a tapé son petit frère sans réfléchir, il a oublié le salam à mamie au téléphone, et il a rangé les couverts dans le mauvais tiroir « exprès ». Le soir, sous la couverture, maman a posé la question du soir : « Elle est où, ta lampe, ce soir ? » Sami a réfléchi très fort, la main posée sur la poitrine. Puis il a dit : « Elle est petite. Mais elle est encore là — je la sens. » Alors maman a ouvert l'interrupteur du soir : ensemble, une fois, la duʿā de la lumière, les yeux fermés très serrés. Sami l'a répétée trois fois, en chuchotant pour ne pas réveiller la lampe. Le lendemain matin, premier levé de la maison, il a posé les bols sur la table tout seul, sans qu'on le demande. La lampe s'était rechargée pendant la nuit — pas avec des piles : avec les mots qui la rallument. À table, le petit frère a demandé pourquoi Sami souriait dans son bol de lait. Réponse : « c'est entre ma lampe et moi. »</p>",
      },
      {
        anchor: "elle éclaire.",
        html: "<p>Et le jeu a une façon de bien commencer : le premier jour, c'est TOI qui dis « Lampe ? » au parent, pas l'inverse. Tu montres comment ça marche : un « Subhanallah » bien fort, la main sur le cœur, les grands yeux ouverts pour vérifier si ça chauffe. Le deuxième jour, le parent prend le relais — attention, le parent adore ce jeu, il en abusera. Le troisième jour, tu attraperas mamie au téléphone, le voisin, peut-être le chat. Plus il y a de gens qui jouent, plus la maison est éclairée — et dans une maison éclairée, la lampe ne baisse presque plus.</p><p>Attention : si un jour tu oublies ta lampe toute la journée, pas de chagrin — la lampe n'est jamais cassée, elle est juste basse. Un seul « Subhanallah », même tout petit, et elle remonte d'un cran. C'est son secret : elle ne réclame jamais. Elle attend.</p>",
      },
    ],
  },
  // ===== E2 — RAINETTE (+ scène Aya + lanterne) =====
  {
    code: "E2",
    marker: "Jeudi, 18 h 05, la Rainette a fait",
    ops: [{
      anchor: "c'est trop lumineux pour elle.",
      html: "<p>Jeudi, 18 h 05, la Rainette a fait son plus beau travail chez Aya, huit ans. En une heure, elle lui a fait oublier trois choses : le merci du gâteau de la voisine, le pardon après la bousculade avec le cousin, et le « Bismillah » avant le dessert. Personne ne l'a vue entrer — c'est ça, son talent : elle passe par les portes qui n'existent pas. Le soir, au bain, Aya racontait sa journée à papa. Arrivée à la voisine, elle s'est arrêtée net : « Attends… j'ai oublié de dire merci ! » Papa a souri : « Tu viens de la voir, la Rainette ? » Et Aya a fait le plus grand sourire de la semaine — le genre de sourire qu'on a quand on attrape la bête au vol : « Subhanallah ! » dit très fort, deux fois. La Rainette, qui déteste les lumières soudaines, est sortie par la même porte invisible, toute ratatinée. Le lendemain, Aya a prévenu la voisine elle-même : « merci pour le gâteau d'hier » — et la voisine a répondu que les mercis en retard sont ses préférés, parce qu'ils ont eu le temps de grossir. La Rainette déteste ce genre de phrases.</p><p>Le soir, la famille d'Aya a inventé la lanterne de la maison : chaque fois que quelqu'un dit un dhikr, il a le droit de crier « lumière ! » — et tous les « lumière ! » de la journée se comptent au dîner, sur les doigts. Ce soir-là : onze. Papa a eu le record avec quatre, dont un pour avoir pensé à remercier la pluie d'avoir arrêté la perceuse du voisin. La Rainette n'est pas revenue de la soirée. Elle n'aime pas les maisons bien éclairées — et quand une maison apprend à compter ses lumières, elle devient pour elle la plus dangereuse du quartier.</p>",
    }],
  },
  // ===== E3 — PARAPLUIE (+ scène Sara + règle du jeu) =====
  {
    code: "E3",
    marker: "La semaine passée, mercredi soir",
    ops: [
      {
        anchor: "le gros parapluie, Allah le tient.",
        html: "<p>La semaine passée, mercredi soir, c'est Sara, sept ans, qui a testé le parapluie. Son inquiétude à elle : la lecture à voix haute du jeudi, et surtout la voix qui tremble devant les autres. Elle l'a dessinée sous le grand parapluie : un petit nuage avec des yeux inquiets. Papa a dessiné la sienne — la voiture qui fait un drôle de bruit depuis lundi — et grand-mère la sienne : son rendez-vous du médecin. Trois inquiétudes sous le même parapluie, une seule phrase, trois fois, tous ensemble : « Hasbunallahu wa ni'mal wakil. » Sara a plié la feuille en deux, bien serré, et l'a posée dans le tiroir de l'entrée : « elles dorment ici ». Le lendemain, elle a lu son texte devant la classe — la voix a tremblé au début, puis elle a lu jusqu'au bout, et le maître a dit « très bien ». Le soir, elle a ouvert le tiroir très doucement, comme on ouvre la porte d'une chambre où quelqu'un dort : le nuage dormait toujours, avec le sourire que Sara lui avait dessiné avant de fermer — « comme ça, il fera de beaux rêves ». Et elle, elle avait dormi aussi.</p>",
      },
      {
        anchor: "tenu par Allah.",
        html: "<p>Attention, une règle du jeu : le parapluie ne sert pas à oublier ta part. Tu bosses ta lecture, tu ranges ta chambre — TOI, tu marches. Le parapluie, c'est pour ce qui est au-dessus de ta tête : la note, la pluie, le bruit de la voiture. Ça, personne ne le porte à ta place. C'est justement pour ça qu'Allah le tient — et que toi, tu as les deux mains libres pour sauter les flaques.</p>",
      },
    ],
  },
  // ===== E4 — VOLCAN (+ scène Nour + attention) =====
  {
    code: "E4",
    marker: "Vendredi, 17 h 45, le volcan de Nour",
    ops: [
      {
        anchor: "diable qui pousse au mal.",
        html: "<p>Vendredi, 17 h 45, le volcan de Nour, dix ans, a failli érupter pour de vrai : son petit frère a renversé son carton de dessins — le grand, celui du concours. Chaud aux joues, poings serrés, et le mot énorme a commencé à monter. Alors Nour a fait trois choses, très vite : elle s'est assise sur l'escalier — premier réflexe du vieux secret —, elle a dit la petite phrase qui chasse le diable, et elle est allée passer ses mains sous l'eau froide de la cuisine. Son frère, qui s'attendait au tonnerre, a attendu le tonnerre. Il n'est pas venu. Nour est revenue les joues refroidies, elle a regardé son frère, elle a dit : « tu me dois un carton droit ». Et le soir, au volcanomètre, elle a donné sa note : « sept pour la montée, zéro pour l'éruption ». Grand-mère a applaudi des deux mains : première fois que le volcan de Nour s'asseyait tout seul, sans qu'on le lui demande. Et le lendemain, c'est le petit frère qui a crié « assieds-toi ! » quand Nour a failli gronder pour un puzzle — la règle de la maison marche dans les deux sens.</p>",
      },
      {
        anchor: "le premier arrivé à rester assis a gagné.",
        html: "<p>Attention : s'asseoir ne veut pas dire laisser tout casser sans rien dire. On se calme d'abord — le volcan s'assoit — et ensuite, avec les mots, on répare : le carton redressé, l'excuse, l'aide pour ranger. L'eau refroidit la lave ; les mots réparent après. Et si le volcan érupte quand même ? Pas de drame : on ramasse la lave ensemble, le soir, et le volcanomètre note juste un chiffre de plus. Personne n'est noté — le chiffre non plus.</p>",
      },
    ],
  },
  // ===== E5 — TRÉSOR (+ scène Maïssa + attention) =====
  {
    code: "E5",
    marker: "Dimanche, 20 h 10, le coffre de Maïssa",
    ops: [
      {
        anchor: "à Te remercier.",
        html: "<p>Dimanche, 20 h 10, le coffre de Maïssa, neuf ans, a vécu une histoire étonnante. La journée avait commencé par une vraie catastrophe : le pantalon des habits de fête déchiré, le matin même du grand repas de famille. Toute la matinée, le voleur du « oui, mais » a travaillé dans sa tête : « oui, on va chez mamie, mais mon pantalon est fichu… », « oui, on m'a prêté un pantalon, mais il est gris… ». À midi, maman a repris le pantalon avec un fil doré — oui, doré : c'était le seul fil de sa boîte à couture. Le soir, aux trois pièces du dîner, Maïssa a dit : « Merci pour le fil doré de maman — maintenant mon pantalon est le seul pantalon doré de toute la famille, peut-être du quartier. » La pièce de cette gratitude-là a fait un bruit très fort en tombant dans le coffre — un bruit de cloche. Le voleur, lui, est reparti les mains vides : il avait passé la journée à voler, et il n'a même pas vu le trésor pousser juste à côté de lui. Et le pantalon doré, la semaine suivante, a eu droit à sa propre légende : mamie l'a montré à trois personnes en disant « c'est le pantalon que la vie a réparé ». Personne n'a compris. Maïssa, si.</p>",
      },
      {
        anchor: "mais elle marche.",
        html: "<p>Attention : les trois pièces du dîner ne sont pas un concours de drôle. Une pièce, c'est précis ou c'est rien — mais il y a toujours une précise quelque part, même dans la journée la plus plate : le bruit de la bouilloire, la chaussette qui fait la rigolade, la pluie sur la vitre du bus. Le coffre accepte les petites pièces. C'est lui qui les fait grossir.</p>",
      },
    ],
  },
  // ===== E6 — FOURMI (+ cas de coq intérieur Adam + attention) =====
  {
    code: "E6",
    marker: "Un autre cas de coq",
    ops: [
      {
        anchor: "comme la fourmi.",
        html: "<p>Un autre cas de coq, pour bien reconnaître le chant : chez Adam, dix ans, le chant est intérieur. Il ne crie pas fort — il refait les exercices trois fois devant les copains « pour montrer », il raconte ses notes avec le volume du haut-parleur, et quand quelqu'un ne comprend pas, il soupire bien fort, exprès. Un jour, son oncle — le vrai fort de la famille, celui qui porte les cartons de déménagement deux par deux — a rangé toute une bibliothèque en silence, une après-midi entière, sans une seule annonce. Adam a demandé : « tu n'as pas envie de montrer que tu es fort ? » L'oncle a répondu : « la fourmi porte sa miette, elle la met au nid — elle ne l'expose pas au trottoir. Ce qu'on expose, on le dépense ; ce qu'on construit en silence, ça reste debout. » Adam a testé la semaine des fourmis : les exercices faits une fois, bien faits, sans re-monstration, sans soupir. Le samedi, c'est lui qu'on est venu chercher pour expliquer — parce que sa tour, elle, tenait debout toute seule.</p>",
      },
      {
        anchor: "la plus dure et la plus amusante du jeu.",
        html: "<p>Attention : petit ne veut pas dire invisible. La fourmi n'est pas une souris qui se cache de peur — elle travaille au grand jour, elle ne fait juste pas d'annonces. Tu as le droit d'être vu : c'est l'applaudissement que tu réclames qui gonfle la démarche. Fais, et laisse les autres remarquer — ou pas : la fourmi, elle, a déjà mis la miette au nid.</p>",
      },
    ],
  },
  // ===== E7 — CADEAU (+ cadeau de nuit du quartier + attention) =====
  {
    code: "E7",
    marker: "Un vrai cadeau de nuit est arrivé",
    ops: [
      {
        anchor: "tout le cadeau change d'adresse.",
        html: "<p>Un vrai cadeau de nuit est arrivé le mois passé dans la rue de Salma. Une famille venait d'emménager, les cartons partout, le frigo presque vide — et lundi matin, devant leur porte : un sac. Des céréales, du pain, des oranges pesées juste comme il faut, et — détail que personne n'a su expliquer — une paire de chaussettes d'enfant, pile à la taille du petit de la famille. Le petit a posé LA question de l'histoire : « mais comment il connaît ma taille, le cadeau de la nuit ? ». Personne n'a su répondre. C'est là qu'on reconnaît les cadeaux de nuit : ils sont précis d'une précision qu'on ne trouve que chez quelqu'un qui regarde les gens depuis longtemps, sans jamais se montrer. Le petit a voulu remercier tout le village, maison par maison. Son père l'a arrêté doucement : « garde-le pour lui : remercie en secret, à ton tour. C'est comme ça que le cadeau continue de marcher la nuit. » Et le mois d'après, la famille du sac a laissé devant sa propre porte un paquet sans nom — les cadeaux de nuit, ça s'apprend en une seule fois, comme la marche.</p>",
      },
      {
        anchor: "ne pas être reconnu.",
        html: "<p>Attention : le jeu du dimanche soir ne sert pas à deviner qui a fait quoi — deviner, c'est casser le cadenas. On lit, on sourit, on range les papiers, et on ne sait plus. Le secret du cadeau continue de vivre parce que personne ne l'a ouvert : c'est toute sa force, et c'est tout son prix. Et si tu reconnais l'écriture d'un papier, tu ne dis rien — tu regardes le plafond, très haut, très loin.</p>",
      },
    ],
  },
  // ===== E8 — CAILLOUX (+ soirée famille d'Anas + attention) =====
  {
    code: "E8",
    marker: "Le jeu des cailloux a été joué pour de vrai",
    ops: [
      {
        anchor: "pardonne-moi.",
        html: "<p>Le jeu des cailloux a été joué pour de vrai dans la famille d'Anas, mardi soir, 19 h 20. Grand-père a écrit le sien : le copain de chantier qui a disparu avec ses outils, il y a trente ans — un caillou vieux comme le monde. Maman a écrit le sien, sans le montrer. Anas a écrit le sien, le plus lourd : « la phrase de Yanis devant tous, à la récré ». Froissage général, match de poubelle — trois lancers pour le grand-père, parce qu'un caillou de trente ans est lourd, très lourd. Et le soir même, la chose étonnante : Anas a couru. Pas une image pour faire joli — dehors, avec le ballon, jusqu'à l'appel du dîner, sans vérifier ses poches une seule fois. Grand-père, lui, a marché plus droit qu'avant. Le caillou de Yanis est revenu le jeudi — assis côte à côte à la cantine, Anas a senti la poche se remplir. Alors il a refait le geste, tout seul dans sa tête : froissé, jeté. Grand-mère, qui regardait depuis le canapé, a dit la phrase de la soirée : « on dirait que la maison a perdu du poids ». Et le vendredi, Yanis a demandé à Anas s'il voulait jouer après l'école. Anas a dit oui — ses poches étaient trop légères pour dire non.</p>",
      },
      {
        anchor: "à chaque lancer.",
        html: "<p>Attention : poser le caillou ne veut pas dire donner la main du copain qui frappe. Il y a des cailloux qu'on pose ET un adulte qu'on prévient — les deux voyages se font ensemble, jamais l'un sans l'autre. Pardonner, c'est lâcher le poids. Se protéger, c'est autre chose — et c'est permis, même recommandé, même pour les gardiens de lampe. Les deux voyages se font le même soir, dans la même voiture : le caillou à la poubelle, la parole à l'adulte.</p>",
      },
    ],
  },
];

// ---------- Requalification Alchimie C1/C3/C8/C9 ----------
type Requal = { code: string; marker: string; ops: RequalOp[] };

const REQUAL: Requal[] = [
  {
    code: "C1",
    marker: "Nadia a seize ans",
    ops: [
      {
        kind: "para",
        anchor: "Nadia a trente-quatre ans",
        html: "<p>Nadia a seize ans. Mardi, 18h52, le fond du bus 27, casque sur les oreilles mais rien dedans, les lampadaires qui commencent à se réfléchir sur la vitre. Sa grande sœur, plus tôt, a demandé comment elle allait. « Ça va. » Son père, à midi au téléphone : « Ça va. » Le surveillant du lycée, la CPE venue parler orientation, la maman de son amie Léa : « Ça va. » Six ans qu'elle répond ça — depuis le CM2, en fait. Ce soir-là, appuyée contre la vitre, elle essaie une chose simple : nommer ce qu'elle ressent, là, maintenant. Et elle ne trouve rien. Pas le vide — le muet. Elle sent le poids dans la gorge, la fatigue posée sur les épaules, quelque chose qui travaille en dessous, mais pas un mot. Elle attend trois arrêts, les mains sur le sac. Puis elle pleure, sans savoir pourquoi.</p>",
      },
      { kind: "sub", find: "dans cette voiture", replace: "dans ce bus" },
      { kind: "sub", find: "la dureté de ta voix avec les enfants", replace: "la dureté de ta voix avec ta petite sœur" },
      { kind: "sub", find: "reprend sa taille d'homme", replace: "reprend sa vraie taille" },
      { kind: "sub", find: "après l'appel de mon frère", replace: "après la dispute avec ma grande sœur" },
      { kind: "sub", find: "avant la réunion de neuf heures", replace: "avant le contrôle de neuf heures" },
    ],
  },
  {
    code: "C3",
    marker: "Karim a seize ans",
    ops: [
      {
        kind: "para",
        anchor: "Karim a trente-huit ans",
        html: "<p>Karim a seize ans, un petit frère de cinq ans, et un prof de maths qui dit « il faudrait vous y mettre » sans jamais finir ses phrases. Ce jour-là : l'interro surprise qui dérape à 14h, le bus bloqué devant le lycée, l'entraînement de natation raté — arrivé après la séance, encore en maillot sous la veste — et la place du salon prise par le grand frère et ses devoirs. Il n'a dit « je suis en colère » à personne — il ne l'a même pas pensé. Mais la porte du salon a claqué si fort que son petit frère a demandé si c'était le tonnerre. Les clés ont fini sur la table avec un bruit de verdict. Et Karim, dans la cuisine, a remarqué ses mains : chaudes, raides, comme s'il tenait quelque chose qu'il n'avait pas.</p>",
      },
      {
        kind: "para",
        anchor: "Le geste concret, Karim l'a appris",
        html: "<p>Le geste concret, Karim l'a appris trois semaines après la porte claquée : à la chaleur des mains, il sort de la pièce sans un mot, eau froide trente secondes sur les poignets, et à voix basse la phrase : « Je suis en colère à cause de… ». Surprise, chaque fois : la première cause n'était presque jamais la vraie. Le prof, le bus, la place prise — en dessous, la vraie phrase du soir où son petit frère a demandé si c'était le tonnerre : « j'ai peur d'être le grand frère qui fait peur ».</p>",
      },
    ],
  },
  {
    code: "C8",
    marker: "Idris a dix-sept ans",
    ops: [
      {
        kind: "para",
        anchor: "Idris a quarante-trois ans",
        html: "<p>Idris a dix-sept ans. Depuis mars, il répond « bof, rien de spécial » à tout. Son petit frère de neuf ans lui a montré un dessin en janvier — il a regardé le dessin, il a vu le dessin, il n'a rien senti. Le match de samedi ? Vu. Les soirées de fin de Ramadan ? Présent. Les prières ? Tenues, même à l'heure. Les notes ? Correctes, jamais ouvertes avec le cœur. Tout fonctionne en surface, et en dessous : la vitre. Il a fini par croire qu'il était devenu froid, que son cœur avait séché. C'est faux, et c'est important qu'on le dise précisément : la brume a sa propre logique.</p>",
      },
      {
        kind: "para",
        anchor: "Le cadre, maintenant, une seule fois et sans détour",
        html: "<p>Le cadre, maintenant, une seule fois et sans détour : si le brouillard dure des semaines, si plus rien ne fait de différence depuis longtemps, prends rendez-vous avec un médecin — et dis-le ce soir à tes parents ou à un adulte de confiance, qui poseront le rendez-vous avec toi. Ça porte un nom, ça se soigne, et aller se soigner ne trahit pas la foi : c'est exactement ce qu'elle ordonne quand le corps est atteint. La pratique qui suit accompagne un suivi — elle ne le remplace jamais.</p>",
      },
    ],
  },
  {
    code: "C9",
    marker: "Khadija a seize ans",
    ops: [
      { kind: "sub", find: "celle des réunions, des résultats", replace: "celle des contrôles, des résultats" },
      {
        kind: "para",
        anchor: "Khadija a cinquante-deux ans",
        html: "<p>Khadija a seize ans. Son grand frère a dix-neuf ans, il est rentré tard, il ne répond pas depuis 22h — lui qui répond toujours, même de la salle d'attente du garage. Elle connaît la route qu'il prend. Elle connaît surtout les routes qu'il ne prend pas — et c'est là que ça se fabrique : les paliers d'escalier, les croisements, les hôpitaux aux noms inventés. À minuit trente, elle a déjà vécu un accident entier, avec les gens qui sonnent à la porte et le ton de leur voix. À 00h47, le message arrive : « désolé, batterie morte, je rentre ». Elle répond « ok ». Elle ne dormira pas avant une heure et quart.</p>",
      },
      { kind: "sub", find: "on l'appelle être un bon parent", replace: "on l'appelle être une bonne sœur" },
      { kind: "sub", find: "d'un enfant adulte, d'un mari en route", replace: "d'un grand frère rentré tard, d'un ami qui ne répond plus" },
    ],
  },
];

// Volumes d'origine des épisodes C (contrôle ±5%)
const C_ORIGINAL: Record<string, number> = { C1: 4368, C3: 4011, C8: 3751, C9: 4101 };

const DRY = process.argv.includes("--dry");

async function main() {
  const qs = await db.podcastShow.findFirst({ where: { slug: "qalb-salim-podcast" } });
  const alc = await db.podcastShow.findFirst({ where: { slug: { contains: "alchimie" } } });
  if (!qs || !alc) throw new Error("shows introuvables");

  const before: Record<string, number> = {};
  let writes = 0, addedTotal = 0, failures = 0;

  console.log("=== ENRICHISSEMENT QALB SALIM (" + (DRY ? "DRY" : "ÉCRITURE") + ") ===");
  for (const en of ENRICH) {
    const ep = await db.podcastEpisode.findFirst({ where: { showId: qs.id, code: en.code } });
    if (!ep) { console.error("✗ " + en.code + " introuvable"); failures++; continue; }
    before[en.code] = ep.script.length;
    if (ep.script.includes(en.marker)) { console.log("· " + en.code + " déjà appliqué — skip"); continue; }
    try {
      let s = ep.script;
      for (const op of en.ops) s = insertAfterBlock(s, op.anchor, op.html);
      const delta = s.length - ep.script.length;
      console.log((DRY ? "◇ " : "✓ ") + en.code + "  " + ep.script.length + " → " + s.length + "  (+" + delta + ")");
      if (!DRY) {
        await db.podcastEpisode.update({ where: { id: ep.id }, data: { script: s, search: buildSearch(ep.title, s) } });
        writes++;
      }
      addedTotal += delta;
    } catch (e) {
      console.error("✗ " + en.code + " : " + (e as Error).message);
      failures++;
    }
  }

  console.log("=== REQUALIFICATION ALCHIMIE C1/C3/C8/C9 ===");
  for (const rq of REQUAL) {
    const ep = await db.podcastEpisode.findFirst({ where: { showId: alc.id, code: rq.code } });
    if (!ep) { console.error("✗ C" + rq.code + " introuvable"); failures++; continue; }
    if (ep.script.includes(rq.marker)) { console.log("· " + rq.code + " déjà requalifié — skip"); continue; }
    try {
      let s = ep.script;
      for (const op of rq.ops) {
        s = op.kind === "para" ? replaceParagraph(s, op.anchor, op.html) : replaceSub(s, op.find, op.replace);
      }
      const drift = ((s.length - ep.script.length) / ep.script.length) * 100;
      console.log((DRY ? "◇ " : "✓ ") + rq.code + "  " + ep.script.length + " → " + s.length + "  (" + drift.toFixed(1) + "%)");
      if (Math.abs(drift) > 5) console.warn("  ⚠ dérive > 5% !");
      if (!DRY) {
        await db.podcastEpisode.update({ where: { id: ep.id }, data: { script: s, search: buildSearch(ep.title, s) } });
        writes++;
      }
    } catch (e) {
      console.error("✗ " + rq.code + " : " + (e as Error).message);
      failures++;
    }
  }

  // Vérification des volumes après coup
  console.log("=== VÉRIFICATION DES VOLUMES ===");
  const eps = await db.podcastEpisode.findMany({ where: { showId: qs.id }, orderBy: { order: "asc" } });
  const targets = ENRICH.map((e) => e.code);
  for (const ep of eps) {
    if (!targets.includes(ep.code)) continue;
    const ok = ep.script.length >= 3700 && ep.script.length <= 4600;
    console.log((ok ? "✓" : "✗") + " " + ep.code + " : " + before[ep.code] + " → " + ep.script.length + " (" + (ep.script.length - before[ep.code]) + ")" + (ok ? "" : "  ⚠ HORS CIBLE"));
  }
  const cEps = await db.podcastEpisode.findMany({ where: { showId: alc.id, code: { in: ["C1", "C3", "C8", "C9"] } } });
  for (const ep of cEps) {
    const drift = ((ep.script.length - C_ORIGINAL[ep.code]) / C_ORIGINAL[ep.code]) * 100;
    console.log((Math.abs(drift) <= 5 ? "✓" : "✗") + " " + ep.code + " : " + C_ORIGINAL[ep.code] + " → " + ep.script.length + " (" + drift.toFixed(1) + "%)");
  }

  console.log("---");
  console.log("Écritures : " + writes + (DRY ? " (DRY — rien écrit)" : "") + " | Échecs : " + failures + " | Chars ajoutés (23 ép.) : " + addedTotal);
  await db.$disconnect();
  process.exit(failures > 0 ? 1 : 0);
}

main();
