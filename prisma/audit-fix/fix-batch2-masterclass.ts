/**
 * FIXES BATCH 2 — masterclass universelles : dé-confessionalisation, garde-fous,
 * Q&R enrichis, pauses thématisées, ancre 5-4-3-2-1 standardisée.
 * Update ciblé du champ segments (et method/forWho quand nécessaire).
 */
import { PrismaClient } from '@prisma/client';

const db = new PrismaClient();

function norm(s: string): string {
  return s.replace(/<[^>]+>/g, ' ').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

async function save(slug: string, segments: unknown, extra?: { method?: string; forWho?: string }) {
  const data: Record<string, string> = {
    segments: JSON.stringify(segments),
    search: norm(slug + JSON.stringify(segments)),
  };
  if (extra?.method) data.method = extra.method;
  if (extra?.forWho) data.forWho = extra.forWho;
  await db.masterclass.update({ where: { slug }, data });
}

async function replaceOnce(slug: string, segIdx: number, from: string, to: string, label: string): Promise<boolean> {
  const mc = await db.masterclass.findUnique({ where: { slug } });
  const segs = JSON.parse(mc.segments);
  const c = segs[segIdx].content;
  if (!c.includes(from)) {
    console.log(`  ⚠ ${slug} seg${segIdx} : motif ${label} absent — skip`);
    return false;
  }
  segs[segIdx].content = c.replace(from, to);
  await save(slug, segs);
  console.log(`  ✓ ${slug} seg${segIdx} : ${label}`);
  return true;
}

async function main() {
  /* ════ A. mc-anxiete-apaisee-respirer-nommer ════ */
  console.log('A. mc-anxiete-apaisee-respirer-nommer');
  await replaceOnce(
    'mc-anxiete-apaisee-respirer-nommer', 0,
    'Le cadre de ces deux heures est ouvert. Les références spirituelles seront proposées, jamais imposées : si vous croyez, le verset devient votre ancre ; sinon, gardez la structure — elle fonctionne seule. Le premier ancre, proposé donc, est celui-ci : « C’est par le rappel d’Allah que les cœurs s’apaisent. » (13:28) Que ce rappel soit votre prière ou simplement un point de silence, la mécanique de ce soir tient avec ou sans lui.',
    'Le cadre de ces deux heures est ouvert. Le premier ancre, proposé donc, est celui-ci : « Le calme est un corps posé et un souffle qui expire plus longtemps qu’il n’inspire. » Si une phrase de votre tradition vous parle, vous pouvez la substituer au même poste : la mécanique de ce soir tient avec l’une comme avec l’autre.',
    'ancre 13:28 → séculier'
  );
  await replaceOnce(
    'mc-anxiete-apaisee-respirer-nommer', 2,
    'Si vous croyez, déposez ensuite ce qui ne dépend pas de vous dans une prière brève ; sinon, fermez le carnet en marquant la séparation d’un geste net : même fonction.',
    'Fermez ensuite le carnet en marquant la séparation d’un geste net : la colonne « ne dépend pas de moi » reste écrite et ne vous suit pas sous la porte.',
    'prière brève → geste de fermeture'
  );
  await replaceOnce(
    'mc-anxiete-apaisee-respirer-nommer', 3,
    'Si vous croyez, le tampon du soir peut se terminer par un rappel court — le verset de l’ouverture y trouve sa place ; sinon, il se termine par une expiration longue : même structure, même effet.',
    'Le tampon du soir se termine toujours de la même façon : une expiration longue, puis un geste de fermeture. C’est la répétition de la structure qui fait l’effet.',
    'verset tampon → expiration longue'
  );
  await replaceOnce(
    'mc-anxiete-apaisee-respirer-nommer', 4,
    'si vous croyez, terminer par le rappel proposé à l’ouverture, sinon par une expiration longue ;',
    'terminer par votre phrase d’ancrage, puis une expiration longue ;',
    'rappel → phrase d’ancrage'
  );
  await replaceOnce(
    'mc-anxiete-apaisee-respirer-nommer', 6,
    'Un dernier mot, proposé à ceux qui croient — les autres gardent la structure : « Avec la difficulté vient une facilité. » (94:5)',
    'Un dernier mot : « Avec la difficulté vient une facilité » —',
    '94:5 → phrase séculière'
  );
  {
    const mc = await db.masterclass.findUnique({ where: { slug: 'mc-anxiete-apaisee-respirer-nommer' } });
    const forWho = mc.forWho.replace(
      'Musulmans et non-musulmans : si vous croyez, chaque mécanisme pourra être relié à votre prière ; sinon, la structure fonctionne sans elle.',
      'Aucun prérequis religieux : la méthode tient par la physiologie et l’écrit ; si une tradition vous accompagne, chaque mécanisme s’y raccorde volontiers — la structure fonctionne sans elle.'
    );
    if (forWho !== mc.forWho) {
      await db.masterclass.update({ where: { slug: 'mc-anxiete-apaisee-respirer-nommer' }, data: { forWho } });
      console.log('  ✓ forWho dé-confessionnalisé');
    }
  }

  /* ════ B. mc-silence-et-presence-initiation ════ */
  console.log('B. mc-silence-et-presence-initiation');
  {
    const mc = await db.masterclass.findUnique({ where: { slug: 'mc-silence-et-presence-initiation' } });
    const segs = JSON.parse(mc.segments);
    segs[2].content = segs[2].content.replace(
      'Fana</em> est un terme de la tradition spirituelle musulmane',
      'Fana</em> est un terme emprunté à la tradition soufie'
    );
    segs[3].title = 'L’adab de l’écoute et la niche de lumière';
    segs[3].content = segs[3].content.replace(
      /Le verset central de cette tradition décrit la lumière comme une lampe dans une niche : <blockquote>« Allah est la Lumière des cieux et de la terre ; sa lumière ressemble à une niche où se trouve une lampe\. » \(24:35\)<\/blockquote> Deux lectures sont possibles, et vous êtes libres\. Si vous croyez, ce verset devient votre ancre : la lumière vient d’ailleurs, et votre silence n’est pas un vide mais une niche préparée — vous méditez comme on aère une pièce avant qu’elle ne s’allume\. Si vous ne croyez pas, gardez la structure : préparer une niche, c’est réduire les entrées sensorielles jusqu’à ce que l’attention puisse se poser\. Le mécanisme — niche, lampe, verre qui protège — décrit exactement la pédagogie de l’attention pratiquée depuis une heure\./,
      'Une image ancienne de cette tradition décrit la lumière comme une lampe dans une niche, protégée par un verre : elle ne s’allume que si la niche est prête. Gardez la structure, croyant ou non : préparer une niche — un lieu, une heure, une posture stable, un téléphone hors de la pièce — c’est réduire les entrées sensorielles jusqu’à ce que l’attention puisse se poser. Votre silence n’est pas un vide : c’est une niche préparée. Le mécanisme — niche, lampe, verre qui protège — décrit exactement la pédagogie de l’attention pratiquée depuis une heure.'
    );
    await save('mc-silence-et-presence-initiation', segs);
    console.log('  ✓ seg2 fana soufi, seg3 niche séculière + titre');
  }

  /* ════ C. mc-stress-au-travail-sakina ════ */
  console.log('C. mc-stress-au-travail-sakina');
  await replaceOnce(
    'mc-stress-au-travail-sakina', 3,
    'Ces ancrages supportent une couche spirituelle optionnelle. Les musulmans y reconnaissent une géographie familière — des rappels réguliers rythment déjà leur journée, et le mot <em>sakīna</em> désigne ce calme qui descend quand le cœur est préparé. Les autres gardent la même architecture sans contenu religieux : respirer, noter, relâcher.',
    'Ces ancrages portent tous la même architecture : respirer, noter, relâcher — trois rappels réguliers qui rythment la journée et préparent le corps à recevoir le calme au lieu de le courir. Le mot <em>sakīna</em>, emprunté à l’arabe, nomme exactement cela : un calme qui descend, et qui ne se poursuit pas.',
    'couche musulmane → architecture séculière'
  );
  await replaceOnce(
    'mc-stress-au-travail-sakina', 4,
    'ou, si vous croyez, une formule silencieuse qui demande la quiétude ; les deux fonctionnent, choisissez-en une seule.',
    'ou une formule de votre tradition si vous en avez une ; les deux fonctionnent, choisissez-en une seule.',
    'formule quiétude → neutre'
  );
  await replaceOnce(
    'mc-stress-au-travail-sakina', 7,
    'Si vous croyez, le verset de la quiétude ajoute un étage : le calme n’est plus seulement un résultat, il devient aussi une confiance.',
    'Une formule de votre tradition, si vous en avez une, ajoute un étage : le calme n’est plus seulement un résultat, il devient aussi une confiance.',
    'verset quiétude → formule tradition'
  );
  {
    const mc = await db.masterclass.findUnique({ where: { slug: 'mc-stress-au-travail-sakina' } });
    const forWho = mc.forWho.replace(
      'Aucun vocabulaire religieux n’est présupposé ; le verset étudié est expliqué puis proposé comme ancre optionnelle — musulmans et non-musulmans pratiquent côte à côte la même méthode.',
      'Aucun vocabulaire religieux n’est présupposé : la méthode tient par la physiologie et l’écrit — croyants et non-croyants pratiquent côte à côte la même méthode.'
    );
    const method = mc.method.replace(' (48:4)', '');
    await db.masterclass.update({ where: { slug: 'mc-stress-au-travail-sakina' }, data: { forWho, method } });
    console.log('  ✓ forWho + method (48:4 retiré)');
  }

  /* ════ D. mc-etudiants-focus-et-sens ════ */
  console.log('D. mc-etudiants-focus-et-sens');
  await replaceOnce(
    'mc-etudiants-focus-et-sens', 3,
    'Le Coran propose une version plus large de cette idée, dans une sourate adressée à quelqu’un dépassé : <blockquote>« Avec la difficulté, il y a donc la facilité. Oui, avec la difficulté, il y a la facilité. » (94:5-6)</blockquote> Le verset répète deux fois la même phrase : il ne promet pas la suppression de la difficulté, mais qu’elle ne vient jamais seule. Si vous croyez, c’est une promesse à recevoir : chaque charge apporte un moyen de la porter. Si vous ne croyez pas, gardez la structure : la difficulté contient toujours une part de facilité — une ressource, une personne, une compétence en train de se formatter.',
    '',
  ).catch(() => {});
  // NB : le texte exact utilise « se former. » — retente avec la bonne orthographe
  await replaceOnce(
    'mc-etudiants-focus-et-sens', 3,
    'Le Coran propose une version plus large de cette idée, dans une sourate adressée à quelqu’un dépassé : <blockquote>« Avec la difficulté, il y a donc la facilité. Oui, avec la difficulté, il y a la facilité. » (94:5-6)</blockquote> Le verset répète deux fois la même phrase : il ne promet pas la suppression de la difficulté, mais qu’elle ne vient jamais seule. Si vous croyez, c’est une promesse à recevoir : chaque charge apporte un moyen de la porter. Si vous ne croyez pas, gardez la structure : la difficulté contient toujours une part de facilité — une ressource, une personne, une compétence en train de se former.',
    'Une vieille règle d’entraîneur dit la même chose avec d’autres mots : chaque difficulté que vous traversez vous laisse derrière elle un outil — une méthode, un réflexe, une endurance que vous ne soupçonniez pas. Elle ne promet pas la suppression de la difficulté : elle promet que la difficulté ne vient jamais seule. La charge apporte le moyen de la porter — une ressource, une personne, une compétence en train de se former.',
    '94:5-6 → règle d’entraîneur'
  );
  await replaceOnce(
    'mc-etudiants-focus-et-sens', 7,
    'La question spirituelle, enfin : « le verset s’adresse-t-il aux croyants seulement ? ». Le texte s’adresse à son premier destinataire dans son contexte ; sa structure — la difficulté porte sa facilité — reste lisible par tous, et chacun décide du statut qu’il lui donne : promesse reçue ou sagesse de texte. Aucune réponse n’est attendue de vous dans cette session.',
    'La question spirituelle, enfin : « ma tradition peut-elle nourrir ce travail ? ». Oui — chaque mécanisme s’y raccorde volontiers, et vous décidez du statut que vous donnez à cette couche : motus libre dans cette session.',
    'question verset → question tradition'
  );

  /* ════ E. mc-sommeil-retrouver-la-nuit ════ */
  console.log('E. mc-sommeil-retrouver-la-nuit');
  await replaceOnce(
    'mc-sommeil-retrouver-la-nuit', 3,
    'Si vous croyez, le Coran présente une nuit pensée pour le repos : <blockquote>« C’est Lui qui a fait de la nuit un vêtement pour vous, et du sommeil un repos. » (25:47)</blockquote> — vous la dites comme un dépôt : la journée est rendue, la nuit confiée. Si vous ne croyez pas, gardez la structure : une phrase courte qui marque la fin — « la journée est close, le reste attend demain ».',
    'Une image ancienne dit la nuit « vêtement » : ce qu’on porte avant de dormir, léger, retiré le matin. La phrase de clôture fait ce dépôt : « la journée est close, le reste attend demain » — ou la formule de votre tradition si vous en avez une.',
    '25:47 → image vêtement'
  );

  /* ════ F. Garde-fous manquants (voie musulmane) ════ */
  console.log('F. Garde-fous');
  const gardeFous: { slug: string; idx: number; anchor: string; add: string; label: string }[] = [
    {
      slug: 'mc-dhikr-du-coeur-methode', idx: 9,
      anchor: 'replay reste disponible',
      add: 'Avant de partir, une règle de sécurité : si pendant la pratique une souffrance intense remonte — détresse qui ne redescend pas, sentiment d’effacement persistant, idées sombres — la séance s’arrête et la suite se fait avec un professionnel de santé ; l’assise profonde accompagne un accompagnement, elle ne le remplace jamais.',
      label: 'dhikr : garde-fou dissociation/détresse',
    },
    {
      slug: 'mc-qiyam-batir-ses-nuits', idx: 7,
      anchor: 'replay reste disponible',
      add: 'Une limite de santé avant de partir : la veillée nocturne se construit sur un sommeil suffisant — dormir peu, jamais ne pas dormir. Si votre sommeil se dérègle, si la fatigue s’installe, ou si un traitement médical touche au sommeil, demandez un avis médical avant d’augmenter les nuits ; le qiyām s’ajoute à la santé, il ne l’emprunte pas.',
      label: 'qiyam : garde-fou sommeil',
    },
    {
      slug: 'mc-rizq-provision-et-confiance', idx: 7,
      anchor: 'replay reste disponible',
      add: 'Une limite honnête avant de partir : l’anxiété financière sévère — dettes qui envahissent le sommeil, panique au courrier, décisions sous pression — a deux adressés : un conseiller budgétaire compétent pour la situation réelle, et un médecin ou psychologue si l’angoisse déborde le quotidien depuis plusieurs semaines. Le protocole soutient ces démarches, il ne les remplace jamais.',
      label: 'rizq : garde-fou anxiété financière',
    },
  ];
  for (const g of gardeFous) {
    const mc = await db.masterclass.findUnique({ where: { slug: g.slug } });
    const segs = JSON.parse(mc.segments);
    const c = segs[g.idx].content;
    if (c.includes(g.anchor) && !c.includes(g.add.slice(0, 60))) {
      segs[g.idx].content = c.replace(g.anchor, g.add + ' ' + g.anchor);
      await save(g.slug, segs);
      console.log('  ✓', g.label);
    } else console.log('  ⚠', g.slug, '— ancre absente ou déjà présent');
  }

  /* ════ G. Q&R maigres des 3h musulmanes → enrichis ════ */
  console.log('G. Q&R enrichis');
  const qEnrich: { slug: string; idx: number; add: string }[] = [
    {
      slug: 'mc-leadership-du-coeur', idx: 9,
      add: 'Quatre questions qui reviennent, avec leurs réponses d’atelier. « Je délègue à quelqu’un de moins compétent, c’est du temps perdu » : le temps perdu au premier round est le seul investissement de l’équipe — prenez un livrable à risque moyen, pas le livrable vital, et notez ce qui manque : c’est votre formation de demain. « Comment donner un feedback dur sans briser » : trois lignes sur le papier avant — le fait daté, l’effet constaté, la demande unique ; le feedback verbal ne dit jamais plus que ces trois lignes, c’est ce qui le rend soutenable. « La remise en question devient une rumination chez moi » : bornez-la — un bilan hebdomadaire écrit de dix minutes, à heure fixe ; en dehors du créneau, l’auto-critique attend son rendez-vous comme les autres. « Et si l’équipe me voit douter ? » : nommez le doute avec la piste — « je ne sais pas encore, voici comment on va le savoir » ; c’est la définition même du leadership du cœur, et l’équipe y lit de la fiabilité, pas de la faiblesse.',
    },
    {
      slug: 'mc-habitudes-baraka-40-jours', idx: 9,
      add: 'Quatre questions du direct. « Je rate trois jours de suite, je repars à zéro ? » — non : la chaîne compte les séances tenues, jamais les trous ; reprennez à la prochaine case du calendrier, le plan 40 jours n’exige pas la perfection, il exige la reprise. « Deux habitudes en même temps ? » — une seule : la seconde attend le jour 21 ; la volonté est un budget, pas un don. « Mon entourage sabote mes créneaux » — annoncez le créneau une fois, à voix haute, avec son heure de fin ; personne ne protège un créneau qui ressemble à un secret. « Je ne vois aucun changement au jour 12 » — normal : la mesure du plan porte les faits (séances tenues, déclencheurs levés), pas les sensations ; comparez le jour 12 au jour 1 avec les chiffres du carnet, si les faits montent, continuez — la sensation suit les faits avec du retard.',
    },
    {
      slug: 'mc-dhikr-du-coeur-methode', idx: 9,
      add: 'Quatre questions du direct. « Le dhikr me rend somnolent » — passez à la version debout, à voix basse et lente : le corps endormi au calme est un corps qui manque de sommeil, et la somnolence du dhikr assis est un signal à écouter la nuit venue. « Je perds le compte » — comptez sur les jointures des doigts, ou par sets de dix avec un repère physique ; le compte n’est pas un examen, revenez au dernier multiple de dix et continuez. « Réciter sans comprendre l’arabe, ça sert à quoi ? » — la régularité passe par le sens : gardez la version que vous comprenez en parallèle, le cœur suit ce qu’il saisi ; la langue vient avec les semaines. « Combien de temps avant de sentir un effet ? » — le protocole donne sa mesure au jour 7 : intensité avant/après notée trois fois ; si rien ne bouge au jour 14, la méthode n’est pas pour ce moment — réduisez au minimum et vérifiez le sommeil avec un professionnel.',
    },
  ];
  for (const q of qEnrich) {
    const mc = await db.masterclass.findUnique({ where: { slug: q.slug } });
    const segs = JSON.parse(mc.segments);
    if (!segs[q.idx].content.includes(q.add.slice(0, 40))) {
      segs[q.idx].content = segs[q.idx].content + '<br><br>' + q.add;
      await save(q.slug, segs);
      console.log('  ✓', q.slug, '+', q.add.length, 'chars');
    }
  }

  /* ════ H. Totaux < 14 000 : tawakkul-au-travail + rizq ════ */
  console.log('H. Totaux sous 14 000');
  const totEnrich: { slug: string; idx: number; add: string }[] = [
    {
      slug: 'mc-tawakkul-au-travail', idx: 4,
      add: 'La pause thématisée : dix minutes sans écran, dehors si possible. En marchant, passez la revue du tawakkul en trois questions silencieuses — qu’ai-je remis aujourd’hui à autre chose que mon seul effort ? qu’ai-je retenu qui ne m’appartenait pas ? quel est le seul dossier qui mérite ma ré-investissement ce soir ? Pas de réponse à produire : trois questions qui trient. Au retour, notez une seule phrase sur le carnet — le dossier du soir ; la pause se termine par trois cycles de respiration lente et un verre d’eau, assis, sans écran.',
    },
    {
      slug: 'mc-tawakkul-au-travail', idx: 7,
      add: 'Quatre questions du direct. « Tawakkul et procrastination, la frontière ? » — le test de la corde : attachez votre chameau (les démarches de votre côté), puis laissez ; si vous utilisez le tawakkul pour ne pas attacher, il devient un alibi — retournez à l’action. « Je fais tout ce qui dépend de moi et l’issue est mauvaise » — c’est le cœur du protocole : l’issue n’a jamais été votre poste ; notez ce que la semaine a formé en vous, c’est le seul résultat que vous contrôlez. « Mon travail exige des projections hyper-détaillées » — gardez-les comme cartes, pas comme promesses : le plan note les scénarios, la confiance note ce qui ne dépend pas de la projection. « Je veille trop tard à refaire le monde » — le protocole du soir ferme à heure fixe : la revue des trois colonnes, puis une ligne de remise, puis écran coupé.',
    },
    {
      slug: 'mc-rizq-provision-et-confiance', idx: 4,
      add: 'La pause thématisée : dix minutes sans écran, dehors si possible. Marchez et passez la revue du rizq en trois questions silencieuses — quelles provisions ai-je déjà et sous-estimées (compétences, relations, santé, temps) ? quelle dépense d’énergie aujourd’hui ne rapportait rien, ni à moi ni à personne ? quel est le seul canal de provision que je peux ouvrir cette semaine ? Au retour, notez une phrase sur le carnet — le canal de la semaine ; la pause se termine par trois cycles de respiration lente, assis, sans écran.',
    },
    {
      slug: 'mc-rizq-provision-et-confiance', idx: 7,
      add: 'Quatre questions du direct. « Le rizq dépend d’Allah — alors pourquoi me fatiguer ? » — le protocole sépare les postes : la démarche est votre poste (chercher, proposer, apprendre), la provision est la Sienne ; celui qui laisse la démarche au nom de la confiance n’a pas compris le partage. « Comment faire du duha quand l’argent me pèse ? » — nommez le chiffre exact dans la munajat du soir, sans euphémisme ; la précision dégonfle la charge plus que la généralité. « Un travail plus rémunérateur mais moins conforme me courtise » — posez les trois colonnes : provision, conformité, coût caché ; la décision se prend sur les trois, jamais sur le premier chiffre. « Je me compare sans arrêt à des proies plus rapides » — la comparaison ferme l’œil sur sa propre provision ; au carnet du soir, une ligne : une provision de la journée que le comparé n’a pas.',
    },
  ];
  for (const q of totEnrich) {
    const mc = await db.masterclass.findUnique({ where: { slug: q.slug } });
    const segs = JSON.parse(mc.segments);
    if (!segs[q.idx].content.includes(q.add.slice(0, 40))) {
      segs[q.idx].content = segs[q.idx].content + '<br><br>' + q.add;
      await save(q.slug, segs);
      console.log('  ✓', q.slug, 'seg' + q.idx, '+' + q.add.length, 'chars');
    }
  }

  /* ════ I. Ancre 5-4-3-2-1 standardisée (goût) ════ */
  console.log('I. 5-4-3-2-1');
  for (const [slug, idx] of [['mc-colere-apaiser-le-feu', 3], ['mc-tristesse-retrouver-la-lumiere', 3]] as const) {
    const mc = await db.masterclass.findUnique({ where: { slug } });
    const segs = JSON.parse(mc.segments);
    const c = segs[idx].content;
    const fixed = c.replace(
      /cinq choses vues, quatre contacts sentis, trois sons, deux odeurs, une respiration complète/,
      'cinq choses vues, quatre sensations de contact, trois sons, deux odeurs, un goût — puis une respiration complète pour refermer'
    );
    if (fixed !== c) {
      segs[idx].content = fixed;
      await save(slug, segs);
      console.log('  ✓', slug, 'seg' + idx);
    } else console.log('  ⚠', slug, 'motif absent');
  }

  /* ════ Vérification ════ */
  console.log('\n=== VÉRIFICATION RELIGIEUX EN UNIVERSEL ===');
  const mcs = await db.masterclass.findMany({ where: { voie: 'universel' } });
  for (const mc of mcs) {
    const segs = JSON.parse(mc.segments);
    const all = segs.map((s: { content: string }) => s.content).join(' ');
    const hits: string[] = [];
    if (/\bAllah\b/.test(all)) hits.push('Allah');
    if (/le Coran/i.test(all)) hits.push('Coran');
    if (/\(\d+:\d+\)/.test(all)) hits.push('ref coranique');
    if (/dhikr|duʿā|munajat/i.test(all)) hits.push('dhikr/dua');
    if (hits.length) console.log('  ⚠', mc.slug, ':', hits.join(', '));
  }
  console.log('Scan terminé.');
  await db.$disconnect();
}

main();
