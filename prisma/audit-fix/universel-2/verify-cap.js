// Vérification des 18 épisodes Le Cap Long (C1-C10 ados, D1-D8 enfants)
const dir = '/home/z/my-project/prisma/audit-fix/universel-2';
const codes = ['C1','C2','C3','C4','C5','C6','C7','C8','C9','C10','D1','D2','D3','D4','D5','D6','D7','D8'];
let allOk = true;
const rows = [];
for (const c of codes) {
  const f = `${dir}/cap-ep-${c}.json`;
  let raw;
  try { raw = await Bun.file(f).text(); } catch (e) { console.log(`${c}: FICHIER MANQUANT`); allOk = false; continue; }
  let j;
  try { j = JSON.parse(raw); } catch (e) { console.log(`${c}: JSON INVALIDE — ${e.message}`); allOk = false; continue; }
  const len = j.script.length;
  const isChild = j.audience === 'enfants';
  const flags = [];
  if (len < 3600 || len > 4300) flags.push('LONGUEUR');
  if (j.code !== c || j.num !== c) flags.push('CODE');
  if (isChild ? j.audience !== 'enfants' : j.audience !== 'ados') flags.push('AUDIENCE');
  if (!j.meta || !j.meta.includes('cette semaine')) flags.push('META');
  if (isChild && !j.meta.startsWith('enfants ·')) flags.push('META_PREFIX');
  if (!isChild && !j.meta.startsWith('ados ·')) flags.push('META_PREFIX');
  // citation littéraire interdite chez les enfants
  if (isChild && /Marc Aur[eè]le|Pens[eè]es pour moi/.test(j.script)) flags.push('CITATION_ENFANT');
  // guillemets/typographies interdites
  if (/[\u2018\u2019]/.test(j.script)) flags.push('APOSTROPHE_COURBE');
  if (/[\u201C\u201D]/.test(j.script)) flags.push('DOUBLE_QUOTE_COURBE');
  if (/\n/.test(j.script)) flags.push('SAUT_DE_LIGNE');
  // structure
  if (!/^<p><span class="stage-note">\[/i.test(j.script)) flags.push('DIDASCALIE');
  if (!j.script.includes('La pratique de la semaine')) flags.push('PRATIQUE');
  if (!j.script.includes('<strong>')) flags.push('STRONG');
  if (!j.script.includes('La phrase à emporter')) flags.push('PHRASE');
  if (!j.script.includes('La semaine prochaine')) flags.push('TEASER');
  if (isChild && !j.script.includes('Ici, Le Cap Long, la version des enfants.')) flags.push('SIGNATURE');
  if (!isChild && !j.script.includes('Ici, Le Cap Long — la direction avant la force.')) flags.push('SIGNATURE');
  const disclaimer = isChild
    ? 'Ce podcast accompagne les enfants avec un adulte. Il ne remplace ni avis médical ni psychothérapie.'
    : 'Le Cap Long est un podcast de psychoéducation. Il ne remplace ni avis médical ni psychothérapie';
  if (!j.script.includes(disclaimer)) flags.push('DISCLAIMER');
  if (!isChild && !j.script.startsWith('<p><span class="stage-note">') ) flags.push('OPEN_TAG');
  // religieux interdit (voie universelle)
  if (/[Qq]ur'|Coran|[Dd]ieu|[pP]ri[eè]re|[pP]rie|proph[eè]te|Proph[eè]te|mosqu[eé]e|[Aa]llah|bijour|rakaa|halal|haram/.test(j.script)) flags.push('RELIGIEUX');
  rows.push(`${c} | ${j.audience.padEnd(7)} | ${String(len).padStart(4)} chars | ${flags.length ? 'PROBLEMES: ' + flags.join(', ') : 'OK'}`);
  if (flags.length) allOk = false;
}
console.log(rows.join('\n'));
console.log(allOk ? '\n=== ALL OK ===' : '\n=== A CORRIGER ===');
