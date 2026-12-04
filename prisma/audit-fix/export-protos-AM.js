// Export complet des protocoles A..M pour lecture
import { PrismaClient } from "@prisma/client";
import { writeFileSync } from "fs";

const db = new PrismaClient();
const ids = ["A","B","C","D","E","F","G","H","I","J","K","L","M"];

for (const id of ids) {
  const p = await db.protocole.findUnique({ where: { id } });
  if (!p) { console.log(`!! protocole ${id} introuvable`); continue; }
  const phases = JSON.parse(p.deroule);
  let out = `===== ${p.id} — ${p.nom} =====\n`;
  out += `famille=${p.famille} public=${p.publicCible} tranche=${p.trancheAge} duree=${p.duree}\n`;
  out += `CONSIGNE: ${p.consigne}\n`;
  out += `OBJECTIF: ${p.objectif}\n`;
  out += `MATERIEL: ${p.materiel}\n`;
  out += `SECURITE: ${p.securite}\n`;
  out += `VERSET: ${p.verset}\n`;
  phases.forEach((ph, i) => {
    out += `\n----- PHASE ${i} : ${ph.nom} (durée: ${ph.duree}) -----\n`;
    out += ph.corps + "\n";
  });
  writeFileSync(`prisma/audit-fix/proto-${id}.txt`, out);
  console.log(`${id}: ${phases.length} phases -> proto-${id}.txt (${out.length} chars)`);
}
await db.$disconnect();
