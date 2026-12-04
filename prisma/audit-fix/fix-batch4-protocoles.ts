/**
 * FIXES BATCH 4 — protocoles : matériel F/K, cohérence E, respiration D 4-6,
 * 3 jumeaux universels AO/AP/AQ des protocoles spirituels M/O/Q, arabes s17/s19.
 */
import { PrismaClient } from '@prisma/client';

const db = new PrismaClient();

function norm(s: string): string {
  return s.replace(/<[^>]+>/g, ' ').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

interface Phase { nom: string; duree: string; corps: string }

/* ══════════ AO — jumeau universel de M (Tajalli guidé) ══════════ */
const AO: Phase[] = [
  {
    nom: 'Installation et choix du passage', duree: '3 min',
    corps: `<strong>Fait.</strong> Le passage est choisi AVANT la séance — jamais à l'heure dite, où l'hésitation mange la séance. Un texte porteur : trois lignes d'un poème, un aphorisme, une lettre relue, un paragraphe d'un livre qui vous a déjà parlé — jamais une page entière. Imprimé ou copié à la main sur une feuille nue, posé à plat, lisible sans ramener la tête. Téléphone hors de la pièce, minuterie 15 minutes, carnet ouvert au verso de la séance précédente.<br><br><strong>Dites-vous.</strong> « Ce texte est le seul objet de la séance : pas l'idée que je me fais du livre, la phrase elle-même, telle qu'elle est écrite. » La règle du gabarit : un passage court tient une séance ; un passage long la fuit.<br><br><strong>Le participant.</strong> S'assoit, pieds à plat, dos soutenu, feuille à hauteur des yeux.<br><br><strong>Observez.</strong> Le passage retravaillé avant la séance (surligné, annoté) : c'est déjà une conférence — proposez plutôt un passage vierge ; la séance travaille la rencontre, pas la revision.<br><br><strong>Transition.</strong> « Trois lectures — la même phrase, trois fois différentes. »`,
  },
  {
    nom: 'Trois lectures lentes', duree: '5 min',
    corps: `<strong>Fait.</strong> Le passage est lu trois fois à voix haute, lentement — par vous, si la voix du participant le gêne ; le but est l'oreille, pas la performance. Lecture 1 : les mots, comme ils viennent. Pause de dix secondes. Lecture 2 : un peu plus lentement encore — les virgules se font sentir. Pause. Lecture 3 : presque mot à mot, avec les silences intérieurs du texte. Aucun commentaire entre les lectures : le commentaire est la fuite la plus commune de ce protocole — « c'est intéressant parce que… » sort le texte de son travail.<br><br><strong>Observez.</strong> Le lecteur qui accélère à la troisième lecture : signal d'ennui ou d'évitement — ralentissez le débit plutôt que d'arrêter. Les yeux qui quittent la feuille : ramenez-les sans commentaire.<br><br><strong>Dites-vous.</strong> « La troisième lecture n'est pas pour comprendre mieux : elle est pour que la phrase cesse d'être nouvelle. »<br><br><strong>Transition.</strong> « Le silence — et une seule question. »`,
  },
  {
    nom: 'Le silence et la seule question', duree: '4 min',
    corps: `<strong>Fait.</strong> Posez la question une fois, distinctement, puis taisez-vous quatre minutes : « Qu'est-ce que ce texte me dit, à moi, maintenant ? » Pas « à nous », pas « aux gens » : à moi, maintenant. La question tient ouverte comme une porte — on ne la reformule pas, on ne la déplace pas, on ne la répond pas à la place du silence. Si le mental tourne à vide, la consigne interne du participant est simple : re-lire la phrase du texte dans sa tête, une fois, puis revenir à la question.<br><br><strong>Observez.</strong> Les mains qui cherchent le stylo avant la fin du silence : la réponse arrive, laissez-la mûrir — demandez l'attente d'une minute après la première impulsion. Le visage qui se ferme : un texte a touché une zone douloureuse — c'est le travail, pas un accident ; si l'émotion monte franchement, la séance s'arrête ici et l'écriture attend la semaine suivante.<br><br><strong>Dites-vous.</strong> « Le silence n'est pas l'absence de réponse : c'est le temps de la réponse. »<br><br><strong>Transition.</strong> « Une phrase — maintenant, écrivez. »`,
  },
  {
    nom: 'Écriture d\'une phrase', duree: '1-2 min',
    corps: `<strong>Fait.</strong> Une minute d'écriture, sans relire, sans corriger, sans embellir : la phrase que le silence a laissée — même approximative, même banale, même trouée. Une seule phrase : deux sentences sont déjà un essai ; la contrainte est le mécanisme. Le carnet se ferme ensuite immédiatement : la relection différée est la règle du gabarit — la phrase se relit la semaine suivante, jamais à chaud, pour garder son caractère de trace et non d'objet travaillé.<br><br><strong>Le participant.</strong> Écrit sans s'arrêter ; s'il bloque, le seul dépannage autorisé : « Qu'est-ce que je voudrais que ce texte ne dise pas ? » — la résistance est souvent la vraie réponse.<br><br><strong>Observez.</strong> La phrase parfaitise sur le papier : presque toujours un masque — au bilan de la semaine, elle se comparera aux phrases brutes des autres séances, et la différence parlera d'elle-même.<br><br><strong>Transition.</strong> « Clôture en trois gestes. »`,
  },
  {
    nom: 'Clôture — la phrase se garde', duree: '1-2 min',
    corps: `<strong>Fait.</strong> Clôture en trois gestes, dans l'ordre, sans commentaire : relecture silencieuse de la phrase écrite (une seule), fermeture du carnet, remise du texte au dossier de la semaine. La date au coin de la page : la série de phrases datées est le vrai produit du protocole — au bout de six séances, la comparaison montre ce qu'aucune introspection verbale n'avait montré.<br><br><strong>Dites-vous.</strong> « La phrase se garde, elle ne se résout pas. » Certaines phrases se répondent d'elles-mêmes à distance de trois semaines ; c'est la lettre du protocole, pas un échec de la séance.<br><br><strong>Observez.</strong> L'envie de prolonger en discussion : refusez-la poliment — la discussion ramène la séance au registre de l'opinion, d'où elle est venue. Le silence après la séance fait partie du protocole.<br><br><strong>Entre les séances.</strong> Une séance par semaine, même créneau, même lieu. Le passage se choisit dans les 48 heures qui précédent ; les phrases écrites ne se relisent qu'à la relecture de fin de cycle (sept semaines).`,
  },
];

/* ══════════ AP — jumeau universel de O (Béance courte) ══════════ */
const AP: Phase[] = [
  {
    nom: 'Le seuil — la pièce prête', duree: '30 s',
    corps: `<strong>Fait.</strong> Le coin a été choisi la veille, pour ne pas le chercher à l'heure dite. Préparez : téléphone hors de la pièce (pas en silencieux — hors), un point de regard fixe et bas (un angle de mur, une plante, le bout d'une fenêtre lumineuse), rien à lire à portée de mains. La porte peut rester ouverte : la pause sans mots ne demande pas le silence du monde, seulement celui de l'écran.<br><br><strong>Dites-vous.</strong> « Le coin fait la moitié du travail : ce que je cherche n'est pas un état, c'est un lieu et trois minutes. »<br><br><strong>Observez.</strong> Le coin réaménagé chaque jour : l'instabilité du lieu est la première cause d'abandon de ce protocole — le même coin, trois jours de suite, et le corps le reconnaît tout seul.<br><br><strong>Transition.</strong> « Asseyez-vous — un geste, une fois. »`,
  },
  {
    nom: 'Le seuil — pose du corps', duree: '30 s',
    corps: `<strong>Fait.</strong> Un geste, une fois : s'asseoir — sol ou chaise —, dos droit sans tirer, mains sur les cuisses, pieds à plat. Le regard tombe sur le point choisi, mi-fermé ou doux : la pause sans mots n'est ni une fermeture des yeux ni un regard qui travaille. Une seule expiration longue, par la bouche, avant de laisser le souffle revenir seul — elle signe la séparation avec ce qui précédait.<br><br><strong>Dites-vous.</strong> « La pose est le protocole : ce qui vient après n'a pas à être produit. »<br><br><strong>Observez.</strong> La pose qui se raidit en posture : le dos droit sans tirer — si les épaules montent, elles redescendent à la prochaine expiration ; personne ne corrige la position à l'intérieur de la pause, le corps se règle tout seul quand on le laisse.<br><br><strong>Transition.</strong> « Deux minutes — rien à faire. »`,
  },
  {
    nom: 'L\'assise ouverte sans paroles', duree: '2 min',
    corps: `<strong>Fait.</strong> Rien à réciter, rien à visualiser, rien à attendre. L'assise est ouverte : vers le point de regard bas, vers le bruit de la pièce s'il y en a un, vers le poids du corps sur le support. Si une pensée passe, elle passe — on ne la suit pas, on ne la chasse pas ; la règle du gabarit tient en une phrase : <strong>on ne produit rien, on ne poursuit rien.</strong> La minuterie ou le sabrier se règle au départ : la sortie n'est pas décidée par vous, elle arrive avec le temps.<br><br><strong>Dites-vous.</strong> « Deux minutes de rien valent mieux que vingt minutes d'effort pour ne rien faire. » La différence tient à un seul point : l'effort de ne rien faire est encore un effort.<br><br><strong>Observez.</strong> Le jour où deux minutes deviennent envahissantes (émotion qui monte, agitation qui tourne) : la séance se raccourcit sans verdict — trente secondes puis reprise, et la pause du lendemain se fait au créneau normal. La pause ne doit jamais devenir une salle d'épreuve.<br><br><strong>Transition.</strong> « La reprise — un mot seulement. »`,
  },
  {
    nom: 'La reprise — un mot seulement', duree: '1 min',
    corps: `<strong>Fait.</strong> La sortie se fait en un mouvement, pas en paliers solennels : pressez les pieds au sol une fois, rouvrez le regard au loin, laissez venir le premier mot du jour — un seul, dit intérieurement, qui nomme l'état présent sans le juger : « chargé », « calme », « pressé », « ici ». Puis on se lève. Pas de bilan, pas de notation : le mot a fait la transition, le reste du monde peut reprendre.<br><br><strong>Dites-vous.</strong> « Le mot est un pont, pas un diagnostic. » S'il faut quatre mots pour décrire l'état, c'est que la pause est devenue une analyse — raccourcissez la semaine suivante.<br><br><strong>Observez.</strong> Le mot qui revient tous les jours (« pressé », « pressé », « pressé ») : c'est une donnée, pas un échec — au bout de dix jours, la répétition dit quelque chose que le mot seul ne disait pas.<br><br><strong>Transition.</strong> « Le premier geste d'après. »`,
  },
  {
    nom: 'L\'après-pause — le premier geste', duree: '30 s',
    corps: `<strong>Fait.</strong> Encadrez l'après : la première action est physique et simple — se lever, boire de l'eau, ouvrir une fenêtre, ranger la chaise. Pas d'écran avant le premier geste : la pause qui retombe dans le fil de notifications n'a duré que ses deux minutes ; la pause qui traverse un geste physique reste dans le corps une heure.<br><br><strong>Dites-vous.</strong> « Le premier geste fait la moitié de l'effet : la pause sans geste est une idée, la pause avec geste est une habitude. »<br><br><strong>Entre les séances.</strong> Une à deux pauses par jour, aux créneaux fixes — mi-matinée, fin d'après-midi ; jamais plus de trois : la béance est rare par nature, la productivité du protocole tient à sa brièveté. Le carnet du soir note une ligne : combien de pauses, quel mot — rien de plus.`,
  },
];

/* ══════════ AQ — jumeau universel de Q (Qiyām à trois segments) ══════════ */
const AQ: Phase[] = [
  {
    nom: 'Réveil doux — eau et lumière basse', duree: '5 min',
    corps: `<strong>Fait.</strong> Le réveil est réglé la veille avec de la marge, posé loin du lit ; la lampe de chevet basse est allumée avant de se lever — jamais la lumière blanche du plafonnier. Un grand verre d'eau, lentement, debout ; le visage passé à l'eau tiède. Pas d'écran : le téléphone reste posé face contre table jusqu'à la fin de la clôture — c'est la règle la plus souvent violée et la plus décisive du protocole.<br><br><strong>Dites-vous.</strong> « La veille commence la veille : réveil réglé, lampe posée, texte préparé. Ce qui est improvisé à 5 heures ne tient pas trois semaines. »<br><br><strong>Le participant.</strong> Se lève sans négocier : la fenêtre de réveil est de quinze minutes ; au-delà, la séance du matin est perdue sans drame — on la reporte, on ne la force pas.<br><br><strong>Observez.</strong> Les jours de réveil raté trois fois de suite : le créneau descend de vingt minutes — la veille se construit sur un sommeil suffisant, jamais contre lui.<br><br><strong>Transition.</strong> « Deux minutes d'intention, puis les bornes. »`,
  },
  {
    nom: 'Ouverture de l\'intention et des bornes', duree: '2 min',
    corps: `<strong>Fait.</strong> Assis ou debout à la fenêtre, l'intention se nomme en une phrase intérieure — « cette heure-là est pour ce que je décide, pas pour ce qui me presse » — puis les trois bornes se posent à voix basse : heure de fin d'écriture, heure de clôture, heure de retour au lit ou à la journée. Les bornes protègent la nuit : une veille sans fin définie est une insomnie organisée.<br><br><strong>Dites-vous.</strong> « L'intention n'est pas un programme : c'est le sens du créneau — les bornes sont sa garde. »<br><br><strong>Observez.</strong> L'intention qui se transforme en liste de tâches : ramenez-la à la phrase unique ; la liste appartient au carnet de la journée, pas au créneau de nuit.<br><br><strong>Transition.</strong> « Segment 1 — la lecture lente. »`,
  },
  {
    nom: 'Segment 1 — lecture lente du texte choisi', duree: '15 min',
    corps: `<strong>Fait.</strong> Le passage de la semaine est choisi AVANT la nuit : trois à cinq pages d'un livre porteur — essai, poésie, lettre, récit vrai —, jamais une grande section d'un livre à finir. La lecture se fait à voix basse ou intérieure, lentement, avec les retours : une page relue vaut trois pages courues. La lampe reste basse ; le livre reste le seul objet ouvert.<br><br><strong>Dites-vous.</strong> « La lenteur est le mécanisme : ce segment ne cherche pas à finir — il cherche à porter. » Au bout de quinze minutes, on marque la page et on s'arrête, même au milieu d'une phrase : l'arrêt au milieu donne rendez-vous à la nuit suivante.<br><br><strong>Observez.</strong> Le choix qui dérive vers des textes anxiogènes (actualités, réseaux, comparaisons professionnelles) : ce sont des intrus — la veille calme les exclut par définition ; si la semaine pousse vers eux, c'est un signal du jour à traiter ailleurs, pas ici.<br><br><strong>Transition.</strong> « Segment 2 — l'écriture libre. »`,
  },
  {
    nom: 'Segment 2 — écriture ou revie libre', duree: '10 min',
    corps: `<strong>Fait.</strong> Assis au même endroit, carnet ouvert, mains libres : dix minutes d'écriture sans destination — ce qui revient de la lecture, ce qui reste de la veille, ce qui n'a pas trouvé sa place dans la journée. Aucune forme imposée : phrases, fragments, une seule ligne tenue dix minutes. La règle unique : <strong>rien qui parte avant le matin</strong> — pas de message écrit, pas de mail préparé ; le carnet de nuit ne s'envoie pas.<br><br><strong>Dites-vous.</strong> « Écrire la nuit n'est pas résoudre la nuit : c'est poser ce que la nuit porte. » La résolution attend le jour, où elle voit clair.<br><br><strong>Observez.</strong> L'écriture qui tourne à la rumination (la même plainte qui repasse trois nuits) : bornez — la rumination nocturne répétée trois nuits est un signal de journée à traiter, ou d'accompagnement à chercher ; la veille ne doit pas devenir la salle d'attente des problèmes.<br><br><strong>Transition.</strong> « Clôture nette. »`,
  },
  {
    nom: 'Clôture nette — la journée peut venir', duree: '5 min',
    corps: `<strong>Fait.</strong> La clôture se fait impair et bref si la fatigue est là, mais FAITE — le sceau des trois segments : carnet fermé avec la date au coin, lampe éteinte, une phrase de clôture dite ou pensée (« la nuit est rendue, le matin viendra » ou la formule de votre choix), puis retour au lit ou ouverture du jour selon l'heure. La clôture marque la frontière : ce qui n'est pas clos à 6 heures se traînera jusqu'au coucher suivant.<br><br><strong>Dites-vous.</strong> « Une veille close vaut mieux qu'une veille prolongée : la frontière fait la force du protocole. »<br><br><strong>Observez.</strong> La veille qui s'étire au-delà des bornes deux nuits de suite : réduisez les segments, pas la clôture ; et si le sommeil global se dérègle (nuits hachées, somnolence du jour, irritabilité qui s'installe), consultez — la veille s'ajoute à la santé, elle ne l'emprunte jamais.<br><br><strong>Entre les séances.</strong> Deux à quatre nuits par semaine, créneaux fixes. Le carnet des nuits se relit le dimanche matin en pleine lumière : c'est là que la veille montre ce qu'elle porte.`,
  },
];

async function main() {
  /* ════ 1. Matériel F : traduction du Coran en séance ════ */
  const f = await db.protocole.findUnique({ where: { id: 'F' } });
  if (f && !f.materiel.includes('traduction fiable du Coran')) {
    const materiel = f.materiel.replace(/·\s*$/, '') + ' · traduction fiable du Coran, ouverte au passage de la séance (12:86 & 93:3-5) avant l\'accueil';
    await db.protocole.update({ where: { id: 'F' }, data: { materiel, search: norm(f.nom + ' ' + f.consigne + ' ' + f.objectif + ' ' + materiel + ' ' + f.securite + ' ' + f.deroule) } });
    console.log('✓ F : traduction ajoutée au matériel');
  }

  /* ════ 2. Matériel K : traduction de 39:53 ════ */
  const k = await db.protocole.findUnique({ where: { id: 'K' } });
  if (k && !k.materiel.includes('traduction fiable du Coran')) {
    const materiel = k.materiel.replace(/·\s*$/, '') + ' · traduction fiable du Coran, ouverte à 39:53 avant l\'accueil';
    await db.protocole.update({ where: { id: 'K' }, data: { materiel, search: norm(k.nom + ' ' + k.consigne + ' ' + k.objectif + ' ' + materiel + ' ' + k.securite + ' ' + k.deroule) } });
    console.log('✓ K : traduction ajoutée au matériel');
  }

  /* ════ 3. E : cohérence traduction ════ */
  const e = await db.protocole.findUnique({ where: { id: 'E' } });
  if (e && e.deroule.includes('dans la traduction posée ici')) {
    const deroule = e.deroule.replace(/dans la traduction posée ici/g, 'dans votre traduction du Coran rapportée ce soir');
    await db.protocole.update({ where: { id: 'E' }, data: { deroule, search: norm(e.nom + ' ' + e.consigne + ' ' + e.objectif + ' ' + e.materiel + ' ' + e.securite + ' ' + deroule) } });
    console.log('✓ E : « traduction posée ici » corrigé');
  }

  /* ════ 4. D : respiration 4-8 → 4-6 (harmonisation jumeaux D/Y) ════ */
  const d = await db.protocole.findUnique({ where: { id: 'D' } });
  if (d && d.deroule.includes('4-8')) {
    const deroule = d.deroule.replace(/4-8/g, '4-6');
    await db.protocole.update({ where: { id: 'D' }, data: { deroule, search: norm(d.nom + ' ' + d.consigne + ' ' + d.objectif + ' ' + d.materiel + ' ' + d.securite + ' ' + deroule) } });
    console.log('✓ D : respiration 4-8 → 4-6 (harmonisé avec Y)');
  }

  /* ════ 5. Trois jumeaux universels AO/AP/AQ ════ */
  const newProtos = [
    { id: 'AO', nom: 'Lecture lente d\'un texte porteur — la seule question', famille: 'spirituel', verset: '', duree: '15\'', publicCible: 'universel', trancheAge: 'Adultes', paire: 'M',
      consigne: 'Qu\'est-ce que ce texte me dit, à moi, maintenant ? Trois fois la lecture, puis le silence.',
      objectif: 'Laisser un texte porteur parler au participant dans sa situation d\'aujourd\'hui : trois lectures lentes, une seule question tenue ouverte, une phrase écrite — la séance la plus courte qui ait un effet datable.',
      materiel: 'Un passage court imprimé ou copié à la main (jamais à l\'écran) · carnet dédié et stylo · minuterie · pièce calme',
      securite: 'Ce protocole est une pratique de lecture lente, pas une psychothérapie. Si un texte touche une zone de deuil, de trauma ou de crise : la séance s\'arrête, l\'écriture attend, et l\'orientation se fait vers un professionnel ; la lecture lente accompagne ce travail, elle ne le remplace jamais.',
      phases: AO },
    { id: 'AP', nom: 'La pause sans mots — le seuil', famille: 'spirituel', verset: '', duree: '3-5\'', publicCible: 'universel', trancheAge: 'Adultes', paire: 'O',
      consigne: 'L\'assise ouverte sans paroles ; le minuteur s\'arrête seul.',
      objectif: 'Offrir à la journée une béance de trois à cinq minutes : le seuil (coin préparé), la pose du corps, l\'assise ouverte sans paroles, la reprise en un mot — ni méditation guidée ni relaxation : une pause avec une géographie.',
      materiel: 'Un coin fixe choisi la veille · un point de regard bas · minuteur ou sablier · téléphone hors de la pièce',
      securite: 'La pause sans mots s\'arrête si une détresse franche monte : trente secondes suffisent, on reprend le jour. Agitation nocturne récurrente, dissociation, panique au calme : orientation professionnelle d\'abord — la pause accompagne, elle ne plonge pas.',
      phases: AP },
    { id: 'AQ', nom: 'La veille calme à trois segments', famille: 'spirituel', verset: '', duree: '30-45\'', publicCible: 'universel', trancheAge: 'Adultes', paire: 'Q',
      consigne: 'Réveil doux → lecture lente → écriture libre — clos net par une phrase.',
      objectif: 'Vivre une veille nocturne en trois segments — réveil doux, lecture lente, écriture libre — close nettement par une phrase de clôture, avec des bornes de temps qui protègent le sommeil.',
      materiel: 'Réveil posé loin du lit avec marge · lampe de chevet basse · livre porteur préparé la veille · carnet de nuit dédié · verre d\'eau',
      securite: 'La veille se construit SUR un sommeil suffisant : dormir peu, jamais ne pas dormir. Sommeil déréglé, somnolence diurne, traitement médical touchant au sommeil : avis médical avant d\'augmenter les nuits. Rumination nocturne trois nuits de suite : signal de journée à traiter ou d\'accompagnement à chercher.',
      phases: AQ },
  ];
  for (const p of newProtos) {
    const exists = await db.protocole.findUnique({ where: { id: p.id } });
    if (exists) continue;
    const deroule = JSON.stringify(p.phases);
    const search = norm(p.nom + ' ' + p.consigne + ' ' + p.objectif + ' ' + p.materiel + ' ' + p.securite + ' ' + p.phases.map((x) => x.nom + ' ' + x.corps).join(' '));
    await db.protocole.create({
      data: { id: p.id, nom: p.nom, famille: p.famille, verset: p.verset, duree: p.duree, consigne: p.consigne, objectif: p.objectif, materiel: p.materiel, securite: p.securite, publicCible: p.publicCible, trancheAge: p.trancheAge, paire: p.paire, deroule, search },
    });
    console.log(`✓ ${p.id} créé (jumeau de ${p.paire})`);
  }

  /* ════ 6. Paires croisées M/O/Q ↔ AO/AP/AQ ════ */
  for (const [mId, uId] of [['M', 'AO'], ['O', 'AP'], ['Q', 'AQ']] as const) {
    await db.protocole.update({ where: { id: mId }, data: { paire: uId } });
  }
  console.log('✓ paires croisées M↔AO, O↔AP, Q↔AQ');

  /* ════ 7. Arabes s17/s19 (séances musulmanes) ════ */
  const s17 = await db.seance.findFirst({ where: { num: 17, voie: 'musulman' } });
  if (s17 && s17.arabe.includes('القيمة')) {
    await db.seance.update({ where: { id: s17.id }, data: { arabe: s17.arabe.replace('القيمة', 'تقدير الذات'), search: norm(s17.meta + ' ' + s17.titre + ' ' + s17.html + ' تقدير الذات') } });
    console.log('✓ s17 arabe : القيمة → تقدير الذات');
  }
  const s19 = await db.seance.findFirst({ where: { num: 19, voie: 'musulman' } });
  if (s19 && s19.arabe.includes('الرعب')) {
    await db.seance.update({ where: { id: s19.id }, data: { arabe: s19.arabe.replace('الرعب', 'الرهاب'), search: norm(s19.meta + ' ' + s19.titre + ' ' + s19.html + ' الرهاب') } });
    console.log('✓ s19 arabe : الرعب → الرهاب');
  }

  /* ════ Vérification ════ */
  const total = await db.protocole.count();
  const orphelinsM = await db.protocole.findMany({ where: { publicCible: 'musulman', paire: null }, select: { id: true } });
  const orphelinsU = await db.protocole.findMany({ where: { publicCible: 'universel', paire: null }, select: { id: true } });
  console.log(`\nTotal protocoles : ${total}`);
  console.log('Orphelins musulmans :', orphelinsM.map((x) => x.id).join(',') || 'aucun');
  console.log('Orphelins universels :', orphelinsU.map((x) => x.id).join(',') || 'aucun');
  await db.$disconnect();
}

main();
