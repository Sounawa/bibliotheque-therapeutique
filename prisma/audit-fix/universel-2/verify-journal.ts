const fs = require('fs');
const dir = __dirname + '/';
const codes = [...Array(12)].map((_, i) => String(i + 1));
for (let i = 1; i <= 10; i++) codes.push('A' + i);
for (let i = 1; i <= 8; i++) codes.push('E' + i);
const quotes = [
  ['Sénèque', 'Chaque soir, passe ta journée en revue'],
  ['Marc Aurèle', 'Fais ce que la tâche présente demande'],
  ['Frankl', 'Le succès, comme le bonheur, ne peut être poursuivi'],
  ['Rousseau', 'La patience est amère, mais son fruit est doux'],
  ['Angelou', 'Fais de ton mieux jusqu\'à ce que tu en saches davantage'],
  ['Saint-Exupéry', 'Être homme, c\'est précisément être responsable'],
];
let ok = true;
const report = [];
for (const c of codes) {
  const f = dir + 'journal-ep-' + c + '.json';
  if (!fs.existsSync(f)) { report.push(c + ' MANQUANT'); ok = false; continue; }
  let o;
  try { o = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { report.push(c + ' JSON INVALIDE: ' + e.message); ok = false; continue; }
  const s = o.script || '';
  const L = s.length;
  const flags = [];
  if (L < 3600 || L > 4400) flags.push('LONGUEUR=' + L);
  if (!s.startsWith('<p><span class="stage-note">')) flags.push('didascalie?');
  if (!s.includes('La phrase à emporter :')) flags.push('phrase-emporter?');
  if (!s.includes('La semaine prochaine :')) flags.push('teaser?');
  if (!s.includes('Ici, Le Journal de Bord — trois moments, trois lignes, un cap.')) flags.push('signature?');
  if (!s.includes('<em>Le Journal de Bord est un podcast de psychoéducation. Il ne remplace ni avis médical ni psychothérapie.</em>')) flags.push('disclaimer?');
  if (!s.includes('<strong>')) flags.push('strong?');
  if (/<(?!\/?p\b|\/?span\b|\/?strong\b|\/?em\b)[a-z]/i.test(s)) flags.push('tag-non-autorise');
  if (/[\u2019\u2018]/.test(s) || /[\u2019\u2018]/.test(o.title) || /[\u2019\u2018]/.test(o.meta)) flags.push('apostrophe-typographique');
  // tags équilibrés
  for (const t of ['p', 'span', 'strong', 'em']) {
    const open = (s.match(new RegExp('<' + t + '[ >]', 'g')) || []).length;
    const close = (s.match(new RegExp('</' + t + '>', 'g')) || []).length;
    if (open !== close) flags.push('balise-' + t + '-desequilibree');
  }
  if (!s.includes('[Voix douce.') && o.audience === 'enfants') flags.push('voix-douce?');
  let cited = [];
  for (const [name, q] of quotes) if (s.includes(q)) cited.push(name);
  if (o.audience === 'enfants' && cited.length) flags.push('CITATION_ENFANT:' + cited.join(','));
  if (cited.length > 1) flags.push('PLUSIEURS_CITATIONS:' + cited.join(','));
  report.push(c + '\t' + o.audience + '\t' + L + '\t' + (cited.join('+') || '-') + '\t' + (flags.join(' | ') || 'ok'));
  if (flags.length) ok = false;
}
console.log(report.join('\n'));
console.log(ok ? '=== ALL OK ===' : '=== FIX NEEDED ===');
