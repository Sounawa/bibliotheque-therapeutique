/** inspect8.js — dump protocoles A-K (nom, objectif, sécurité) */
const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();
async function main() {
  for (const id of ["A","B","C","D","E","F","G","H","I","J","K"]) {
    const p = await db.protocole.findUnique({ where: { id } });
    if (!p) { console.log(`${id}: ABSENT`); continue; }
    console.log(`\n[${id}] nom="${p.nom}" famille=${p.famille} verset=${p.verset} duree=${p.duree}`);
    console.log(`  objectif: ${p.objectif.slice(0, 220)}`);
    console.log(`  securite: ${p.securite.slice(0, 220)}`);
  }
}
main().finally(() => process.exit(0));
