/**
 * TASK 2-bis — Masterclass : replay/PDF restants, boilerplate « tradition spirituelle »,
 * sections Questions-réponses manquantes, pauses manquantes avec retiming.
 *
 * NE TOUCHE PAS à mc-stress-travail-tawakkul, mc-jeune-trente-jours-clarte, src/, autres tables.
 * Exécution : cd /home/z/my-project && bun prisma/audit-fix/fix-task-2bis-mc.ts
 * Rapport : prisma/audit-fix/out-fix-2bis.json + stdout.
 */
import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';

const db = new PrismaClient();

const A1 = '\u2019'; // ’ apostrophe typographique
const A2 = '\u0027'; // ' apostrophe droite

interface Seg { t: string; title: string; objective?: string; content: string }
interface McRow {
  id: string; slug: string; title: string; tagline: string; method: string;
  promise: string; forWho: string; audience: string; duration: number;
  outcomes: string; bonus: string; segments: string; search: string;
}

/* ── utilitaires ── */

function norm(s: string): string {
  return s
    .replace(/<[^>]+>/g, ' ')
    .replace(/&apos;|&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;/g, ' ')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}
function deaccent(s: string): string {
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim();
}
function rebuildSearch(r: McRow, bonus: string[], segs: Seg[]): string {
  let outcomes: string[] = [];
  try { outcomes = JSON.parse(r.outcomes); } catch { outcomes = r.outcomes ? [r.outcomes] : []; }
  const base = [
    r.title, r.tagline, r.method, r.promise, r.forWho, r.audience,
    outcomes.join(' '), bonus.join(' '),
    segs.map((s) => s.title + ' ' + (s.objective || '') + ' ' + s.content).join(' '),
  ].join(' ');
  return norm(base) + ' ' + deaccent(norm(base));
}
/** Style d'apostrophe dominant du contenu existant de la MC. */
function apostropheStyle(bonus: string[], segs: Seg[]): string {
  let c1 = 0, c2 = 0;
  const hay = bonus.join(' ') + ' ' + segs.map((s) => s.content).join(' ');
  for (const ch of hay) { if (ch === A1) c1++; else if (ch === A2) c2++; }
  return c2 > c1 ? A2 : A1;
}
/** Adapte un texte rédigé avec ’ au style de la MC. */
function adapt(text: string, style: string): string {
  return style === A2 ? text.split(A1).join(A2) : text;
}
function parseT(t: string): [number, number] {
  const m = t.trim().match(/^(\d{1,2}):(\d{2})\s*—\s*(\d{1,2}):(\d{2})$/);
  if (!m) throw new Error('t illisible : ' + t);
  return [parseInt(m[1], 10) * 60 + parseInt(m[2], 10), parseInt(m[3], 10) * 60 + parseInt(m[4], 10)];
}
function fmtT(min: number): string {
  return String(Math.floor(min / 60)).padStart(2, '0') + ':' + String(min % 60).padStart(2, '0');
}
function mustOnce(hay: string, needle: string, where: string) {
  const n = hay.split(needle).length - 1;
  if (n !== 1) throw new Error('Chaine attendue 1 fois, trouvée ' + n + ' fois : ' + where + ' :: ' + needle.slice(0, 80));
}

/* ── 1. REPLAY / PDF restants ──
   Règle : rien n'est enregistré → 0 « replay ». Les mentions (PDF) ne restent que si le
   document correspond au livret participant / guide d'animation / logistique / fiche de vente. */

const BONUS_FIX: Record<string, Array<{ old: string; new: string }>> = {
  'mc-ramadan-preparer-son-coeur': [
    { // séance complète pas-à-pas = livret participant (un des 4 PDF réels) → (PDF) gardé
      old: 'PDF de la séance complète en pas-à-pas (quatre étapes)',
      new: 'Le livret participant : la séance pré-Ramadan complète en pas-à-pas — quatre étapes (PDF)',
    },
    { // checklist ≠ un des 4 documents → reword sans mention PDF
      old: 'Checklist de l\u2019escalier des 15 jours (PDF imprimable)',
      new: 'La checklist de l\u2019escalier des quinze jours — quinze marches, une case par soir, à garder près du cahier',
    },
    { // replay → livrable réel
      old: 'Replay disponible 30 jours',
      new: 'Le guide d\u2019animation : le déroulé de la séance minute par minute, prêt à projeter',
    },
  ],
  'mc-stress-au-travail-sakina': [
    { // fiche protocole ≠ un des 4 documents → (PDF) retiré, fiche conservée
      old: 'La fiche protocole : respiration de rescue, trois lignes, ancrages — une page à garder au bureau (PDF).',
      new: 'La fiche protocole : respiration de rescue, trois lignes, ancrages — une page à garder au bureau.',
    },
    { // replay → livrable réel
      old: 'Le replay de la session avec la pratique guidée indexée dans le temps.',
      new: 'Le guide d\u2019animation : la pratique guidée de rescue minutée, prête à projeter pendant la session.',
    },
  ],
};

const SEGMENT_FIX: Array<{ slug: string; old: string; new: string }> = [
  { // « replay » dans un segments
    slug: 'mc-ramadan-preparer-son-coeur',
    old: '; le replay reste disponible trente jours.',
    new: '; le livret participant garde la séance entière en pas-à-pas.',
  },
  { // « PDF » dans un segments → document réel nommé
    slug: 'mc-parent-serenite-education',
    old: 'Ces scripts rejoignent le PDF livré avec la séance',
    new: 'Ces scripts rejoignent le livret participant livré avec la séance',
  },
];

/* ── 2. BOILERPLATE — 21 variantes uniques d'inclusion non-apologétique ──
   Fonction conservée : inclure l'athée/l'agnostique sans exclure le croyant.
   Ancrage : le thème de chaque MC. Aucune variante ne contient « tradition spirituelle ». */

