/**
 * TASK 1 — CORRECTION 3 : champ `meta` du podcast, incohérent sur tout le corpus (audit D1).
 *
 * Défaut : 36 épisodes sans meta (qalb-salim E1-E8, comptabilite 28), 23 réduits
 * à une durée (« 10 min » sur madarij, « RÈGLE R5 » sur comptabilite), et — pour
 * tenir la porte finale « 121/121 metas non-vides et informatives (>25 c) » —
 * les autres metas sous 25 caractères (qalb-salim B et E, comptabilite, alchimie,
 * madarij). Seules les 12 séances A1-A12 de qalb-salim portaient déjà une vraie
 * métadonnée thérapeutique (« séance N · Référence · pratique ») : elles servent
 * de format de référence et ne sont PAS touchées.
 *
 * Méthode : pour chacun des 109 épisodes sous le seuil, le script (début + fin,
 * références extraites) a été lu pour identifier le contenu réel — séance, verset
 * cité (vérifié par extraction regex sur le script complet), règle, pratique
 * datable, niveau, audience. La meta au format du show, une ligne, séparateurs « · »,
 * ne contient QUE ce qui figure dans le script (contrôle automatique : toute
 * référence \d+:\d+ de la meta doit exister dans le script ; aucun verset inventé).
 *
 * Formats retenus par show :
 *   madarij      → « Niveau X · thème · pratique » (+ réf. si citée)
 *   qalb-salim B → « ados · mot-clé · Sourate réf. · pratique » (E: « enfants ·… »)
 *   comptabilite → « adultes/ados/enfants · thème · règle ou réf. · duʿā/pratique »
 *   alchimie     → « sujet · protocole · refs citées · pratique » (réfs inchangées,
 *                  corrigées quand l'ancienne meta citait un verset absent du script :
 *                  C4 → 26:62 (et non 9:40), A-Q → 17:79 (et non 73:8)).
 *
 * Idempotent : écrit seulement si la meta actuelle diffère et reste sous le seuil.
 */
import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();

const strip = (h: string) => h.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

