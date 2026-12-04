const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();
async function main() {
  const mcCount = await db.masterclass.count();
  console.log('=== MASTERCLASS:', mcCount);
  const mc = await db.masterclass.findFirst({ orderBy: { order: 'asc' } });
  console.log('slug:', mc.slug, '| voie:', mc.voie, '| duree:', mc.duration, 'min | price:', mc.price);
  console.log('--- segments (premier 1500c):');
  console.log(mc.segments.slice(0, 1500));
  console.log('--- longueur segments:', mc.segments.length);
  console.log('--- bonus (300c):', mc.bonus.slice(0, 300));
}
main().finally(()=>process.exit(0));
