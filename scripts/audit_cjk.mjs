// Audit CJK/glyphes renforcé — question ciblée sur TOUTe écriture ressemblante.
// Usage: node scripts/audit_cjk.mjs <dir> [logfile]
import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';

const DIR = process.argv[2];
const LOGF = process.argv[3] || '/tmp/audit_cjk.log';
const Q = `You are a strict quality-control inspector hunting for ANY writing in this artwork. Examine EVERY area at maximum detail: banners, ribbons, book pages, book spines, scrolls, documents, papers, walls, door frames, window frames, sky, clouds, ornaments, medallions, floating elements, labels, tags. Report ANY mark that resembles writing of ANY kind: Latin letters, Chinese/Japanese/Korean-style characters or glyphs, Arabic script, runes, numerals, calligraphy, or pseudo-writing squiggle lines that imitate a script (even decorative, even tiny, even unreadable). Answer exactly "CLEAN" if there is truly nothing, otherwise "GLYPHS: <location + what you see>"`;
const keys = fs.readdirSync(DIR).filter(f => f.endsWith('.png')).map(f => f.replace('.png', ''));
fs.writeFileSync(LOGF, '');

async function scan(key, zai) {
  const b64 = fs.readFileSync(`${DIR}/${key}.png`).toString('base64');
  for (let t = 1; t <= 3; t++) {
    try {
      const r = await zai.chat.completions.createVision({
        messages: [{ role: 'user', content: [
          { type: 'text', text: Q },
          { type: 'image_url', image_url: { url: `data:image/png;base64,${b64}` } },
        ] }],
        thinking: { type: 'disabled' },
      });
      await new Promise(res => setTimeout(res, 700));
      return (r.choices[0]?.message?.content || 'ERR').trim().replace(/\s+/g, ' ').slice(0, 180);
    } catch (e) {
      if (t === 3) return `ERREUR: ${String(e).slice(0, 50)}`;
      await new Promise(res => setTimeout(res, 5000 * t));
    }
  }
}

const zai = await ZAI.create();
const flagged = [];
let i = 0;
async function worker(q) {
  while (q.length) {
    const k = q.shift();
    const v = await scan(k, zai);
    i++;
    const bad = v.toUpperCase().startsWith('GLYPHS');
    if (bad) flagged.push(k);
    fs.appendFileSync(LOGF, `${bad ? '⚠️' : v === 'CLEAN' ? 'ok' : '??'} | ${k} | ${v}\n`);
    if (i % 20 === 0) console.log(`${i}/${keys.length}… (${flagged.length} fautives)`);
  }
}
const q = [...keys];
await Promise.all(Array.from({ length: 3 }, () => worker(q)));
console.log(`\nScanné ${keys.length} dans ${DIR} | FAUTIVES: ${flagged.length}`);
if (flagged.length) console.log(flagged.join('\n'));