// [id épisode, meta nouvelle]
const METAS: [string, string][] = [
  // ─── madarij-podcast (22 « 10/11/12 min » → informatives) ───
  ["cmx7yblha0001psgvrtax7936", "Niveau 1 · bienvenue dans le parcours · cette semaine : choisir et écrire son moment fixe de lecture"],
  ["cmx7yblhb0003psgv2wycb09b", "Niveau 1 · l'Assise · lire en étant présent : dix minutes à heure fixe, sept jours"],
  ["cmx7yblhd0005psgvo2vjyrrq", "Niveau 1 · l'Assise · la niyya avant d'ouvrir · formule de cinq secondes + un mot noté chaque soir"],
  ["cmx7yblhe0007psgvfg6ah1s1", "Niveau 1 · l'Assise · le corps qui écoute · assise de 5 min avant la lecture, souffle 4-6, sept soirs"],
  ["cmx7yblhg0009psgv4fmifuto", "Niveau 1 · l'Assise · un verset, pas dix · un verset par jour + trois lignes de journal (dit, me, demande)"],
  ["cmx7yblhh000bpsgvlhg04zam", "Niveau 1 · l'Assise · le dhikr pesé · 33+33+33 à la prière fixe, sept jours, un mot au journal"],
  ["cmx7yblhi000dpsgvbuzq4r9z", "Niveau 1 · l'Assise · la prière-ancre · un soir de la semaine : cinq lignes sur un moment de présence"],
  ["cmx7yblhj000fpsgvpxvphe5r", "Niveau 1 · jalon de l'Assise · compter les sept pratiques réellement vécues, pas entendues"],
  ["cmx7yblhk000hpsgvvgkga3b9", "Niveau 2 · la Contemplation · les trois vitesses d'une lecture · Ar-Ra'd 13:28 · même verset sept jours, dix minutes de journal"],
  ["cmx7yblhn000jpsgvjw3y265x", "Niveau 2 · la Contemplation · la Fatiha dialoguée · Ar-Ra'd 13:28 · un verset, une réponse entendue, notée chaque soir"],
  ["cmx7yblho000lpsgvqamltc6v", "Niveau 2 · la Contemplation · les versets-pivots de ta vie · Ar-Ra'd 13:28 · nommer et garder les versets qui t'ont trouvé"],
  ["cmx7yblhp000npsgvev8wt7vg", "Niveau 2 · la Contemplation · la restructuration du regard · écrire la phrase contradictoire qui reste vraie dimanche soir"],
  ["cmx7yblhr000ppsgv9vm0jjzo", "Niveau 2 · la Contemplation · le silence intérieur · l'assise orientée de sept minutes, tout noté — même le rien"],
  ["cmx7yblhs000rpsgvofk6l31v", "Niveau 2 · la Contemplation · la munājāt écrite · sept munājāt à la suite, vérité d'abord, style interdit"],
  ["cmx7yblht000tpsgvvvvarqfm", "Niveau 2 · jalon de la Contemplation · les sept stations du cœur : une croix par station, panorama daté de trente minutes"],
  ["cmx7yblhu000vpsgvfak7bc49", "Niveau 3 · la Transmission · le service comme degré · niyya de service réécrite + journal privé des déviations"],
  ["cmx7yblhu000xpsgv3gn222qp", "Niveau 3 · la Transmission · écouter avant d'éclairer · trois écoutes pures cette semaine, zéro conseil donné"],
  ["cmx7yblhv000zpsgvi7a3pgxd", "Niveau 3 · la Transmission · conduire un tadabbur guidé · un tadabbur conduit + un journal de guide écrit, avec un proche consentant"],
  ["cmx7yblhw0011psgvps66vtbr", "Niveau 3 · la Transmission · les trois couloirs de l'orientation · justification écrite + phrase d'orientation mémorisée"],
  ["cmx7yblhx0013psgvt287gjj0", "Niveau 3 · la Transmission · la charte de l'accompagnant · trois articles signés, montrés au référent, revus tous les six mois"],
  ["cmx7yblhy0015psgvsebpz1ah", "Niveau 3 · la Transmission · l'épreuve du réel · quatre rendez-vous, une personne réelle, consentement et gratuité"],
  ["cmx7yblhz0017psgv2wvbce85", "Niveau 3 · jalon final · la retraite du transmetteur · revenir boire à sa source : ses pratiques avant celles des autres"],

  // ─── qalb-salim-podcast : B (ados, metas réduites) + E (enfants, vides) ───
  ["cmx7yblib001xpsgvpm6l4p14", "ados · ghaflah · Al-Hashr 59:19 · 33× La ilaha illa Allah quand tu scrolles par défaut + compte des fois le lendemain"],
  ["cmx7yblic001zpsgvl1uao30p", "ados · tawakkul · At-Talaq 65:3 · deux colonnes puis feuille pliée + 3× Hasbunallahu wa ni'mal wakil"],
  ["cmx7yblij0021psgvwydfl195", "ados · sabr · Al-Baqarah 2:153 · s'asseoir avant de parler ou de taper + 10× Ya Sabur sur l'expiration"],
  ["cmx7yblil0023psgv20idkczr", "ados · shukr · Ibrahim 14:7 · la liste inversée, écrite à froid avant de regarder les stories"],
  ["cmx7yblin0025psgv1r3xm25y", "ados · tawāduʿ · Al-Isra 17:37 · chaque soir, nommer en un mot la démangeaison d'être vu — sans témoin"],
  ["cmx7yblio0027psgvvbdu2ko4", "ados · ikhlās · Al-Bayyinah 98:5 · une action invisible par jour : pas de caméra, pas de témoin"],
  ["cmx7yblip0029psgvi3bqrbhd", "ados · tafakkur · Al-Imran 3:190 · trois minutes de pensée tenue sur un seul objet — bougie, horloge ou souffle"],
  ["cmx7ybliq002bpsgvuaavctq7", "ados · dhikr · Ar-Ra'd 13:28 · la mise à jour du soir : dhikr lent, jamais la version démo avalée en quarante secondes"],
  ["cmx7yblir002dpsgvbzk1kwpt", "ados · muḥāsabah · Al-Hashr 59:18 · trois lignes de comptes le soir + réparation cochée : le film du plafond se ferme"],
  ["cmx7yblis002fpsgvpte1ysbn", "ados · 'afw · Al-A'raf 7:199 · pardon sans excuse demandée : un geste silencieux, jamais en public d'abord"],
  ["cmx7yblit002hpsgvlq5fbf56", "enfants · la lampe du cœur · Al-Hashr 59:19 · un « Subhanallah » la rallume · jeu : main sur la poitrine"],
  ["cmx7yblit002jpsgvggw9ehce", "enfants · la Rainette qui fait oublier · Al-Hashr 59:19 · le « Bismillah » à la porte la chasse · jeu : dessiner la Rainette de ta semaine"],
  ["cmx7ybliu002lpsgvbr619v6u", "enfants · le parapluie tawakkul · At-Talaq 65:3 · toi tu marches, le ciel Allah le tient · jeu : dessiner ton parapluie"],
  ["cmx7ybliw002npsgvblvflon0", "enfants · le petit volcan et le grand sabr · Al-Baqarah 2:153 · s'asseoir, l'eau, les mots d'après · jeu : dessiner ton volcan et sa pluie"],
  ["cmx7ybliw002ppsgv6vekr5fb", "enfants · le trésor des gratitudes · Ibrahim 14:7 · un Alhamdulillah précis vaut une pièce dorée · jeu : dessiner ton coffre, compter dimanche"],
  ["cmx7yblix002rpsgvmff0ov1r", "enfants · la fourmi et le coq · Al-Isra 17:37 · la gentillesse n'a pas besoin de micro · jeu : dessiner la fourmi qui porte"],
  ["cmx7ybliz002tpsgvm4t7p76v", "enfants · le secret magnifique · Al-Bayyinah 98:5 · donner sans tambours ni fanfare · jeu : dessiner le cadeau invisible, cadenas fermé"],
  ["cmx7yblj0002vpsgv4hqnt3tm", "enfants · le pardon qui allège les poches · Al-A'raf 7:199 · poser le caillou, prévenir un adulte · jeu : dessiner tes poches avant/après"],

  // ─── comptabilite-podcast : adultes (12), ados (10), enfants (8) ───
  ["cmx7yblj2002xpsgvb9d0hgx3", "adultes · trois registres, pas un · le carnet météo, pas le cahier de péchés · duʿā « fais-moi voir mes comptes avant le Grand Compte »"],
  ["cmx7yblj4002zpsgvdvwxz5jc", "adultes · registre 1 : les actes, sans maquillage · le registre ne juge pas, il refuse de rhabiller · duʿā « donne-moi les yeux qui ne fuient pas »"],
  ["cmx7yblj60031psgvwlnbxe1f", "adultes · registre 2 : la météo du cœur · quarante secondes, toujours au même endroit de la page · duʿā « apprends-moi ma propre météo »"],
  ["cmx7yblj80033psgv8bwtwt2h", "adultes · registre 3 : les dettes invisibles · une dette écrite pèse moins qu'une dette pensée · duʿā « aide-moi à solder mes dettes avec précision »"],
  ["cmx7yblj90035psgvrhb2iyia", "adultes · la clôture espérance · se coucher sans s'accuser : la journée se ferme par l'espérance, pas par le proc · duʿā « accueille mes manques »"],
  ["cmx7yblja0037psgvg06nbkwi", "adultes · l'inspection des codes du vendredi · relire sept jours, débusquer les mots qui reviennent · duʿā « fais-moi voir mes récurrences »"],
  ["cmx7ybljc0039psgvqs488y9d", "adultes · la règle du couple : zéro trophée · on ne tient jamais le registre de l'autre · duʿā « deux comptes séparés et une même couverture »"],
  ["cmx7ybljd003bpsgvz9wnzir3", "adultes · le tiroir sacré · ce qu'on ne peut pas traiter ce soir mérite une date, pas un oubli · duʿā « garde ce que je ne peux pas encore tenir »"],
  ["cmx7ybljf003dpsgvnpeqaq1u", "adultes · le mini-carnet de l'épouse · règle R5 : chaque membre tient son registre, et un registre lu n'est plus un registre"],
  ["cmx7ybljg003fpsgvur6p5og1", "adultes · la règle des 24 heures · à chaud on écrit des verdicts, à froid des faits — la page attend un jour · duʿā « attends que j'aie refroidi »"],
  ["cmx7ybljh003hpsgvc3sjoy76", "adultes · le mode minimum · une ligne par temps d'orage vaut une page parfaite qui n'arrive jamais · duʿā « fais tenir ma pratique »"],
  ["cmx7yblji003jpsgv5k58nore", "adultes · l'autonomie · la route s'apprend avec un guide, se tient sans lui · règle R5 : le registre ne se prête pas · duʿā « reçois cette pratique comme un début »"],
  ["cmx7ybljk003lpsgvu0sbmrt4", "ados · le carnet météo, pas le cahier de péchés · Ash-Sharh 94:5-6 · ce soir : poser ta journée, une ligne honnête"],
  ["cmx7ybljl003npsgv32gvw8ra", "ados · les 3 questions du soir · Al-Ma'idah 5:1 · « remplissez vos engagements » · une ligne honnête par soir"],
  ["cmx7ybljn003ppsgvepojnwxs", "ados · l'inspection douce du vendredi · Al-Hashr 59:18 · relire la semaine en cinq minutes — la première conclusion est la fausse"],
  ["cmx7ybljo003rpsgv9g5p2fml", "ados · le téléphone est une porte · An-Nur 24:30 · compter les déverrouillages « sans raison », un trait par déverrouillage"],
  ["cmx7ybljq003tpsgvx0cmfsb3", "ados · la réputation et les likes · noter la raison exacte de l'envie de poster · ta valeur n'a pas de compteur"],
  ["cmx7ybljr003vpsgv9gnmaq42", "ados · l'envie et les réseaux · An-Nisa 4:32 · deux lignes par soir : l'envie, puis ta part à toi"],
  ["cmx7ybljs003xpsgv3q6tjdwp", "ados · le délai colère · dix secondes entre la rage et la réponse · un raté noté travaille pour toi, un raté caché pour personne"],
  ["cmx7yblju003zpsgvbayemzpf", "ados · tenir sans envie · le jour cinq et sa question « à quoi ça sert » · sept mots suffisent à garder le fil"],
  ["cmx7ybljv0041psgvxomlz7zg", "ados · les sens gouvernés · Ghafir 40:19 · la douane du cœur : noter ce qui entre par les yeux et les oreilles"],
  ["cmx7ybljx0043psgvmxmv3146", "ados · présence et suffisance · An-Nahl 16:97 · montrer sa semaine réelle · le contrat de vingt et un jours, signé de ta main"],
  ["cmx7ybljy0045psgv4dplw09c", "enfants · le château du cœur · tu en es le gardien · duʿā « Mon Seigneur, éclaire mon cœur »"],
  ["cmx7yblk00047psgv9efsm786", "enfants · les gardiens des cinq portes · yeux, oreilles, bouche, mains, pieds · duʿā « garde ma langue et mon cœur »"],
  ["cmx7yblk10049psgv1ql8oi5v", "enfants · la graine du matin · choisir ce qu'on fait pousser dans son cœur · duʿā « fais pousser ce que je sème de beau »"],
  ["cmx7yblk2004bpsgviiz9tii2", "enfants · le bain du soir · trois petites gouttes pour laver la journée · duʿā « Seigneur, lave ma journée — je m'endors en paix »"],
  ["cmx7yblk4004dpsgvhkcqztan", "enfants · le détective du vendredi · la loupe pour voir, pas pour se punir · duʿā « Seigneur, aide-moi à me connaître »"],
  ["cmx7yblk5004fpsgvf9pyfrg0", "enfants · le volcan et l'eau froide · dix gouttes et le nom doux du Plus Patient · duʿā : répéter le nom pendant les gouttes"],
  ["cmx7yblk6004hpsgvt85hnxbh", "enfants · le miroir des amis · tes amis montrent quelque chose de toi · duʿā « Seigneur, entoure-moi de bons amis »"],
  ["cmx7yblk8004jpsgv97v9bhv5", "enfants · la lampe d'espérance · la lampe du sommet ne s'éteint jamais · duʿā « Seigneur, garde ma lampe allumée »"],

  // ─── alchimie-podcast : A (21), C (10), D (8) — réfs du script uniquement ───
  ["cmx7yblka004lpsgvgjsfq9x2", "trauma · le refuge sécurisant · 13:28, 9:40 · refuge intérieur mobilisable en dix minutes · preuve notée avant/après sur dix"],
  ["cmx7yblkb004npsgv819ha5q3", "anxiété · la présence apaisante · 65:2-3, 13:28 · un protocole à la main dès la prochaine montée — métro, appel, réveil"],
  ["cmx7yblkc004ppsgv3oqi1nwa", "dépression · l'aube après la nuit · 93:3, 93:4-5, 12:86 · le protocole d'aube : structure minimum pour les jours à zéro énergie"],
  ["cmx7yblkd004rpsgv6wvw50b5", "colère · le miroir relationnel · 3:134 · les quatre-vingt-dix secondes + deux lignes au carnet : déclencheur, ce que le miroir a montré"],
  ["cmx7yblkf004tpsgv6lm412hx", "estime de soi · le miroir intérieur · 16:97, 2:286 · te voir juste, fait par fait — un procès-verbal, jamais un verdict"],
  ["cmx7yblkh004vpsgval3w1z61", "deuil · la mer de l'âme · 12:86, 93:4-5 · la traversée : quinze minutes hebdo avec son deuil, pour qu'il quitte les nuits"],
  ["cmx7yblki004xpsgvzcse4mf8", "peur · le spectre · 9:40, 65:2-3 · le démasquage en cinq pas · la taille du monstre notée avant/après sur dix"],
  ["cmx7yblkj004zpsgvca8kesyl", "solitude · le retour à soi · 57:4 · le rendez-vous avec soi : jeudi après jeudi, le battant s'apprend"],
  ["cmx7yblkk0051psgv4hvjhl1m", "addictions · la carte des soifs · 13:28, 71:10-11 · lire la soif, reloger la régulation · tension notée avant/après"],
  ["cmx7yblkl0053psgvxv0fd8wt", "burnout · le réallumage · 2:286, 16:97 · trois gestes par jour pendant une semaine — l'ordre des opérations compte"],
  ["cmx7yblkm0055psgv75awy05j", "culpabilité · la dette et le don · 39:53, 66:8 · trier la culpabilité utile (réparable) de la boucle — date et geste"],
  ["cmx7yblkn0057psgv6635icx1", "fana · l'assise centrale · 55:26-27 · le sol de tous les protocoles · à la fin, un mot au carnet : gris, calme, lourd, net"],
  ["cmx7yblko0059psgveg347d1v", "tajallī · la seule question · 38:29 · une question chaque matin, dix minutes · vérifier si le texte a changé un geste"],
  ["cmx7yblkp005bpsgvqgth7olg", "munājāt · cinq lignes du soir · 40:60 · l'intimité mise par écrit — une ligne incomplète vaut une ligne complète"],
  ["cmx7yblkq005dpsgv8z6wccvo", "béance courte · le seuil · 24:35 · trente secondes à chaque porte, des dizaines de fois par jour"],
  ["cmx7yblks005fpsgvvhlltqlu", "dhikr du cœur · version débutant · 2:152 · cinq minutes deux fois par jour · compter les retours, jamais les départs"],
  ["cmx7yblkt005hpsgvo0cdvhxn", "qiyām · trois segments · 17:79, 20:25-26 · la veillée découpée pour les vies réelles : trois tailles, une progression"],
  ["cmx7yblku005jpsgv9kqa7cgn", "tawba · trois actes · 66:8, 39:53 · arrêt, réparation, reprise — la colonne « retours » du carnet"],
  ["cmx7yblku005lpsgvsl06us64", "istighfār · le double lavage · 71:10-11 · deux minutes matin et soir — le rinçage de la journée"],
  ["cmx7yblkw005npsgvqs2pncxe", "shukr · le carnet de grâces · 14:7 · quatre minutes le matin, trois grâces écrites, dont une minuscule"],
  ["cmx7yblkx005ppsgvkrc93gae", "tawakkul · la recentralisation · 9:129, 3:173 · lâcher après avoir tout fait — le courrier confié quitte la chambre"],
  ["cmx7yblky005rpsgv98ujdqtt", "ados · la météo du cœur · 13:28 · trois relevés par jour : soixante secondes, un mot par fois"],
  ["cmx7yblky005tpsgvz0d14on2", "ados · la tristesse déguisée en fatigue · 12:86 · quinze minutes le soir, une page — nommer le chagrin"],
  ["cmx7yblkz005vpsgvd4nv3rma", "ados · la colère qui sort par les objets · 3:134 · quatre-vingt-dix secondes + la ligne « l'objet qui a payé aujourd'hui »"],
  ["cmx7ybll0005xpsgvcy938qt9", "ados · la peur du dimanche soir · 26:62 · le rituel de dix minutes, dimanche 21h — rendre à lundi sa taille réelle"],
  ["cmx7ybll1005zpsgvow0qitwr", "ados · la honte derrière l'humour · 7:23 · dix minutes ce soir : la vraie version de l'histoire, à la lumière"],
  ["cmx7ybll20061psgvhdavlcri", "ados · l'envie, cartographe des manques · 4:32 · trois colonnes le soir · « Allāhumma bārik » pour couper le fil"],
  ["cmx7ybllb0063psgvwt03ov1d", "ados · la joie cachée · 10:58 · sept jours : une joie notée, dite à voix haute à une personne dans les 24 h"],
  ["cmx7ybllc0065psgvn2qs5io6", "ados · la brume · 93:3 · cinq sens, une ligne chacun, sept matins — le seul détail qui sonne, encerclé"],
  ["cmx7yblld0067psgvd39hhfki", "ados · l'inquiétude qui porte un prénom · 28:7 · trois minutes par soir : papier, boîte, « confié » au dos"],
  ["cmx7ybllf0069psgv3nhm6a1w", "ados · la crue · 2:286 · le tri de douze minutes — trois émotions nommées pèsent moins qu'une pelote nouée"],
  ["cmx7ybllg006bpsgvw8qplaft", "dettes invisibles · 59:18 · l'inventaire daté : trente minutes, jusqu'à douze noms, lettres A-R-D-L"],
  ["cmx7ybllh006dpsgvrk84kgfj", "la demande propre · rapporté par al-Bukhārī et Muslim · trois phrases : le fait, le tort, la liberté · échéance de quarante-huit heures"],
  ["cmx7yblli006fpsgv46oiw7zo", "la réparation déplacée · 39:53 · rendre au nom de — un acte daté dans les sept jours"],
  ["cmx7ybllm006hpsgv8gm4jeo9", "les paroles jamais dites · 17:24 · la lettre de ce soir, vingt minutes — puis une phrase dite en face si c'est possible"],
  ["cmx7yblln006jpsgv0x2eds1z", "ce qu'on nous doit · 42:40 · le registre du droit : une demande écrite, sept jours — récupérer ou classer, jamais ruminer"],
  ["cmx7ybllo006lpsgvffkohcrq", "pardonner sans excuse ni réconciliation · 24:22 · quatre lignes écrites, relues à voix haute trois matins"],
  ["cmx7ybllp006npsgvgpi8p65s", "la dette envers soi · 91:9-10 · trois promesses listées, une rendue en sept jours — « on est quittes pour celle-là »"],
  ["cmx7ybllq006ppsgva7wut4pp", "la clôture · 59:10 · rituel de quarante minutes : marquer chaque nom, déposer ce qui reste, dater la clôture"],
];

