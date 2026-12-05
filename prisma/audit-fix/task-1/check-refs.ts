/** Task 1 — contexte des refs incertaines + R5 + hadith */
import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();
const strip = (h: string) => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
async function main() {
  const show = await db.podcastShow.findUnique({ where: { slug: 'comptabilite-podcast' }!, include: { episodes: true } });
  const eps = show!.episodes;
  for (const code of ['9', '12']) {
    const e = eps.find(x => x.code === code && x.audience === 'adultes')!;
    const txt = strip(e.script);
    let i = txt.indexOf('R5');
    console.log(`--- ADU ${code} R5 ctx: …${txt.slice(Math.max(0, i - 260), i + 160)}…`);
  }
  const d2 = eps.find(x => x.code === 'E1' ? false : x.title.includes('DEMANDE PROPRE'))!;
  const d2txt = strip(d2.script);
  const buk = d2txt.indexOf('ukh');
  console.log(`--- D2 hadith ctx: ${buk >= 0 ? '…' + d2txt.slice(Math.max(0, buk - 200), buk + 200) + '…' : 'ABSENT'}`);
  // contexte de chaque ref incertaine
  const checks: [string, string, string][] = [
    ['ados', '2', '5:1'], ['ados', '4', '24:30'], ['ados', '9', '40:19'], ['ados', '10', '16:97'],
  ];
  for (const [aud, code, ref] of checks) {
    const e = eps.find(x => x.code === code && x.audience === aud)!;
    const txt = strip(e.script);
    const i = txt.indexOf(ref);
    console.log(`--- CB ${code} (${aud}) ${ref}: …${txt.slice(Math.max(0, i - 180), i + 80)}…`);
  }
  const alch = await db.podcastShow.findUnique({ where: { slug: 'alchimie-podcast' }!, include: { episodes: true } });
  for (const code of ['C4', 'A-C', 'A-Q', 'A-S']) {
    const e = alch!.episodes.find(x => x.code === code)!;
    const txt = strip(e.script);
    const refs = [...new Set(txt.match(/\d+:\d+(?:-\d+)?/g) || [])];
    console.log(`--- AL ${code} refs=${refs.join(' ')}`);
    for (const r of refs) {
      const i = txt.indexOf(r);
      console.log(`    ${r}: …${txt.slice(Math.max(0, i - 150), i + 60).replace(/\n/g, ' ')}…`);
    }
  }
  const qalb = await db.podcastShow.findUnique({ where: { slug: 'qalb-salim-podcast' }!, include: { episodes: true } });
  for (const code of ['B1','B2','B3','B4','B5','B6','B7','B8','B9','B10']) {
    const e = qalb!.episodes.find(x => x.code === code)!;
    const txt = strip(e.script);
    const refs = [...new Set(txt.match(/\d+:\d+(?:-\d+)?/g) || [])];
    console.log(`--- QS ${code} refs=${refs.join(' ')}`);
  }
}
main().then(() => db.$disconnect());
