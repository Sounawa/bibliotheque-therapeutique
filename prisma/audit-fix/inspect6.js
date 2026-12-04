const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();
async function main() {
  // Chercher "thérapie" dans articles et protocoles
  const arts = await db.article.findMany({ select: { slug: true, title: true, section: true } });
  console.log('=== ARTICLES:', arts.length);
  arts.forEach(a => console.log('-', a.slug, '|', a.section, '|', a.title));
  // les protocoles "clinique" : quelles thérapies ?
  const protos = await db.protocole.findMany({ where: { famille: 'clinique' }, select: { id: true, nom: true } });
  console.log('\n=== PROTOCOLES CLINIQUES:');
  protos.forEach(p => console.log('-', p.id, '|', p.nom));
}
main().finally(()=>process.exit(0));
