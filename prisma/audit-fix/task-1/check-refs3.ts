import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();
const strip = (h: string) => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
async function main() {
  const cb = await db.podcastShow.findUnique({ where: { slug: 'comptabilite-podcast' }!, include: { episodes: true } });
  for (const [aud, code, ref] of [['ados','1','94:5-6'],['ados','2','5:1'],['ados','3','59:18'],['ados','4','24:30'],['ados','6','4:32'],['ados','9','40:19'],['ados','10','16:97']] as [string,string,string][]) {
    const e = cb!.episodes.find(x => x.code === code && x.audience === aud)!;
    const txt = strip(e.script);
    const i = txt.indexOf(ref);
    console.log(`--- CB ${aud} ${code} ${ref}: …${txt.slice(Math.max(0, i - 190), i + 90)}…`);
  }
  const alch = await db.podcastShow.findUnique({ where: { slug: 'alchimie-podcast' }!, include: { episodes: true } });
  const d2 = alch!.episodes.find(x => x.code === 'D2')!;
  const d2txt = strip(d2.script);
  const buk = d2txt.indexOf('ukh');
  console.log(`--- AL D2 hadith: ${buk >= 0 ? '…' + d2txt.slice(Math.max(0, buk - 220), buk + 220) + '…' : 'ABSENT'}`);
  for (const code of ['C4','A-C','A-Q','A-S','A-A','A-I','A-K','A-L','A-M','A-N','A-O','A-P','A-R','A-T','A-U','D1','D3','D4','D5','D6','D7','D8']) {
    const e = alch!.episodes.find(x => x.code === code)!;
    const txt = strip(e.script);
    const refs = [...new Set(txt.match(/\d+:\d+(?:-\d+)?/g) || [])];
    console.log(`--- AL ${code} refs=[${refs.join(' ')}] oldmeta="${e.meta}"`);
    for (const r of refs) {
      const i = txt.indexOf(r);
      console.log(`    ${r}: …${txt.slice(Math.max(0, i - 130), i + 60)}…`);
    }
  }
  const qalb = await db.podcastShow.findUnique({ where: { slug: 'qalb-salim-podcast' }!, include: { episodes: true } });
  for (const code of ['B1','B2','B3','B4','B5','B6','B7','B8','B9','B10','E1','E2','E3','E4','E5','E6','E7','E8']) {
    const e = qalb!.episodes.find(x => x.code === code)!;
    const txt = strip(e.script);
    const refs = [...new Set(txt.match(/\d+:\d+(?:-\d+)?/g) || [])];
    console.log(`--- QS ${code} refs=[${refs.join(' ')}]`);
  }
  const mad = await db.podcastShow.findUnique({ where: { slug: 'madarij-podcast' }!, include: { episodes: true } });
  for (const code of ['E2.1','E2.2','E2.3']) {
    const e = mad!.episodes.find(x => x.code === code)!;
    const txt = strip(e.script);
    const refs = [...new Set(txt.match(/\d+:\d+(?:-\d+)?/g) || [])];
    console.log(`--- MD ${code} refs=[${refs.join(' ')}]`);
  }
}
main().then(() => db.$disconnect());