const BOILER_OLD: Record<string, string> = {
  'mc-tristesse-retrouver-la-lumiere':
    'Une tradition spirituelle connaît la nuit et l\u2019aube — si c\u2019est la vôtre, elle accompagnera la remise en route ; rien ne l\u2019exige : la lumière du matin agit sur tout corps, croyant ou non.',
  'mc-colere-apaiser-le-feu':
    'Si une tradition spirituelle vous accompagne, elle parle elle aussi de la colère — jamais de la laisser conduire ; cette séance ne demande aucune croyance : la descente se fait par le corps.',
  'mc-culpabilite-auto-compassion':
    'Si une tradition spirituelle a façonné votre voix intérieure, elle peut la relire avec moins de dureté — mais le mécanisme qui suit ne l\u2019exige pas : la formule de l\u2019allié parle à tout le monde.',
  'mc-deuil-traverser-la-perte':
    'Aucun prérequis culturel ni religieux ; si vous avez une tradition spirituelle, elle pourra nourrir votre pratique — sinon la méthode tient entièrement par elle-même.',
  'mc-estime-de-soi-solide':
    'Si une tradition spirituelle a nourri votre image de vous, elle peut nourrir les preuves qui suivent — rien ne l\u2019exige : une preuve datée se vérifie quelle que soit votre conviction.',
  'mc-burnout-recuperer-l-energie':
    'Si une tradition spirituelle est la vôtre, elle connaît le repos comme un don — ce bloc ne l\u2019exige pas : la cuve se remplit aussi par le protocole seul, quelles que soient vos convictions.',
  'mc-meditation-construire-sa-pratique':
    'Si une tradition spirituelle prie ou médite déjà, vous avez une familiarité avec le silence — sinon, aucune lacune : l\u2019attention s\u2019entraîne comme un muscle, sans confession requise.',
  'mc-rituel-matin-soir-ancrage':
    'Si une tradition spirituelle a déjà des heures fixes, greffez-y les gestes qui suivent — sinon, votre réveil suffit : l\u2019ancrage tient au corps, pas au calendrier.',
  'mc-lacher-prise-art-d-accepter':
    'Si une tradition spirituelle vous apprend à remettre, elle a déjà pratiqué le lâcher-prise — cette séance ne l\u2019exige pas : la défusion agit sur la pensée, quel que soit le cadre qui la porte.',
  'mc-habitudes-40-jours':
    'Une tradition spirituelle sait ce que la répétition construit — la constance y est déjà une langue ; ce plan ne l\u2019exige pas : la boucle signal-routine-récompense fonctionne pour tout le monde.',
  'mc-parler-en-public-presence':
    'Une tradition spirituelle peut porter votre voix — la faire parler pour quelque chose de plus grand ; ici rien n\u2019est requis : le trac se traverse par le souffle, la posture et les paliers.',
  'mc-reussite-equilibre-ambition':
    'Si une tradition spirituelle mesure autrement la réussite, elle reconnaîtra la revue qui suit — aucune n\u2019est demandée : cinq valeurs écrites à la main suffisent à tenir la frontière.',
  'mc-confiance-assertivite-travail':
    'Une tradition spirituelle peut nourrir votre assertivité — la douceur y trouve des racines anciennes ; ici, rien n\u2019est requis : le script tient par sa structure, pas par la foi qu\u2019on y met.',
  'mc-energie-pro-prevenir-burnout':
    'Une tradition spirituelle peut porter le sens du travail — ici, aucune n\u2019est demandée : l\u2019ingénierie du repos s\u2019applique au corps, quel que soit le sens que vous donniez à vos journées.',
  'mc-leadership-conscient':
    'Une tradition spirituelle peut éclairer votre manière de diriger — le service y trouve des racines anciennes ; rien de tel n\u2019est demandé ici : l\u2019architecture du rôle tient par ses règles écrites.',
  'mc-abondance-mental-argent':
    'Si une tradition spirituelle traverse votre vie, elle a sa place ici — mais rien de ce qui suit ne l\u2019exige : la provision se compte avant de se confier, et le mécanisme fonctionne seul.',
  'mc-decider-clarte-mentale':
    'Une tradition spirituelle a sa place dans une décision — la consultation, le silence avant de trancher ; cette méthode ne l\u2019exige pas : les critères écrits font le travail, quelle que soit votre conviction.',
  'mc-parent-serenite-education':
    'Si une tradition spirituelle rythme votre foyer, elle a déjà sa place dans les rituels qui suivent — rien n\u2019est exigé : le parent calme est un mécanisme, et un mécanisme ne demande pas de morale.',
  'mc-couple-connexion-profonde':
    'Si une tradition spirituelle porte votre couple, elle reconnaîtra les gestes qui suivent ; sinon, rien à ajouter — la connexion se répare par des gestes ordinaires, pas par des convictions partagées.',
  'mc-pardon-se-liberer':
    'Si une tradition spirituelle porte votre pardon, elle sait qu\u2019il décharge avant de réconcilier — ce protocole ne l\u2019exige pas : le ressentiment pèse pour tout le monde, la lettre travaille pour tous.',
  'mc-ecrans-sans-esclavage':
    'Si une tradition spirituelle compte pour vous, elle sait ce que voler l\u2019attention veut dire — cette séance ne s\u2019appuie sur rien de tel : la friction agit sur les mains, quelles que soient vos croyances.',
};

