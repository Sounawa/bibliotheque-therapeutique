/**
 * CORRECTION 2 — Boilerplate inter-MC : la même phrase d'inclusion spirituelle
 * « Si vous avez une tradition spirituelle, elle pourra nourrir votre pratique —
 *   sinon la méthode tient entièrement par elle-même. »
 * apparaissait dans 20 masterclass universelles.
 *
 * Réécrite en 20 variantes uniques, chacune ancrée dans le thème de SA masterclass,
 * ton CHARTER (vouvoiement, « », —, pas d'emoji, pas de promesse), fonction conservée :
 * inclusion naturelle, jamais apologétique — la méthode ne requiert aucune croyance.
 * Exécution : cd /home/z/my-project && bun prisma/audit-fix/fix-mc-boilerplate.ts
 */
import { PrismaClient } from '@prisma/client';

const db = new PrismaClient();

const OLD =
  'Si vous avez une tradition spirituelle, elle pourra nourrir votre pratique — sinon la méthode tient entièrement par elle-même.';

const VARIANTS: Record<string, string> = {
  // Argent — variante demandée par la consigne, accordée au vouvoiement du corpus.
  'mc-abondance-mental-argent':
    'Si une tradition spirituelle traverse votre vie, elle a sa place ici — mais rien de ce qui suit ne l’exige : la provision se compte avant de se confier, et le mécanisme fonctionne seul.',
  // Récupération / burn-out
  'mc-burnout-recuperer-l-energie':
    'Si une tradition spirituelle est la vôtre, elle connaît le repos comme un don — ce bloc ne l’exige pas : la cuve se remplit aussi par le protocole seul, quelles que soient vos convictions.',
  // Colère
  'mc-colere-apaiser-le-feu':
    'Si une tradition spirituelle vous accompagne, elle parle elle aussi de la colère — jamais de la laisser conduire ; cette séance ne demande aucune croyance : la descente se fait par le corps.',
  // Assertivité au travail
  'mc-confiance-assertivite-travail':
    'Une tradition spirituelle peut nourrir votre assertivité — la douceur y trouve des racines anciennes ; ici, rien n’est requis : le script tient par sa structure, pas par la foi qu’on y met.',
  // Couple
  'mc-couple-connexion-profonde':
    'Si une tradition spirituelle porte votre couple, elle reconnaîtra les gestes qui suivent ; sinon, rien à ajouter — la connexion se répare par des gestes ordinaires, pas par des convictions partagées.',
  // Culpabilité
  'mc-culpabilite-auto-compassion':
    'Si une tradition spirituelle a façonné votre voix intérieure, elle peut la relire avec moins de dureté — mais le mécanisme qui suit ne l’exige pas : la formule de l’allié parle à tout le monde.',
  // Décision
  'mc-decider-clarte-mentale':
    'Une tradition spirituelle a sa place dans une décision — la consultation, le silence avant de trancher ; cette méthode ne l’exige pas : les critères écrits font le travail, quelle que soit votre conviction.',
  // Écrans (phrase placée dans un <em> — texte seul conservé)
  'mc-ecrans-sans-esclavage':
    'Si une tradition spirituelle compte pour vous, elle sait ce que voler l’attention veut dire — cette séance ne s’appuie sur rien de tel : la friction agit sur les mains, quelles que soient vos croyances.',
  // Énergie pro
  'mc-energie-pro-prevenir-burnout':
    'Une tradition spirituelle peut porter le sens du travail — ici, aucune n’est demandée : l’ingénierie du repos s’applique au corps, quel que soit le sens que vous donniez à vos journées.',
  // Estime de soi
  'mc-estime-de-soi-solide':
    'Si une tradition spirituelle a nourri votre image de vous, elle peut nourrir les preuves qui suivent — rien ne l’exige : une preuve datée se vérifie quelle que soit votre conviction.',
  // Habitudes
  'mc-habitudes-40-jours':
    'Une tradition spirituelle sait ce que la répétition construit — la constance y est déjà une langue ; ce plan ne l’exige pas : la boucle signal-routine-récompense fonctionne pour tout le monde.',
  // Lâcher-prise
  'mc-lacher-prise-art-d-accepter':
    'Si une tradition spirituelle vous apprend à remettre, elle a déjà pratiqué le lâcher-prise — cette séance ne l’exige pas : la défusion agit sur la pensée, quel que soit le cadre qui la porte.',
  // Leadership
  'mc-leadership-conscient':
    'Une tradition spirituelle peut éclairer votre manière de diriger — le service y trouve des racines anciennes ; rien de tel n’est demandé ici : l’architecture du rôle tient par ses règles écrites.',
  // Méditation
  'mc-meditation-construire-sa-pratique':
    'Si une tradition spirituelle prie ou médite déjà, vous avez une familiarité avec le silence — sinon, aucune lacune : l’attention s’entraîne comme un muscle, sans confession requise.',
  // Pardon (phrase placée dans un <em> — texte seul conservé)
  'mc-pardon-se-liberer':
    'Si une tradition spirituelle porte votre pardon, elle sait qu’il décharge avant de réconcilier — ce protocole ne l’exige pas : le ressentiment pèse pour tout le monde, la lettre travaille pour tous.',
  // Parent
  'mc-parent-serenite-education':
    'Si une tradition spirituelle rythme votre foyer, elle a déjà sa place dans les rituels qui suivent — rien n’est exigé : le parent calme est un mécanisme, et un mécanisme ne demande pas de morale.',
  // Parole publique
  'mc-parler-en-public-presence':
    'Une tradition spirituelle peut porter votre voix — la faire parler pour quelque chose de plus grand ; ici rien n’est requis : le trac se traverse par le souffle, la posture et les paliers.',
  // Réussite
  'mc-reussite-equilibre-ambition':
    'Si une tradition spirituelle mesure autrement la réussite, elle reconnaîtra la revue qui suit — aucune n’est demandée : cinq valeurs écrites à la main suffisent à tenir la frontière.',
  // Rituel matin-soir
  'mc-rituel-matin-soir-ancrage':
    'Si une tradition spirituelle a déjà des heures fixes, greffez-y les gestes qui suivent — sinon, votre réveil suffit : l’ancrage tient au corps, pas au calendrier.',
  // Tristesse
  'mc-tristesse-retrouver-la-lumiere':
    'Une tradition spirituelle connaît la nuit et l’aube — si c’est la vôtre, elle accompagnera la remise en route ; rien ne l’exige : la lumière du matin agit sur tout corps, croyant ou non.',
};

