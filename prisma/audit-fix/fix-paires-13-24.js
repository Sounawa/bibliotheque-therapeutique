/**
 * fix-paires-13-24.js — Task 5-SB (croisement)
 * Pour num 13-24 : croise `paire` dans les DEUX sens entre
 * la séance universelle et la séance musulmane du même num,
 * quand les deux existent (l'agent parallèle peut finir après).
 *
 * Idempotent : relançable autant de fois que nécessaire.
 * Sortie : compteur de paires croisées + code 0 si 12/12.
 */
const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();

(async () => {
  let croisees = 0;
  const lignes = [];
  for (let num = 13; num <= 24; num++) {
    const uni = await db.seance.findFirst({ where: { num, voie: "universel" } });
    const mu = await db.seance.findFirst({ where: { num, voie: "musulman" } });
    if (uni && mu) {
      if (uni.paire !== mu.id) await db.seance.update({ where: { id: uni.id }, data: { paire: mu.id } });
      if (mu.paire !== uni.id) await db.seance.update({ where: { id: mu.id }, data: { paire: uni.id } });
      croisees++;
      lignes.push(`num ${num}: uni ${uni.id} <-> mu ${mu.id}`);
    } else {
      lignes.push(`num ${num}: ATTENTE — uni: ${uni ? uni.id : "absente"}, mu: ${mu ? mu.id : "absente"}`);
    }
  }
  lignes.forEach(l => console.log(l));
  console.log(`\nPaires croisées: ${croisees}/12`);
  await db.$disconnect();
  process.exit(croisees === 12 ? 0 : 2);
})().catch((e) => { console.error(e); process.exit(1); });
