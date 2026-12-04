/**
 * FIXES BATCH 2b — suivi : résidus avec apostrophes droites + 48:4 sakina + 5-4-3-2-1 tristesse.
 * Regex tolérantes sur les apostrophes (' U+2019 vs ' U+0027).
 */
import { PrismaClient } from '@prisma/client';

const db = new PrismaClient();

function norm(s: string): string {
  return s.replace(/<[^>]+>/g, ' ').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

/** Regex-friendly : apostrophes interchangeables */
function flex(s: string): RegExp {
  const esc = s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/['’]/g, "['’]");
  return new RegExp(esc);
}

async function segContent(slug: string, idx: number): Promise<{ segs: unknown[]; content: string; mc: { slug: string } }> {
  const mc = await db.masterclass.findUnique({ where: { slug } });
  const segs = JSON.parse(mc.segments);
  return { segs, content: segs[idx].content, mc };
}

async function save(slug: string, segs: unknown[]) {
  await db.masterclass.update({
    where: { slug },
    data: { segments: JSON.stringify(segs), search: norm(slug + JSON.stringify(segs)) },
  });
}

function applyRegex(content: string, rx: RegExp, to: string): string {
  return content.replace(rx, to);
}

async function main() {
  /* A1. anxiété-apaisée seg0 : bloc 13:28 */
  {
    const { segs, content } = await segContent('mc-anxiete-apaisee-respirer-nommer', 0);
    const rx = flex(
      'Les références spirituelles seront proposées, jamais imposées : si vous croyez, le verset devient votre ancre ; sinon, gardez la structure — elle fonctionne seule. Le premier ancre, proposé donc, est celui-ci : <blockquote>« C\'est par le rappel d\'Allah que les cœurs s\'apaisent. » (13:28)</blockquote> Que ce rappel soit votre prière ou simplement un point de silence, la mécanique de ce soir tient avec ou sans lui.'
    );
    if (rx.test(content)) {
      segs[0].content = applyRegex(
        content, rx,
        'Le premier ancre, proposé donc, est celui-ci : <blockquote>« Le calme est un corps posé et un souffle qui expire plus longtemps qu\'il n\'inspire. »</blockquote> Si une phrase de votre tradition vous parle, vous pouvez la substituer au même poste : la mécanique de ce soir tient avec l\'une comme avec l\'autre.'
      );
      await save('mc-anxiete-apaisee-respirer-nommer', segs);
      console.log('✓ anxiété-apaisée seg0 : 13:28 → séculier');
    } else console.log('⚠ seg0 motif toujours absent');
  }
  /* A2. seg2 prière brève */
  {
    const { segs, content } = await segContent('mc-anxiete-apaisee-respirer-nommer', 2);
    const rx = flex('Si vous croyez, déposez ensuite ce qui ne dépend pas de vous dans une prière brève ; sinon, fermez le carnet en marquant la séparation d\'un geste net : même fonction.');
    if (rx.test(content)) {
      segs[2].content = applyRegex(content, rx, 'Fermez ensuite le carnet en marquant la séparation d\'un geste net : la colonne « ne dépend pas de moi » reste écrite et ne vous suit pas sous la porte.');
      await save('mc-anxiete-apaisee-respirer-nommer', segs);
      console.log('✓ seg2 : prière → fermeture');
    } else console.log('⚠ seg2 motif absent');
  }
  /* A3. seg3 tampon verset */
  {
    const { segs, content } = await segContent('mc-anxiete-apaisee-respirer-nommer', 3);
    const rx = flex('Si vous croyez, le tampon du soir peut se terminer par un rappel court — le verset de l\'ouverture y trouve sa place ; sinon, il se termine par une expiration longue : même structure, même effet.');
    if (rx.test(content)) {
      segs[3].content = applyRegex(content, rx, 'Le tampon du soir se termine toujours de la même façon : une expiration longue, puis un geste de fermeture. C\'est la répétition de la structure qui fait l\'effet.');
      await save('mc-anxiete-apaisee-respirer-nommer', segs);
      console.log('✓ seg3 : tampon → expiration longue');
    } else console.log('⚠ seg3 motif absent');
  }
  /* A4. seg4 rappel */
  {
    const { segs, content } = await segContent('mc-anxiete-apaisee-respirer-nommer', 4);
    const rx = flex('si vous croyez, terminer par le rappel proposé à l\'ouverture, sinon par une expiration longue ;');
    if (rx.test(content)) {
      segs[4].content = applyRegex(content, rx, 'terminer par votre phrase d\'ancrage, puis une expiration longue ;');
      await save('mc-anxiete-apaisee-respirer-nommer', segs);
      console.log('✓ seg4 : rappel → phrase d\'ancrage');
    } else console.log('⚠ seg4 motif absent');
  }
  /* A5. seg6 94:5 */
  {
    const { segs, content } = await segContent('mc-anxiete-apaisee-respirer-nommer', 6);
    const rx = flex('Un dernier mot, proposé à ceux qui croient — les autres gardent la structure : <blockquote>« Avec la difficulté vient une facilité. » (94:5)</blockquote>');
    if (rx.test(content)) {
      segs[6].content = applyRegex(content, rx, 'Un dernier mot : <blockquote>« Avec la difficulté vient une facilité. »</blockquote>');
      await save('mc-anxiete-apaisee-respirer-nommer', segs);
      console.log('✓ seg6 : 94:5 retiré');
    } else console.log('⚠ seg6 motif absent');
  }

  /* C-bis. sakina seg2 : bloc 48:4 */
  {
    const { segs, content } = await segContent('mc-stress-au-travail-sakina', 2);
    // Trouver le contexte complet autour du blockquote
    const rx = new RegExp(
      '[^<]{10,400}<blockquote>« C[\'’]est Lui qui a fait descendre la quiétude dans les cœurs des croyants\\. » \\(48:4\\)</blockquote> Si vous croyez, ce verset devient votre ancre[^.]{0,400}\\.?',
      's'
    );
    const m = content.match(rx);
    if (m) {
      console.log('  sakina seg2 contexte:', m[0].slice(0, 500).replace(/\s+/g, ' '));
      segs[2].content = applyRegex(
        content, rx,
        ' trois mots nomment le même mécanisme : un calme qui descend quand le corps est préparé, et qui ne se poursuit pas. La quiétude n\'est pas produite par la force : elle est reçue — vous préparez le lieu et le souffle, elle fait le reste.'
      );
      await save('mc-stress-au-travail-sakina', segs);
      console.log('✓ sakina seg2 : 48:4 → séculier');
    } else console.log('⚠ sakina seg2 motif absent — inspection manuelle nécessaire');
  }

  /* I-bis. tristesse seg3 : 5-4-3-2-1 */
  {
    const { segs, content } = await segContent('mc-tristesse-retrouver-la-lumiere', 3);
    const rx = flex('cinq choses que vous voyez, quatre que vous sentez au contact, trois sons, deux odeurs, une respiration complète');
    if (rx.test(content)) {
      segs[3].content = applyRegex(content, rx, 'cinq choses que vous voyez, quatre que vous sentez au contact, trois sons, deux odeurs, un goût — puis une respiration complète pour refermer');
      await save('mc-tristesse-retrouver-la-lumiere', segs);
      console.log('✓ tristesse seg3 : 5-4-3-2-1 standardisé');
    } else console.log('⚠ tristesse motif absent');
  }

  /* Vérification finale */
  console.log('\n=== RÉSIDUS RELIGIEUX UNIVERSEL ===');
  const mcs = await db.masterclass.findMany({ where: { voie: 'universel' } });
  let clean = true;
  for (const mc of mcs) {
    const segs = JSON.parse(mc.segments);
    const all = segs.map((s: { content: string }) => s.content).join(' ');
    const hits: string[] = [];
    if (/Allah/.test(all)) hits.push('Allah');
    if (/le Coran/i.test(all)) hits.push('Coran');
    if (/\(\d+:\d+\)/.test(all)) hits.push('ref coranique');
    if (hits.length) { clean = false; console.log('  ⚠', mc.slug, ':', hits.join(', ')); }
  }
  if (clean) console.log('  ✓ Aucun résidu religieux en voie universelle');
  await db.$disconnect();
}

main();
