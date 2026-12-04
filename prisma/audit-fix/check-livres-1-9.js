const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();
const emoji = /[\u{1F000}-\u{1FAFF}\u{2190}-\u{2BFF}\u{FE0F}]/u;

async function main() {
  const livres = await db.livre.findMany({ where: { id: { lte: 9 } }, orderBy: { id: 'asc' } });
  let ok = true;
  for (const l of livres) {
    let ch = [];
    try { ch = JSON.parse(l.chapitres || '[]'); } catch (e) { ok = false; console.log(l.id, '|', l.titre, '| JSON INVALIDE'); continue; }
    const bad = [];
    if (l.statut !== 'livré') bad.push('statut=' + l.statut);
    if (ch.length < 4) bad.push('chapitres=' + ch.length);
    for (const c of ch) {
      const n = c.html.length;
      if (n < 1100) bad.push(`"${c.titre}" ${n}c <1100`);
      else if (n < 1300) bad.push(`"${c.titre}" ${n}c <1300 (objectif rédaction)`);
      else if (n > 2200) bad.push(`"${c.titre}" ${n}c >2200`);
      const s = (c.html.match(/<strong>/g) || []).length;
      if (s !== 1) bad.push(`"${c.titre}" strong=${s}`);
      if (!c.html.includes('<h4>')) bad.push(`"${c.titre}" sans h4`);
      if (!c.html.includes('<p>')) bad.push(`"${c.titre}" sans p`);
      if (c.html.includes('**') || /<p>[-#*]/.test(c.html) || /<li>[^<]*[-#*]\s/.test(c.html)) bad.push(`"${c.titre}" markdown suspect`);
      if (emoji.test(c.html)) bad.push(`"${c.titre}" emoji`);
      const tags = c.html.match(/<\/?[a-z4]+[^>]*>/g) || [];
      const autorises = ['<h4>', '</h4>', '<p>', '</p>', '<ul>', '</ul>', '<ol>', '</ol>', '<li>', '</li>', '<strong>', '</strong>'];
      for (const t of tags) if (!autorises.includes(t)) bad.push(`"${c.titre}" tag non autorisé: ${t}`);
    }
    const total = ch.reduce((a, c) => a + c.html.length, 0);
    console.log(l.id, '|', l.titre, '|', ch.length, 'ch |', total, 'c |', bad.length ? 'PROBLEMES: ' + bad.join(' ; ') : 'ok');
    if (bad.length) ok = false;
  }
  console.log(ok ? 'TOUT OK' : 'CORRECTIONS NECESSAIRES');
}
main().finally(() => process.exit(0));
