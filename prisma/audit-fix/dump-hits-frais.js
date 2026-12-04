// Dump des hits FRAIS (post-fix) pour A-M — même regex que scan-protos.js
import { PrismaClient } from "@prisma/client";
import { writeFileSync } from "fs";
const db = new PrismaClient();
const ids = ["A","B","C","D","E","F","G","H","I","J","K","L","M"];
const regex = /(liste|grille|feuille|tableau|fiche|échelle|bracelet|carnet|carte|papiers?|colonnes)/i;
for (const id of ids) {
  const p = await db.protocole.findUnique({ where: { id } });
  const phases = JSON.parse(p.deroule);
  console.log(`\n########## ${id} — ${p.nom} ##########`);
  phases.forEach((ph, idx) => {
    const sentences = (ph.corps || "").split(/(?<=[.!?])\s+/);
    for (const s of sentences) {
      if (regex.test(s)) console.log(`  [ph ${idx}] ${s.trim().slice(0, 240)}`);
    }
  });
}
await db.$disconnect();
