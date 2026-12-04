const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();

async function main() {
  const ids = [114, 116, 117, 118, 119, 120, 122, 123, 124, 125, 126];
  for (const id of ids) {
    const l = await db.livre.findUnique({ where: { id } });
    const ch = JSON.parse(l.chapitres || "[]");
    console.log(`\n######## id=${id} « ${l.titre} »`);
    for (let i = 0; i < ch.length; i++) {
      const tail = ch[i].html.slice(-260).replace(/\s+/g, ' ');
      const strongEnd = ch[i].html.trim().endsWith('</strong></p>');
      const hasH = (ch[i].html.match(/<h[234][^>]*>/g) || []).join(',');
      const tags = [...new Set((ch[i].html.match(/<(\/?[a-z0-9]+)/g) || []).map(t => t.replace(/[\/0-9]/g, '')))];
      console.log(`  [${i + 1}] "${ch[i].titre}" finStrong=${strongEnd} tags=[${tags.join(',')}]`);
      if (id === 123 || id === 124 || id === 125) console.log(`      TAIL: ...${tail}`);
    }
  }
  await db.$disconnect();
}
main().catch(e => { console.error(e); process.exit(1); });