const BOILER_NEW: Record<string, string> = {
  'mc-tristesse-retrouver-la-lumiere': // deuil de l'élan vital — la lumière du matin
    'Si vos matins portent déjà une prière ou un verset, placez la pratique qui suit juste après — elle s\u2019y greffe sans frottement ; si vos matins sont simplement vos matins, la lumière du matin agit sur l\u2019humeur de tout corps, croyant ou non.',
  'mc-colere-apaiser-le-feu': // le feu
    'Vous priez peut-être chaque jour — alors vous savez qu\u2019aucun texte de foi ne laisse la colère conduire ; vous ne priez pas — le protocole tient le même cap : la descente se fait par le corps, en quatre-vingt-dix secondes.',
  'mc-culpabilite-auto-compassion': // la voix intérieure
    'Votre voix intérieure a été formée dans une école religieuse, humaniste ou dans aucune — peu importe : la formule de l\u2019allié parle à toutes les éducations ; vous n\u2019avez à croire en rien, seulement à tester les mots.',
  'mc-deuil-traverser-la-perte': // traverser la perte
    'Quelle que soit votre foi — grande, discrète ou absente — les appuis qui suivent fonctionnent par eux-mêmes ; le rituel religieux s\u2019ajoute au protocole s\u2019il compte pour vous, et le protocole tient s\u2019il ne compte pas.',
  'mc-estime-de-soi-solide': // les preuves datées
    'Une conviction religieuse peut redire votre valeur d\u2019une autre voix — gardez-la si elle vous porte ; la méthode ici est plus sobre : huit preuves datées, vérifiables par quiconque, quelle que soit votre confession.',
  'mc-burnout-recuperer-l-energie': // la cuve qui se remplit
    'Vous pouvez aborder le repos comme un don reçu, ou simplement comme un besoin physiologique — la séance avance pareillement : la cuve se remplit par le protocole, pas par le vocabulaire qui l\u2019accompagne.',
  'mc-meditation-construire-sa-pratique': // le silence, le muscle de l'attention
    'Pratiquants du silence de longue date, vous reconnaîtrez le terrain ; venus de nulle part, vous ne manquez de rien : l\u2019attention s\u2019entraîne comme un muscle, et un muscle ne consulte aucun credo.',
  'mc-rituel-matin-soir-ancrage': // les heures fixes, l'ancrage au corps
    'Si vos heures sont déjà rythmées par une pratique de prière, greffez-y les gestes qui suivent — sinon, votre réveil suffit : l\u2019ancrage se loge dans le corps, il ne demande ni heures canoniques ni vocabulaire.',
  'mc-lacher-prise-art-d-accepter': // remettre, déposer
    'Remettre, confier, déposer le poids : des siècles de pratique religieuse connaissent ce geste ; ici la défusion fait le même travail sans métaphysique — vous pouvez la pratiquer sans rien croire, elle démêle pareillement.',
  'mc-habitudes-40-jours': // la répétition
    'La répétition est une langue que les pratiques de foi parlent depuis des siècles — ce plan la parle à son tour, avec des cases à cocher ; la boucle signal-routine-récompense ne consulte aucune croyance.',
  'mc-parler-en-public-presence': // la voix, le trac
    'Votre voix peut être portée par une foi, un idéal ou rien de nommé — la séance ne tranche pas : le trac se traverse par le souffle, la posture et les paliers, quel que soit ce qui vous fait tenir debout.',
  'mc-reussite-equilibre-ambition': // la frontière des valeurs
    'Cinq valeurs écrites à la main : certains les puisent dans leur foi, d\u2019autres dans une éducation, aucune source n\u2019est demandée — la frontière tient dès que les mots sont les vôtres, vérifiables chaque vendredi.',
  'mc-confiance-assertivite-travail': // la douceur et la fermeté
    'La douceur et la fermeté ont des racines anciennes dans toutes les traditions, et dans aucune ; ici le script suffit — il tient par sa structure, que vous y mettiez une foi ou seulement de l\u2019entraînement.',
  'mc-energie-pro-prevenir-burnout': // le sens du travail
    'Le sens du travail peut venir d\u2019une vocation, d\u2019une conviction ou du salaire qui nourrit une famille — l\u2019ingénierie du repos s\u2019applique pareillement : le corps ne lit pas vos motivations, il répond aux cycles.',
  'mc-leadership-conscient': // diriger comme un service
    'Diriger comme un service — l\u2019idée a traversé les siècles dans tous les vocabulaires, sacrés ou laïques ; ici elle se décline en règles écrites, qui fonctionnent sans référent sacré et sans serment.',
  'mc-abondance-mental-argent': // la provision
    'Compter sa provision avant de la confier — le geste est familier aux croyants comme aux autres ; la séance n\u2019exige aucun vocabulaire : les seuils écrits font leur travail, quelle que soit votre voie.',
  'mc-decider-clarte-mentale': // la consultation avant de trancher
    'La consultation avant de trancher traverse toutes les traditions — et elle a aussi une version laïque : les critères écrits ; la méthode ne vous demande rien de plus que quatre lignes honnêtes sur une feuille.',
  'mc-parent-serenite-education': // le foyer
    'Votre foyer a peut-être ses rituels de foi, ou seulement ceux du bain et du coucher — les deux supports conviennent : le parent calme est un mécanisme, et un mécanisme s\u2019installe dans n\u2019importe quelle maison.',
  'mc-couple-connexion-profonde': // les gestes ordinaires
    'Une foi partagée porte un couple ; une absence de foi aussi, quand les gestes sont clairs — la connexion se répare par des actes ordinaires, et ces actes parlent à toutes les convictions comme à leur absence.',
  'mc-pardon-se-liberer': // décharger avant de réconcilier
    'Dans les rituels religieux comme dans ce protocole, l\u2019ordre est le même : décharger d\u2019abord, réconcilier peut-être ; aucune croyance n\u2019est demandée pour écrire la lettre — le poids soulevé est le même pour tous.',
  'mc-ecrans-sans-esclavage': // l'attention volée
    'L\u2019attention confiée, l\u2019attention volée — le vocabulaire spirituel nomme ce que la psychologie décrit aussi ; ici aucune des deux langues n\u2019est imposée : la friction agit sur les mains, et les mains n\u2019ont jamais eu de religion.',
};

