/**
 * FOLLOW-UP Correction 1 — dernière phrase « replay » de mc-qiyam-batir-ses-nuits
 * (apostrophe typographique) + vérification exhaustive que toutes les opérations
 * de fix-mc-bonus.ts ont bien été appliquées.
 * Exécution : cd /home/z/my-project && bun prisma/audit-fix/fix-mc-bonus-followup.ts
 */
import { PrismaClient } from '@prisma/client';

const db = new PrismaClient();

const QIYAM_FIND =
  'pas. replay reste disponible trente jours — la pratique guidée s’y regarde seule, autant de fois que votre nuit le demande.';
const QIYAM_REPLACE =
  'pas. Le livret reprend le protocole pas à pas — la pratique guidée s’y déroule seule, autant de fois que votre nuit le demande.';

async function main() {
  const r = await db.masterclass.findUnique({
    where: { slug: 'mc-qiyam-batir-ses-nuits' },
    select: { segments: true },
  });
  const segs: Array<{ t: string; title: string; objective: string; content: string }> = JSON.parse(r!.segments);
  let fired = 0;
  for (const s of segs) {
    if (s.content.includes(QIYAM_FIND)) {
      const i = s.content.indexOf(QIYAM_FIND);
      if (s.content.indexOf(QIYAM_FIND, i + 1) >= 0) throw new Error('qiyam: occurrence non unique');
      s.content = s.content.slice(0, i) + QIYAM_REPLACE + s.content.slice(i + QIYAM_FIND.length);
      fired++;
    }
  }
  if (fired !== 1) throw new Error(`qiyam: ${fired} remplacement(s) au lieu de 1`);
  await db.masterclass.update({
    where: { slug: 'mc-qiyam-batir-ses-nuits' },
    data: { segments: JSON.stringify(segs) },
  });
  console.log('qiyam: phrase replay réécrite.');

  // Vérification globale finale
  const rows = await db.masterclass.findMany({ select: { slug: true, bonus: true, segments: true } });
  const PROTECTED = new Set(['mc-ramadan-preparer-son-coeur', 'mc-stress-au-travail-sakina']);
  let badBonus = 0, badContent = 0;
  for (const row of rows as any[]) {
    if (PROTECTED.has(row.slug)) continue;
    const bonus = JSON.parse(row.bonus || '[]') as string[];
    const segs2 = JSON.parse(row.segments) as Array<{ content: string }>;
    for (const b of bonus) {
      if (/replay/i.test(b)) { badBonus++; console.log('REPLAY BONUS:', row.slug, '|', b); }
      if (/PDF/i.test(b)) { badBonus++; console.log('PDF BONUS:', row.slug, '|', b); }
    }
    for (const s of segs2) {
      if (/replay/i.test(s.content)) { badContent++; console.log('REPLAY CONTENU:', row.slug, '|', s.title); }
    }
  }
  console.log(`Reste — bonus : ${badBonus}, contenus : ${badContent} (hors MC protégées)`);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => db.$disconnect());
