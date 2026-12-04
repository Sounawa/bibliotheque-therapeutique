/** inspect9.js — vérifie qu'aucun prénom prévu n'existe déjà dans les séances */
const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();
const NAMES = ["Yasmine","Bilal","Aïcha","Kamel","Sara","Hassan","Inès","Malik","David","Fatima","Youssef","Leïla"];
async function main() {
  const all = await db.seance.findMany();
  for (const n of NAMES) {
    const hits = all.filter((s) => (s.html + " " + s.titre + " " + s.meta).includes(n));
    console.log(`${n}: ${hits.length === 0 ? "libre" : "PRIS (" + hits.map((h) => h.voie + ":" + h.num).join(", ") + ")"}`);
  }
}
main().finally(() => process.exit(0));