/* ── 3. Q&R manquants — 13 MC, section ajoutée à la FIN du dernier segment ── */

const QR_TEXTS: Record<string, string> = {
  'mc-rituel-matin-soir-ancrage':
    '<br><br><strong>Questions-réponses.</strong> Trois questions qui reviennent chaque fois qu\u2019un rituel s\u2019installe, avec les réponses à donner sans hésiter. « Et si je saute un soir — tout est perdu ? » — non : le plan ne connaît pas la dette ; la feuille reprend au lendemain, sans double rattrapage, et la case du matin se coche même si le soir a manqué. « Matin ou soir : si je ne tiens qu\u2019un seul des deux ? » — le matin d\u2019abord ; l\u2019ancrage posé tôt porte la journée entière, le soir se rajoute quand la maison le permet. « Combien de temps avant que ce soit automatique ? » — comptez trois semaines pour le geste, davantage pour l\u2019envie ; l\u2019automatisme se repère le jour où vous le faites sans l\u2019avoir décidé. « Faut-il un espace dédié, un coussin, une bougie ? » — non : la chaise de la cuisine suffit ; le matériel diffère l\u2019habitude, et l\u2019habitude n\u2019attend aucun matériel.',
  'mc-lacher-prise-art-d-accepter':
    '<br><br><strong>Questions-réponses.</strong> Trois objections franches, entendues à chaque session, et les réponses courtes à leur donner. « Le lâcher-prise, n\u2019est-ce pas renoncer à changer les choses ? » — non : on lâche la rumination, jamais l\u2019action ; l\u2019action qui vient après un lâcher est plus nette, parce qu\u2019elle n\u2019est plus braquée. « La pensée revient aussitôt après la défusion — est-ce un échec ? » — elle reviendra toujours, c\u2019est son métier ; la compétence est de la laisser repartir, cent fois s\u2019il le faut, chaque retour comptant comme une répétition. « Puis-je utiliser cela au travail, devant d\u2019autres ? » — oui, en version silencieuse : nommez la pensée dans votre tête, soufflez une fois, reprenez le geste en cours — personne ne voit rien. « La défusion marche-t-elle sur les pensées les plus dures ? » — elle aide à passer, elle ne remplace pas un suivi : idées noires ou souffrance ancienne appellent d\u2019abord un professionnel, et le protocole continue à côté.',
  'mc-parler-en-public-presence':
    '<br><br><strong>Questions-réponses.</strong> Trois questions que la salle pose toujours à ce point de la journée. « Combien d\u2019expositions par semaine ? » — trois petites valent mieux qu\u2019une grande : le corps apprend par répétitions rapprochées, pas par exploits espacés. « Et si le trac monte malgré tout pendant que je parle ? » — tenez le souffle lent et la posture plantée : les signaux de sortie fonctionnent encore au pic, ils demandent juste plus de secondes. « Faut-il apprendre son texte par cœur ? » — non ; la structure en trois temps suffit, et le mot à mot referait du trac : parlez la structure, la phrase viendra. « Et si je perds le fil en plein propos ? » — revenez à la structure : nommez la partie où vous en êtes, une respiration de silence, et continuez ; le public pardonne le silence, rarement la précipitation.',
  'mc-reussite-equilibre-ambition':
    '<br><br><strong>Questions-réponses.</strong> Trois questions fréquentes à ce stade, et les réponses qui tiennent en une phrase. « Ma semaine a tout dérapé — la revue reste utile ? » — c\u2019est exactement son poste : sept jours de dérive se lisent en vingt minutes, sans procès ni replanification complète. « Et si mon entourage trouve que je travaille toujours ? » — montrez la frontière écrite plutôt que de la défendre : cinq valeurs, des créneaux fermés ; un cap visible rassure plus qu\u2019une promesse. « Faut-il viser moins haut pour tenir ? » — non : visez aussi haut avec une revue hebdomadaire ; c\u2019est la vitesse de correction qui change le coût, pas l\u2019ambition. « La revue tombe un vendredi chargé — puis-je la déplacer ? » — oui, à un jour fixe de remplacement, noté dans le même agenda ; ce qui compte est l\u2019ancrage hebdomadaire, pas le jour précis.',
  'mc-confiance-assertivite-travail':
    '<br><br><strong>Questions-réponses.</strong> Trois questions qui montent toujours après le premier DESC tenté. « Et si l\u2019autre réagit mal à mon script ? » — prévu : vous restez sur les faits, formulés une seule fois ; sa réaction appartient à son territoire, pas à votre performance. « Dire non à un supérieur, quel risque ? » — le DESC ne refuse pas la mission, il arbitre en surface : posez le coût réel et proposez une alternative dans la même phrase ; personne ne démissionne pour avoir posé un chiffre. « Combien de temps avant de sentir l\u2019assurance ? » — le corps répond dès la première semaine d\u2019ancrage ; l\u2019assurance suit les actes, elle ne les précède jamais. « Le DESC marche-t-il aussi avec un client difficile ? » — souvent mieux qu\u2019avec un collègue : les faits datés désamorcent la charge émotionnelle ; gardez la même structure et ralentissez le débit.',
  'mc-energie-pro-prevenir-burnout':
    '<br><br><strong>Questions-réponses.</strong> Trois questions récurrentes au moment de passer du plan à l\u2019exécution. « Couper dix minutes en pleine journée, est-ce réaliste chez moi ? » — testez une seule coupure aujourd\u2019hui, réunion ou pas ; une coupure tenue vaut mieux que trois rêvées, et elle fait ses preuves sur l\u2019audit. « Mon métier n\u2019offre aucune fenêtre — que faire ? » — la fenêtre se fabrique : dix minutes avant l\u2019entrée en réunion ou juste après la dernière tâche lourde ; l\u2019audit d\u2019énergie vous dit où elle coûte le moins. « Comment reconnaître une fatigue banale d\u2019un signal d\u2019alerte ? » — la fatigue banale répond à une nuit ; celle qui survit à deux nuits et un week-end s\u2019inscrit dans le plan de prévention, et l\u2019avis médical n\u2019en est jamais exclu. « Le café, avant ou après la coupure ? » — après la coupure si possible : une récupération sans stimulant descend plus bas, et la montée qui suit est plus nette au retour.',
  'mc-leadership-conscient':
    '<br><br><strong>Questions-réponses.</strong> Trois questions que les responsables posent presque toujours en fin de journée. « Et si l\u2019équipe voit mes hésitations ? » — elle les voit déjà ; ce qui change la relation, c\u2019est la règle écrite qui suit l\u2019hésitation, pas une infaillibilité de façade. « Combien de règles tenir au départ ? » — trois au maximum : une règle tenue pèse plus qu\u2019une charte affichée, et les suivantes s\u2019ajoutent quand les premières tiennent un mois. « Comment faire respecter une frontière sans casser la relation ? » — nommez le comportement, jamais la personne, et relisez la règle à froid : c\u2019est exactement le travail de votre revue mensuelle. « Et si une règle devient inutile avec le temps ? » — retirez-la à la revue mensuelle, en le disant à voix haute à l\u2019équipe : une règle qui meurt proprement renforce toutes les autres.',
  'mc-khushu-priere-vivante':
    '<br><br><strong>Questions-réponses.</strong> Trois questions qui reviennent à chaque session, en réponses franches. « Je pense à autre chose dès la première raka — est-ce grave ? » — non : l\u2019attention s\u2019entraîne, elle ne se décrète pas ; revenez au sens au moment où vous vous en apercevez, sans procès intérieur, et recommencez. « Prier sans comprendre l\u2019arabe, à quoi bon ? » — apprenez la traduction des sourates courtes que vous récitez : le sens nourrit la présence, et la langue n\u2019en est pas le barrage. « Le khushū\u2019 peut-il venir sans passer par le corps ? » — commencez toujours par le corps : la stabilité du debout, la lenteur de l\u2019inclinaison ; l\u2019âme suit la porte que le corps ouvre. « Le khushū\u2019 peut-il se chercher hors de la prière ? » — oui : quelques minutes de silence avant l\u2019entrée préparent le seuil ; la séance suit la même pente, du corps vers le cœur.',
  'mc-pardon-liberation-du-coeur':
    '<br><br><strong>Questions-réponses.</strong> Trois questions posées presque toujours après la pratique de décharge. « Pardonner veut-il dire reprendre la relation ? » — non : la décharge est intérieure ; la relation, elle, se reconstruit séparément, avec des conditions écrites si besoin. « Le ressentiment revient après le protocole — ai-je tout raté ? » — non : il revient en vagues décroissantes ; refaites la fiche, et notez cette fois la hauteur de la vague — la courbe est le progrès. « Peut-on pardonner sans que l\u2019autre ait demandé pardon ? » — oui : la lettre ne se poste pas ; le protocole travaille votre cœur, pas la réponse de l\u2019autre — sa part lui appartient. « Dois-je tout écrire dans la lettre, jusqu\u2019au détail ? » — écrivez ce qui se dit à voix haute sans honte ; le reste se nomme au praticien ou reste au journal, jamais en réunion de famille.',
  'mc-ecrans-presence-numerique':
    '<br><br><strong>Questions-réponses.</strong> Trois questions fréquentes quand la friction s\u2019installe dans un vrai emploi du temps. « Mon travail exige les écrans — où passe la frontière ? » — elle porte sur le temps repris, pas sur l\u2019outil : deux fenêtres sans écran dans la journée suffisent pour commencer, et le dhikr s\u2019y glisse sans matériel. « Faut-il tout couper d\u2019un coup ? » — non : une friction à la fois ; la deuxième s\u2019ajoute quand la première tient quinze jours. « Et si la famille scrolle sans limite autour de moi ? » — commencez seul : un cadre tenu parle plus fort qu\u2019une règle annoncée ; la masterclass jumelle donne les scripts à deux, et le livret garde les vôtres. « Les outils de blocage, utiles ou triche ? » — utiles : la friction matérielle protège la décision faible du soir ; la seule triche serait de croire l\u2019outil suffisant sans règle écrite.',
  'mc-dormir-en-paix-nuit-apaisee':
    '<br><br><strong>Questions-réponses.</strong> Trois questions que la nuit pose déjà, avec les réponses à garder sous la main. « Réveil à trois heures, pensées qui tournent : que faire sur le moment ? » — pas d\u2019écran : reprenez la formule du dépôt apprise ce soir, lente et posée ; le sommeil revient par la lassitude, jamais par l\u2019effort de le vouloir. « Les adhkār du soir me prennent trop de temps — puis-je raccourcir ? » — gardez-en trois, dites-les avec toute l\u2019attention ; dix gestes distraits pèsent moins que trois habités. « Et la sieste, amie ou ennemie ? » — amie si elle reste courte : vingt minutes avant le milieu de l\u2019après-midi, jamais en compensation d\u2019une nuit rognée. « Et si la formule du dépôt n\u2019endort pas ? » — rien de plus : elle n\u2019est pas un commutateur ; elle pose la nuit, le sommeil vient quand il vient — et vérifiez l\u2019heure du café du matin.',
  'mc-parler-en-public-baraka':
    '<br><br><strong>Questions-réponses.</strong> Trois questions que la salle pose toujours avant la clôture. « Le trac reste avant chaque prise de parole — l\u2019entraînement n\u2019a donc pas marché ? » — si : le trac reste, mais il change de fonction ; mesurez-le sur l\u2019échelle vue en séance, il descend à chaque répétition réelle, et sa présence n\u2019empêche plus la parole. « Comment distinguer l\u2019intention du trac ? » — l\u2019intention se dit en une phrase, à voix basse, avant de monter ; le trac bruisse après — si la phrase est là, l\u2019intention est posée, même les mains tremblantes. « Prier pour la réussite de l\u2019intervention, est-ce juste ? » — c\u2019est même recommandé, à une condition : que la préparation suive ; la baraka ne remplace pas la répétition, elle passe par elle. « Puis-je évoquer ma foi devant un auditoire mixte ? » — oui, en une phrase vécue plutôt qu\u2019en sermon : l\u2019expérience racontée ouvre, l\u2019argument fermé referme.',
  'mc-jeunes-focus-et-baraka':
    '<br><br><strong>Questions-réponses.</strong> Trois questions que tu te poses peut-être déjà, avec les réponses honnêtes. « Tu scrolles sans t\u2019en rendre compte — par où commencer ? » — par une seule friction ce soir : le téléphone hors de la chambre et l\u2019heure de dépôt écrite ; une case tenue vaut mieux qu\u2019un serment. « Et si tes parents ne comprennent pas ce rythme ? » — montre-leur ta fiche des deux fenêtres : un plan écrit apaise plus qu\u2019une discussion ; leurs inquiétudes se lisent mieux sur une feuille que sur un ton qui monte. « Le focus peut-il devenir une fierté sans arrogance ? » — oui : ce que tu bâtis sans le crier est déjà vu, et ton effort ne se perd jamais de vue ; la fierté tranquille ne compare personne. « Si je rate une case, est-ce que tout s\u2019annule ? » — non : la case suivante compte double, comme dit la fiche ; le plan des trente jours repart de l\u2019endroit où tu es, jamais de zéro.',
};

