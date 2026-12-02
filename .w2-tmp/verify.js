// Verify madarij.2.json: JSON parse, 6 keys, word counts, section budgets
const fs = require('fs');
const path = '/home/z/my-project/data-source/podcast-scripts/madarij.2.json';
const raw = fs.readFileSync(path, 'utf8');
const d = JSON.parse(raw); // throws if invalid
const wc = s => s.replace(/<[^>]+>/g, ' ').replace(/\[pause\]/gi, ' ').split(/\s+/).filter(Boolean).length;
const parasOf = s => (s.match(/<p>[\s\S]*?<\/p>/g) || []).map(p => p.slice(3, -4));

let allCounts = [];
for (const [k, v] of Object.entries(d)) {
  const paras = parasOf(v);
  const total = wc(v);
  allCounts.push(total);
  // section detection: [pause] count
  const pauseIdx = paras.map((p, i) => /pause/.test(p) ? i : -1).filter(i => i >= 0);
  let sections = {};
  sections.cold = wc(paras[0]);
  sections.intro = wc(paras[1]);
  let start = 2;
  let names = ['acte1', 'acte2', 'acte3'];
  for (let n = 0; n < 3; n++) {
    const end = pauseIdx[n];
    sections[names[n]] = paras.slice(start, end + 1).map(wc).reduce((a, b) => a + b, 0);
    start = end + 1;
  }
  const outro = paras.slice(paras.length - 2);
  sections.pratique = paras.slice(start, paras.length - 2).map(wc).reduce((a, b) => a + b, 0);
  sections.outro = outro.map(wc).reduce((a, b) => a + b, 0);
  const ranges = { cold: [40, 80], intro: [60, 100], acte1: [400, 500], acte2: [400, 500], acte3: [250, 350], pratique: [150, 200], outro: [80, 120] };
  const flags = Object.entries(sections).map(([n, c]) => {
    const [lo, hi] = ranges[n];
    return (c < lo || c > hi) ? '!' + n + '=' + c : n + '=' + c;
  });
  console.log(k, '| paras:', paras.length, '| pauses:', pauseIdx.length, '| total:', total, '|', flags.join(' '));
}
const min = Math.min(...allCounts), max = Math.max(...allCounts), avg = allCounts.reduce((a, b) => a + b, 0) / allCounts.length;
console.log('\nTOTALS: min', min, 'avg', avg.toFixed(1), 'max', max);
console.log('keys count:', Object.keys(d).length);
