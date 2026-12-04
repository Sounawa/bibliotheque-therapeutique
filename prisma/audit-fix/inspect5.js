const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();
async function main() {
  const mcs = await db.masterclass.findMany({ orderBy: { order: 'asc' } });
  console.log('=== DURÉES & VOLUME DES 52 MASTERCLASS ===');
  const byDur = {};
  for (const mc of mcs) {
    const segs = JSON.parse(mc.segments);
    const totalC = segs.reduce((a, s) => a + (s.content?.length || 0), 0);
    // dernière borne TC
    let lastEnd = 0;
    for (const s of segs) {
      const m = /(\d{1,2}):(\d{2})\s*[—–-]\s*(\d{1,2}):(\d{2})/.exec(s.t || '');
      if (m) lastEnd = Math.max(lastEnd, parseInt(m[3])*60 + parseInt(m[4]));
    }
    byDur[mc.duration] = (byDur[mc.duration] || 0) + 1;
    if (mc.order <= 6 || totalC < 9000) {
      console.log(mc.slug, '| dur:', mc.duration, 'h | fin TC:', Math.round(lastEnd/60*10)/10, 'h | contenu:', totalC, 'c | segs:', segs.length);
    }
  }
  console.log('Répartition durées:', JSON.stringify(byDur));
  const lens = mcs.map(mc => JSON.parse(mc.segments).reduce((a, s) => a + (s.content?.length || 0), 0));
  console.log('Contenu segments min/moy/max:', Math.min(...lens), Math.round(lens.reduce((a,b)=>a+b,0)/lens.length), Math.max(...lens));

  // Familles de protocoles (pour comprendre les 4 thérapies)
  const fams = await db.protocole.groupBy({ by: ['famille'], _count: true });
  console.log('\n=== FAMILLES PROTOCOLES:', JSON.stringify(fams));

  // Les méthodes des masterclass
  const methods = await db.masterclass.groupBy({ by: ['method'], _count: true });
  console.log('\n=== MÉTHODES MASTERCLASS:');
  methods.forEach(m => console.log('-', m.method.slice(0, 90), '×', m._count));
}
main().finally(()=>process.exit(0));