/* ── 4. Pauses manquantes — 6 MC universelles, insertion AVANT le dernier segment + retiming ── */

const PAUSES: Record<string, { title: string; objective: string; content: string }> = {
  'mc-parler-en-public-presence': {
    title: 'Pause — dix minutes debout, loin de l\u2019écran',
    objective: 'À la fin de ce bloc, votre corps a enregistré l\u2019ancrage au repos et vous savez réutiliser la version courte avant toute prise de parole.',
    content: 'La pause fait partie de l\u2019entraînement : le corps vient de tenir un ancrage complet, il a besoin d\u2019un terrain plat pour l\u2019enregistrer. Dix minutes, debout si possible, sans écran, sans répétition mentale de vos futurs discours.<br><br>Le déroulé : <strong>1.</strong> Levez-vous et marchez dans la pièce ou sur le palier, au rythme naturel, téléphone loin. <br> <strong>2.</strong> Buvez un verre d\u2019eau lentement, attention pleine sur le geste. <br> <strong>3.</strong> Près d\u2019une fenêtre, trois respirations longues, épaules tombantes, mâchoire libre. <br> <strong>4.</strong> À voix basse, la première phrase d\u2019un futur propos — une seule — pour noter ce que le corps fait du trac au repos. <br> <strong>5.</strong> Au retour, une ligne : où était votre attention pendant la marche.<br><br>Cette micro-pause est la version debout de votre ancrage : deux minutes suffiront avant chaque prise de parole réelle des trente prochains jours. Vous venez de l\u2019apprendre par le corps — c\u2019est exactement la voie du plan qui suit.',
  },
  'mc-confiance-assertivite-travail': {
    title: 'Pause — marcher, boire, laisser descendre',
    objective: 'À la fin de ce bloc, votre corps connaît la version courte de l\u2019ancrage de posture et vous savez la déclencher avant un échange sensible.',
    content: 'L\u2019assertivité s\u2019installe dans le corps avant de s\u2019installer dans les phrases : vous venez de formuler vos scripts, la pause les fait descendre. Dix minutes sans écran, sans rejouer les échanges de la journée.<br><br>Le déroulé : <strong>1.</strong> Marchez trois minutes, au rythme naturel, sans téléphone ni destination. <br> <strong>2.</strong> Buvez de l\u2019eau par petites gorgées, mâchoire desserrée. <br> <strong>3.</strong> Debout, pieds au sol, dos long, mains ouvertes : tenez la posture d\u2019ancrage deux minutes pleines. <br> <strong>4.</strong> Dites à voix basse l\u2019une de vos phrases de refus, une seule fois, en tenant la posture. <br> <strong>5.</strong> Au retour, une ligne : la phrase qui coûte le plus à dire.<br><br>Votre premier échange réel utilisera exactement ces gestes : le corps tient la phrase quand la tête tremble. C\u2019est la répétition au calme qui met le script à disposition au pic.',
  },
  'mc-energie-pro-prevenir-burnout': {
    title: 'Pause — la micro-récupération à l\u2019essai',
    objective: 'À la fin de ce bloc, vous avez exécuté une micro-récupération complète et vous savez la reproduire demain dans votre vraie journée.',
    content: 'Cette pause est un exercice déguisé : la science de la micro-récupération vient d\u2019être vue, vous l\u2019exécutez maintenant en conditions réelles. Dix minutes sans aucune entrée — le repos se distingue du divertissement par l\u2019absence de stimulation.<br><br>Le déroulé : <strong>1.</strong> Quittez la pièce et marchez trois minutes, sans écran, sans messagerie. <br> <strong>2.</strong> Étirez la nuque et faites tourner les épaules : ce sont les zones où la charge de la journée se loge en silence. <br> <strong>3.</strong> Regardez au loin une dizaine de secondes, plusieurs fois : les yeux aussi accumulent. <br> <strong>4.</strong> Buvez de l\u2019eau lentement, sans lire quoi que ce soit en même temps. <br> <strong>5.</strong> Au retour, notez votre niveau d\u2019énergie avant et après la pause, sur dix.<br><br>Cette coupure est le premier jalon de votre plan de prévention : c\u2019est elle que vous répéterez demain, entre deux cycles — elle devient la pièce centrale de votre plan de prévention personnel.',
  },
  'mc-abondance-mental-argent': {
    title: 'Pause — dix minutes sans écran, sans comparaison',
    objective: 'À la fin de ce bloc, vous avez traversé dix minutes sans comparaison et vous savez poser cette friction à chaque montée.',
    content: 'La comparaison est le carburant de la boucle du manque : cette pause en est la première friction réelle, testée sur votre propre attention. Dix minutes sans écran, donc sans vitrine d\u2019aucune sorte.<br><br>Le déroulé : <strong>1.</strong> Téléphone en mode avion, posé hors de vue — pas de réseaux, pas de comptes d\u2019autres personnes. <br> <strong>2.</strong> Asseyez-vous près d\u2019une fenêtre ou marchez, au rythme naturel. <br> <strong>3.</strong> Observez ce que l\u2019attention cherche quand elle n\u2019a plus rien à comparer : nommez la tendance, sans la juger. <br> <strong>4.</strong> Trois respirations longues, épaules relâchées. <br> <strong>5.</strong> Au retour, une ligne : la phrase de rareté qui a voulu remonter pendant la pause.<br><br>Cette micro-pause se réutilise à chaque envie de regarder le compte d\u2019autrui — la vôtre suffit au plan. Elle entre telle quelle dans votre plan de vingt et un jours : friction courte, reproductible, sans matériel.',
  },
  'mc-decider-clarte-mentale': {
    title: 'Pause — laisser la décision décanter',
    objective: 'À la fin de ce bloc, votre tête a dix minutes de vide et vous savez offrir ce vide à toute décision qui traîne.',
    content: 'La fatigue décisionnelle ne se traite pas par plus d\u2019informations : elle se traite par le vide. Vous venez de peser une matrice ; elle doit maintenant mûrir à froid, et le froid s\u2019obtient seulement en dix minutes sans sollicitation.<br><br>Le déroulé : <strong>1.</strong> Pas de téléphone, pas de conseil extérieur : dix minutes où personne n\u2019opine sur votre décision. <br> <strong>2.</strong> Marchez au rythme naturel, sans rejouer la matrice dans la tête. <br> <strong>3.</strong> À chaque retour de la question « alors, on décide quoi ? », revenez au pas suivant — c\u2019est l\u2019entraînement. <br> <strong>4.</strong> Buvez de l\u2019eau, détendez la mâchoire. <br> <strong>5.</strong> Au retour, une seule ligne : le critère qui est resté, tout seul.<br><br>Cette décantation fait partie de la méthode : la fiche de décision s\u2019écrira dans la séquence suivante avec une tête qui a tourné au repos — c\u2019est exactement l\u2019état où les critères parlent le plus juste.',
  },
  'mc-parent-serenite-education': {
    title: 'Pause — le thermostat se règle hors de la pièce',
    objective: 'À la fin de ce bloc, votre propre niveau a redescendu d\u2019un cran et vous savez réutiliser cette coupure les jours de charge familiale.',
    content: 'Le parent est le thermostat du foyer : la pause sert donc directement le protocole, parce qu\u2019un système qui redescend fait descendre la pièce. Dix minutes pour régler le vôtre, avant d\u2019affronter les heures chaudes.<br><br>Le déroulé : <strong>1.</strong> Levez-vous et quittez l\u2019espace de la séance, comme vous quitteriez la cuisine en plein conflit : la sortie est un geste, pas une défaite. <br> <strong>2.</strong> Dix minutes sans écran, sans planification des devoirs ni inventaire des tâches. <br> <strong>3.</strong> Buvez de l\u2019eau, détendez la mâchoire et les épaules — les zones où la charge parentale se loge. <br> <strong>4.</strong> Une phrase pour vous seul : « je peux rester calme sans que tout soit calme ». <br> <strong>5.</strong> Au retour, une ligne : le moment de la journée où vous craquez le plus.<br><br>Cette coupure est la vôtre, et elle précède les rituels : la semaine un du plan la placera juste avant votre heure la plus chaude — le thermostat se règle avant la canicule, jamais pendant.',
  },
};

