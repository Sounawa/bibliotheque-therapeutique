const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();
async function main() {
  const mus = await db.seance.findMany({ where: { num: { gte: 13 }, voie: 'musulman' }, orderBy: { num: 'asc' } });
  const uni = await db.seance.findMany({ where: { num: { gte: 13 }, voie: 'universel' }, orderBy: { num: 'asc' } });
  console.log('mus:', mus.length, '| uni:', uni.length);
  // paires croisées
  let croisees = 0;
  for (const m of mus) {
    const u = uni.find(x => x.num === m.num);
    if (u && u.paire === m.id && m.paire === u.id) croisees++;
    else console.log('PAIRE MANQUANTE num', m.num, '| mus.paire:', m.paire, '| uni.paire:', u?.paire, '| ids', m.id, u?.id);
  }
  console.log('Paires croisées:', croisees, '/ 12');
  // religieux dans universelles
  const badUni = uni.filter(s => /allah|sourate|coran|prière|dhikr|duʿā|du'a|hadith|prophèt|mosquée|imam|islam/i.test(s.html));
  console.log('Universelles 13-24 avec vocabulaire religieux:', badUni.length);
  badUni.forEach(s => console.log('  !', s.num, s.titre));
  // sections h4
  const sections = ['Objectif de la séance', 'Le rôle du praticien', 'Déroulé de la séance accompagnée', 'Entre les deux séances', 'Critère de passage'];
  for (const [label, arr] of [['mus', mus], ['uni', uni]]) {
    const misses = [];
    for (const s of arr) {
      const missing = sections.filter(sec => !s.html.includes(sec));
      if (missing.length) misses.push(`${s.num}: ${missing.join(', ')}`);
    }
    console.log(`${label} : sections manquantes ->`, misses.length ? misses.join(' | ') : 'aucune');
  }
  // markdown / emoji
  const md = [...mus, ...uni].filter(s => /(^|\n)#{1,3} |(\*\*[^*]+\*\*)/.test(s.html));
  console.log('Markdown détecté:', md.length);
  // protocole relié présent dans meta musulmanes
  for (const m of mus) {
    const hasProto = /Protocole relié : [A-Z]{1,2}\b/.test(m.html);
    if (!hasProto) console.log('meta sans protocole relié:', m.num, m.titre);
  }
  console.log('Contrôle terminé.');
}
main().finally(()=>process.exit(0));
