const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();
async function main() {
  const ids = ['A','B','C','D','E','F','G','H','I','J','K','V','W','X','Y','Z','AA','AB','AC','AE','AF','AG'];
  for (const id of ids) {
    const p = await db.protocole.findUnique({ where: { id } });
    if (!p) { console.log(id, 'INTROUVABLE'); continue; }
    // extraire les références coraniques du déroulé + consigne + objectif
    const hay = [p.verset, p.consigne, p.objectif, p.deroule].join(' ');
    const refs = [...hay.matchAll(/(\d{1,2}):(\d{1,3})(?:-(\d{1,3}))?/g)].map(m => m[0]);
    const versetField = (p.verset || '').slice(0, 200);
    console.log('---', id, '|', p.nom, '| public:', p.publicCible);
    console.log('   verset field:', versetField);
    console.log('   refs trouvées:', [...new Set(refs)].join(', '));
  }
}
main().finally(()=>process.exit(0));