/* ── exécution ──
   Une seule lecture/écriture PAR masterclass : toutes les corrections applicables sont
   accumulées sur la même copie parsed, puis un unique update — aucune boucle ne peut
   écraser le travail d'une autre (bug d'écrasement des versions précédentes corrigé ici).
   Idempotent : ré-exécution sans double effet. */

const QR_MARK = '<br><br><strong>Questions-réponses.</strong>';

async function main() {
  const report: any = { bonusFixes: [], segmentFixes: [], boilerplate: [], qrAdded: [], pauses: [], skipped: [] };

  const targets = new Set<string>([
    ...Object.keys(BONUS_FIX), ...SEGMENT_FIX.map((f) => f.slug),
    ...Object.keys(BOILER_OLD), ...Object.keys(QR_TEXTS), ...Object.keys(PAUSES),
  ]);

  for (const slug of targets) {
    const r = (await db.masterclass.findUnique({
      where: { slug },
      select: {
        id: true, slug: true, title: true, tagline: true, method: true,
        promise: true, forWho: true, audience: true, duration: true,
        outcomes: true, bonus: true, segments: true, search: true,
      },
    })) as unknown as McRow;
    if (!r) throw new Error('MC introuvable : ' + slug);

    const bonus = JSON.parse(r.bonus || '[]') as string[];
    const segs = JSON.parse(r.segments) as Seg[];
    const style = apostropheStyle(bonus, segs);
    let touched = false;

    // 1. bonus replay/PDF
    const fixes = BONUS_FIX[slug] || [];
    for (const f of fixes) {
      const idx = bonus.findIndex((b) => b === f.old);
      if (idx >= 0) { bonus[idx] = f.new; report.bonusFixes.push({ slug, old: f.old, new: f.new }); touched = true; }
      else if (!bonus.some((b) => b === f.new)) throw new Error('Bonus introuvable pour ' + slug + ' :: ' + f.old);
    }

    // 1 bis. mentions replay/PDF dans les segments
    for (const f of SEGMENT_FIX.filter((x) => x.slug === slug)) {
      const whole = segs.map((s) => s.content).join('\n@@\n');
      if (whole.includes(f.old)) {
        mustOnce(whole, f.old, slug);
        for (const s of segs) s.content = s.content.split(f.old).join(f.new);
        report.segmentFixes.push({ slug, old: f.old, new: f.new });
        touched = true;
      } else if (!whole.includes(f.new)) {
        throw new Error('Chaine replay/PDF introuvable : ' + slug);
      }
    }

    // 2. boilerplate
    const oldB = BOILER_OLD[slug];
    if (oldB) {
      const whole = segs.map((s) => s.content).join('\n@@\n');
      if (whole.includes(oldB)) {
        mustOnce(whole, oldB, slug);
        const fresh = adapt(BOILER_NEW[slug], style);
        if (fresh.includes('tradition spirituelle')) throw new Error('Nouvelle phrase avec boilerplate : ' + slug);
        for (const s of segs) s.content = s.content.split(oldB).join(fresh);
        report.boilerplate.push({ slug, old: oldB, new: fresh });
        touched = true;
      } else if (!whole.includes(BOILER_NEW[slug]) && !whole.includes(BOILER_NEW[slug].split(A1).join(A2))) {
        throw new Error('Phrase boilerplate introuvable : ' + slug);
      }
    }

    // 3. section Q&R en fin de dernier segment (horaires intacts)
    const qrText = QR_TEXTS[slug];
    if (qrText) {
      if (segs.some((s, i) => i < segs.length - 1 && /Questions[- ]r[ée]ponses/i.test(s.title))) {
        throw new Error('Segment Q&R distinct déjà présent : ' + slug);
      }
      const fresh = adapt(qrText, style);
      if (fresh.length < 800 || fresh.length > 1400) throw new Error('Ajout Q&R hors gabarit (' + fresh.length + ' c.) : ' + slug);
      if ((fresh.match(/«/g) || []).length < 3) throw new Error('Moins de 3 questions : ' + slug);
      const last = segs[segs.length - 1];
      const cut = last.content.indexOf(QR_MARK);
      if (cut >= 0) last.content = last.content.slice(0, cut); // ré-exécution : remplace la section déjà ajoutée
      else report.qrAdded.push({ slug, addedChars: fresh.length, questions: (fresh.match(/«/g) || []).length });
      last.content = last.content + fresh;
      touched = true;
    }

    // 4. pause de 10 min avant le dernier segment + retiming
    const pauseDef = PAUSES[slug];
    if (pauseDef) {
      if (!segs.some((s) => /^pause/i.test(s.title.trim()))) {
        const endTotal = r.duration * 60;
        const lastIdx = segs.length - 1;
        const [prevStart, prevEnd] = parseT(segs[lastIdx - 1].t);
        const [lastStart, lastEnd] = parseT(segs[lastIdx].t);
        if (lastStart !== prevEnd) throw new Error('Continuité rompue avant insertion : ' + slug);
        if (lastEnd !== endTotal) throw new Error('Fin non exacte : ' + slug);
        if (lastEnd - lastStart < 10) throw new Error('Dernier segment plus court que 10 min : ' + slug);
        const pause: Seg = {
          t: fmtT(prevEnd) + ' — ' + fmtT(prevEnd + 10),
          title: adapt(pauseDef.title, style),
          objective: adapt(pauseDef.objective, style),
          content: adapt(pauseDef.content, style),
        };
        segs[lastIdx] = { ...segs[lastIdx], t: fmtT(prevEnd + 10) + ' — ' + fmtT(lastEnd) };
        segs.splice(lastIdx, 0, pause);
        let cursor = 0;
        for (const s of segs) {
          const [a, b] = parseT(s.t);
          if (a !== cursor) throw new Error('Continuité cassée après insertion : ' + slug);
          if (b <= a) throw new Error('Durée nulle : ' + slug);
          cursor = b;
        }
        if (cursor !== endTotal) throw new Error('Fin != duration : ' + slug);
        report.pauses.push({
          slug, insertedAt: lastIdx, pauseT: pause.t, title: pause.title,
          lastT: segs[segs.length - 1].t, nSegs: segs.length,
        });
        touched = true;
      } else {
        report.skipped.push(slug + ' (pause déjà présente)');
      }
    }

    if (!touched) { report.skipped.push(slug + ' (déjà à jour)'); continue; }
    await db.masterclass.update({
      where: { slug },
      data: {
        bonus: JSON.stringify(bonus),
        segments: JSON.stringify(segs),
        search: rebuildSearch(r, bonus, segs),
      },
    });
  }

  fs.writeFileSync(path.join(__dirname, 'out-fix-2bis.json'), JSON.stringify(report, null, 2), 'utf-8');
  console.log('=== FIX 2-bis appliqué ===');
  console.log('Bonus corrigés :', report.bonusFixes.length, '| mentions replay/PDF de segments corrigées :', report.segmentFixes.length);
  console.log('Boilerplate réécrit :', report.boilerplate.length);
  console.log('Sections Q&R ajoutées :', report.qrAdded.length);
  report.qrAdded.forEach((q: any) => console.log('  -', q.slug, ':' + q.addedChars + ' c., ' + q.questions + ' questions'));
  console.log('Pauses insérées :', report.pauses.length);
  report.pauses.forEach((p: any) => console.log('  -', p.slug, '| pause ' + p.pauseT, '| dernier segment ' + p.lastT, '| segs → ' + p.nSegs));
  if (report.skipped.length) console.log('Déjà à jour (ignorés) :', report.skipped.join(' ; '));
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => db.$disconnect());

