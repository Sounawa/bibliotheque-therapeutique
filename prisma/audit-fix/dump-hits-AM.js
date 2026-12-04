// Dump compact des hits A-M depuis protos-supports.json
import { readFileSync } from "fs";
const all = JSON.parse(readFileSync("prisma/audit-fix/protos-supports.json", "utf8"));
const ids = ["A","B","C","D","E","F","G","H","I","J","K","L","M"];
for (const entry of all.filter(e => ids.includes(e.id))) {
  console.log(`\n########## ${entry.id} — ${entry.nom} (${entry.hits.length} hits) ##########`);
  for (const h of entry.hits) {
    console.log(`  [phase ${h.phase}] ${h.nom}`);
    console.log(`    PHRASE: ${h.phrase}`);
  }
}
