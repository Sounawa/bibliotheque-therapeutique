/**
 * MISSION F9/F10 — réécriture de l'épisode 1 de F10 (version universelle) pour
 * descendre l'overlap de trigrammes avec l'épisode 1 de F9 sous les 11 %.
 *
 * Ce qui est conservé : le titre, le niveau (N1, 9-12 ans), l'objectif pédagogique
 * (visiter et cartographier son monde intérieur — le château), la longueur (~2 000-2 100 c.),
 * le squelette de la série F10 réécrite (ép. 2-8 : Matériel/Durée + <ol> + Défi de la
 * semaine + « À suivre : »), le style CHARTER, zéro référence religieuse.
 * Ce qui est réécrit : chaque phrase entière (histoire, jeu, défi, teaser), pas de
 * synonymes jetés. F9 reste intact.
 *
 * Run : bun prisma/audit-fix/fix-f10-ep1.ts
 */
import { PrismaClient } from '@prisma/client';

const db = new PrismaClient();

const CODE_F9 = 'formation-9-enfants-musulmans-9-12';
const CODE_F10 = 'formation-10-enfants-tout-public-9-12';

const NOUVEAU_HTML = `<p>Le sac est posé, les dents brossées — et pourtant la journée te suit sous la couette. La victoire de la récré, le mot qui a piqué à midi, la chanson du bus : tout ça vit en toi, sur plusieurs étages. Ce soir, tu vas faire ce que très peu de gens font : visiter ton monde intérieur, pièce par pièce.</p><p>Théo, neuf ans, a trouvé un vieux carton dans le grenier de sa grand-mère Odile : le plan d'une maison, chaque salle étiquetée d'une écriture fine. « Une maison sans plan, tu la fouilles en trébuchant toujours sur le même meuble », a dit Odile. « Tu en portes une encore plus grande. Les fêtes s'y installent, les gros mots s'y enferment, les idées qui brillent y tiennent toute la nuit — et tu dors dedans sans jamais monter à l'étage du haut. » Théo a demandé : « Et si une salle est en désordre ? » — « Alors tu l'éclaires. Une salle visitée ne peut plus te sauter dessus. » Le soir même, Théo a tracé le plan de la sienne : cinq salles, un couloir marqué « à explorer », une porte verrouillée. Personne n'entre sans frapper.</p><h4>L'exercice — Le plan de mon château</h4><p><strong>Matériel :</strong> une grande feuille, le crayon qui traîne. <strong>Durée :</strong> quinze minutes, après le goûter.</p><ol><li>Trace quatre salles au moins : la salle des fêtes, la buanderie des gros mots, la cave des larmes, la serre de ce qui te fait rayonner.</li><li>Étiquette chaque salle avec ton mot à toi — « la tanière », « la salle des cris », peu importe : c'est chez toi.</li><li>Ajoute un couloir « à explorer » ; verrouille une porte si tu veux : l'étiquette suffit.</li><li>Accroche-le ou garde-le plié dans ton carnet : il t'appartient.</li></ol><p><strong>Défi de la semaine :</strong> chaque soir avant le dîner, trente secondes dans une salle différente : calme, bruyante, en désordre ? Une phrase au carnet si tu veux. Puis, à voix basse, la règle d'Odile : « Ce château est à moi. Je le visite une salle à la fois. »</p><p>À suivre : ton plan n'a pas tout montré — depuis ton ventre, tes mains, tes joues, des courriers partent sans arrêt. Demain : les messagers de ton corps.</p>`;

const SENTINEL = 'la buanderie des gros mots';

/** norm du corpus F10 : titre + html, balises → espaces, minuscules, apostrophes et
 *  ponctuation → espaces, accents et ligature œ conservés (formule des ép. 1/3/4/5) */
function buildSearch(titre: string, html: string): string {
  return (titre + ' ' + html)
    .replace(/<[^>]+>/g, ' ')
    .toLowerCase()
    .replace(/[’']/g, ' ')
    .replace(/[^a-zà-öø-ÿœŒ0-9\s]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function trigramStats(a: string, b: string): { jaccard: number; contA: number; contB: number } {
  const prep = (t: string) =>
    t.replace(/<[^>]+>/g, ' ').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9' ]+/g, ' ').split(/\s+/).filter(Boolean);
  const tri = (t: string): Set<string> => {
    const w = prep(t);
    const s = new Set<string>();
    for (let i = 0; i + 3 <= w.length; i++) s.add(w.slice(i, i + 3).join(' '));
    return s;
  };
  const A = tri(a), B = tri(b);
  let inter = 0;
  for (const g of A) if (B.has(g)) inter++;
  return {
    jaccard: inter / (A.size + B.size - inter),
    contA: inter / A.size,
    contB: inter / B.size,
  };
}

async function main() {
  const [f9, f10] = await Promise.all([
    db.formationEpisode.findFirst({ where: { formationCode: CODE_F9, num: 1 } }),
    db.formationEpisode.findFirst({ where: { formationCode: CODE_F10, num: 1 } }),
  ]);
  if (!f9 || !f10) throw new Error('épisodes F9/F10 num 1 introuvables');

  if (f10.html === NOUVEAU_HTML) {
    console.log('= épisode 1 de F10 déjà à jour — vérification seule');
  } else {
    const search = buildSearch(f10.title, NOUVEAU_HTML);
    await db.formationEpisode.update({
      where: { id: f10.id },
      data: { html: NOUVEAU_HTML, search },
    });
    console.log(`✓ épisode 1 de F10 réécrit : ${f10.html.length} → ${NOUVEAU_HTML.length} c. (search recalculé)`);
  }

  /* Vérification : overlap recalculé, longueur, fin propre */
  const [f9b, f10b] = await Promise.all([
    db.formationEpisode.findFirst({ where: { formationCode: CODE_F9, num: 1 } }),
    db.formationEpisode.findFirst({ where: { formationCode: CODE_F10, num: 1 } }),
  ]);
  const st = trigramStats(f10b.html, f9b.html);
  console.log(`F10 ep1 : ${f10b.html.length} c. | fin : …${JSON.stringify(f10b.html.slice(-60))}`);
  console.log(`overlap trigrammes (mots) F10/F9 : jaccard=${(st.jaccard * 100).toFixed(1)} % | contenance F10→F9=${(st.contA * 100).toFixed(1)} % | F9→F10=${(st.contB * 100).toFixed(1)} %`);
  console.log(f10b.html.includes(SENTINEL) && st.jaccard < 0.11 && f10b.html.length >= 1900 && f10b.html.length <= 2200
    ? '✓ critères remplis : overlap < 11 %, longueur cohérente, réécriture présente'
    : '✗ critère non rempli — à retravailler');
  await db.$disconnect();
}
main();