async function main() {
  const ids = METAS.map(([id]) => id);
  const eps = await db.podcastEpisode.findMany({ where: { id: { in: ids } }, include: { show: true } });
  const byId = new Map(eps.map((e) => [e.id, e]));
  if (byId.size !== ids.length) throw new Error(`IDs inconnus : ${ids.filter((i) => !byId.has(i)).join(", ")}`);

  let ecrites = 0;
  const perShow = new Map<string, number>();
  for (const [id, meta] of METAS) {
    const e = byId.get(id)!;
    // Contrôles avant écriture
    if (meta.length <= 25) throw new Error(`${e.code} : meta trop courte (${meta.length}c)`);
    if (/\n|<[^>]+>/.test(meta)) throw new Error(`${e.code} : meta multi-ligne ou HTML`);
    if (/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(meta)) throw new Error(`${e.code} : emoji`);
    const refsScript = new Set(strip(e.script).match(/\d+:\d+(?:-\d+)?/g) || []);
    for (const r of meta.match(/\d+:\d+(?:-\d+)?/g) || []) {
      if (!refsScript.has(r)) throw new Error(`${e.code} (${e.show.slug}) : réf ${r} absente du script — invention interdite`);
    }
    if (e.meta.trim() === meta) continue; // déjà écrit
    await db.podcastEpisode.update({ where: { id }, data: { meta } });
    ecrites++;
    perShow.set(e.show.slug, (perShow.get(e.show.slug) || 0) + 1);
  }
  console.log(`✓ ${ecrites} metas réécrites (cibles ${METAS.length}) :`);
  for (const [slug, n] of perShow) console.log(`  - ${slug}: ${n}`);
}
main().then(() => db.$disconnect());
