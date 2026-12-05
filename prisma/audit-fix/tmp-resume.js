const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();
async function main() {
  const l = await db.livre.findUnique({ where: { id: 16 } });
  console.log("RESUME 16:", l.resume);
  const l2 = await db.livre.findUnique({ where: { id: 19 } });
  console.log("RESUME 19:", l2.resume);
  await db.$disconnect();
}
main().catch(e => { console.error(e); process.exit(1); });