async function main() {
  const slugs = Object.keys(VARIANTS);
  if (slugs.length !== 20) throw new Error(`20 variantes attendues, ${slugs.length} trouvées`);
  const uniq = new Set(Object.values(VARIANTS));
  if (uniq.size !== 20) throw new Error('Les variantes ne sont pas toutes uniques');

  const PROTECTED = new Set(['mc-ramadan-preparer-son-coeur', 'mc-stress-au-travail-sakina']);
  for (const slug of slugs) if (PROTECTED.has(slug)) throw new Error(`MC protégée dans la liste : ${slug}`);

  let done = 0;
  for (const slug of slugs) {
    const row = await db.masterclass.findUnique({ where: { slug }, select: { segments: true } });
    if (!row) throw new Error(`MC introuvable : ${slug}`);
    const segs: Array<{ t: string; title: string; objective: string; content: string }> = JSON.parse(row.segments);
    let hits = 0;
    for (const s of segs) {
      let idx = s.content.indexOf(OLD);
      while (idx >= 0) {
        s.content =
          s.content.slice(0, idx) + VARIANTS[slug] + s.content.slice(idx + OLD.length);
        hits++;
        idx = s.content.indexOf(OLD, idx + VARIANTS[slug].length);
      }
    }
    if (hits !== 1) throw new Error(`${slug}: ${hits} occurrence(s) du boilerplate au lieu de 1`);
    await db.masterclass.update({ where: { slug }, data: { segments: JSON.stringify(segs) } });
    done++;
  }
  console.log(`Variantes posées : ${done}/20`);

  // Vérification : plus aucune occurrence de l'ancienne phrase, et pas de duplication entre MC
  const rows = await db.masterclass.findMany({ select: { slug: true, segments: true } });
  let remaining = 0;
  const seen = new Map<string, string>();
  for (const r of rows as any[]) {
    const segs = JSON.parse(r.segments) as Array<{ content: string }>;
    for (const s of segs) {
      if (s.content.includes(OLD)) { remaining++; console.log('BOILERPLATE RESTANT:', r.slug); }
      if (s.content.includes('Si vous avez une tradition spirituelle')) {
        console.log('ANCIENNE OUVERTURE RESTANTE:', r.slug, '|', s.title);
      }
    }
  }
  console.log(`Ancienne phrase restante : ${remaining}`);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => db.$disconnect());
