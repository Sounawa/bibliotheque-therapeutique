// Audit VLM : détecte le texte IA dessiné dans les 48 fonds bruts (.ai-covers).
// Le texte IA est souvent minuscule et invisible sur les vignettes — le VLM le voit.
import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';

const MC = process.argv[2] === '--mc';
const only = MC ? process.argv.slice(3) : process.argv.slice(2);
const OUT = MC ? '/home/z/my-project/repos/bibliotheque-therapeutique/.ai-mc' : '/home/z/my-project/repos/bibliotheque-therapeutique/.ai-covers';
let keys = fs.readdirSync(OUT).filter(f => f.endsWith('.png')).map(f => f.replace('.png', ''));
if (only.length) keys = keys.filter(k => only.includes(k));
const Q = MC
  ? `Inspect this artwork very carefully. Answer two things separated by ' | '. (1) Does it contain ANY visible text, letters, words or lettering (any language, including gibberish)? Transcribe exactly what you see, or NONE. (2) Does it contain ANY person, human figure, silhouette, face or body part (including hands)? Answer PERSON or NO-PERSON.`
  : `Inspect this artwork very carefully, including tiny details, ornaments, objects, books, pages, banners, signs, windows and backgrounds. Does it contain ANY visible text: letters, words, numbers, signage or lettering (in any language, including gibberish pseudo-writing)? If yes, transcribe exactly what you see. If there is truly none, reply with exactly NONE.`;

async function scan(key, zai) {
  const b64 = fs.readFileSync(`${OUT}/${key}.png`).toString('base64');
  for (let t = 1; t <= 4; t++) {
    try {
      const r = await zai.chat.completions.createVision({
        messages: [{ role: 'user', content: [
          { type: 'text', text: Q },
          { type: 'image_url', image_url: { url: `data:image/png;base64,${b64}` } },
        ] }],
        thinking: { type: 'disabled' },
      });
      await new Promise(res => setTimeout(res, 1200));
      return (r.choices[0]?.message?.content || 'ERR').trim().replace(/\s+/g, ' ').slice(0, 140);
    } catch (e) {
      if (t === 4) return `ERREUR: ${String(e).slice(0, 60)}`;
      await new Promise(res => setTimeout(res, 6000 * t));
    }
  }
}

const zai = await ZAI.create();
const flagged = [];
let i = 0;
async function worker(queue) {
  while (queue.length) {
    const k = queue.shift();
    const v = await scan(k, zai);
    i++;
    const bad = !MC && v.toUpperCase() !== 'NONE' && !v.startsWith('ERREUR');
    if (bad) flagged.push(k);
    const badge = MC
      ? (((v.split('|')[1] || '').trim().toUpperCase().startsWith('PERSON') && !(v.split('|')[1] || '').toUpperCase().includes('NO-PERSON')) ? '⚠️ PERSONNE' : 'ok')
        + ((v.split('|')[0] || '').trim().toUpperCase() !== 'NONE' ? ' +TEXTE' : '')
      : bad ? '⚠️  TEXTE' : v === 'NONE' ? 'ok' : 'err';
    console.log(`${badge} | ${k} | ${v}`);
  }
}
const queue = [...keys];
await Promise.all(Array.from({ length: 2 }, () => worker(queue)));
console.log(`\nScanné: ${keys.length} | AVEC TEXTE IA: ${flagged.length}${flagged.length ? ' → ' + flagged.join(', ') : ''}`);
