import fs from 'fs';
const dir = '/home/z/my-project/tool-results/madarij-frag';
const lines = [];
const lengths = [];
for (let i = 0; i < 22; i++) {
  const raw = fs.readFileSync(dir + '/' + String(i).padStart(2, '0') + '.html', 'utf8');
  const s = raw.replace(/\n/g, '').trim();
  lengths.push([i, s.length]);
  if (s.includes('`') || s.includes('${')) { console.log('INTERDIT dans', i); }
  lines.push('  "' + i + '": `' + s + '`,');
}
const out = 'export const SCRIPTS: Record<string, string> = {\n' + lines.join('\n') + '\n};\n';
fs.mkdirSync('/home/z/my-project/data-source-v2', { recursive: true });
fs.writeFileSync('/home/z/my-project/data-source-v2/podcast-madarij.ts', out);
for (const [i, l] of lengths) {
  const min = i === 0 ? 3200 : 2900;
  const max = i === 0 ? 4600 : 4200;
  const ok = l >= min && l <= max ? 'OK' : '** ' + (l < min ? 'TROP COURT' : 'TROP LONG') + ' **';
  console.log(String(i).padStart(2) + ' : ' + l + ' ' + ok);
}
const tot = lengths.map(x => x[1]);
console.log('min=' + Math.min(...tot) + ' avg=' + Math.round(tot.reduce((a, b) => a + b) / tot.length) + ' max=' + Math.max(...tot));
