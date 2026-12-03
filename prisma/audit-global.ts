/* Audit global de tous les contenus — longueurs, vides, qualité */
import { PrismaClient } from '@prisma/client'
const db = new PrismaClient()

function wc(s: string) { return s ? s.trim().split(/\s+/).length : 0 }
function bar(n: number, max: number, w = 40) {
  const f = Math.max(0, Math.min(w, Math.round((n / max) * w)))
  return '█'.repeat(f) + '·'.repeat(w - f)
}

async function main() {
  console.log('\n═══════════════════════════════════════════════════════════')
  console.log(' AUDIT GLOBAL DU CONTENU — ' + new Date().toISOString())
  console.log('═══════════════════════════════════════════════════════════')

  // ── 1. PROTOCOLES : déroulés des séances
  const protos = await db.protocole.findMany({ orderBy: { id: 'asc' } })
  console.log(`\n── 1. PROTOCOLES (${protos.length}) ──────────────────────`)
  let protosSansDeroule = 0, protosDerouleMaigre = 0
  const derouleLens: { id: string; words: number; phases: number }[] = []
  for (const p of protos) {
    let phases = 0, words = 0
    try {
      const d = JSON.parse(p.deroule || '[]')
      phases = Array.isArray(d) ? d.length : 0
      words = Array.isArray(d) ? d.reduce((a: number, ph: any) => a + wc(ph.corps || ''), 0) : 0
    } catch { /* vide */ }
    derouleLens.push({ id: p.id, words, phases })
    if (phases === 0 || words === 0) protosSansDeroule++
    else if (words < 300) protosDerouleMaigre++
  }
  console.log(`   Déroulé VIDE ou inexistant : ${protosSansDeroule}/${protos.length}`)
  console.log(`   Déroulé < 300 mots (maigre) : ${protosDerouleMaigre}/${protos.length}`)
  console.log(`   Distribution déroulé (mots, 40 mots/min) :`)
  for (const d of derouleLens.sort((a, b) => a.words - b.words).slice(0, 10))
    console.log(`     ${d.id.padEnd(12)} ${String(d.phases).padStart(2)} phases  ${bar(d.words, 2500)} ${String(d.words).padStart(5)} mots`)
  const totalProtos = derouleLens.reduce((a, d) => a + d.words, 0)
  console.log(`   Moyenne déroulé : ${Math.round(totalProtos / Math.max(1, protos.length))} mots`)
  console.log(`   objectif/materiel/securite vides : ${protos.filter(p => !p.objectif || !p.materiel || !p.securite).length}/${protos.length}`)

  // ── 2. MASTERCLASS
  const mcs = await db.masterclass.findMany({ orderBy: { order: 'asc' } })
  console.log(`\n── 2. MASTERCLASS (${mcs.length}) ─────────────────────────`)
  let segWords = 0, segCount = 0
  for (const m of mcs) {
    let segWordsMc = 0
    try {
      const segs = JSON.parse(m.segments || '[]')
      segCount += segs.length
      segWordsMc = segs.reduce((a: number, s: any) => a + wc((s.script || '') + (s.anim || '') + (s.exercice || '') + (s.points || '')), 0)
      segWords += segWordsMc
    } catch { /* */ }
    const px = m.price, pg = m.priceGroupe
    const flag = segWordsMc < 1500 ? '⚠️ CONTENU FAIBLE' : px < 100 ? '⚠️ PRIX<100' : 'ok'
    console.log(`   ${m.slug.padEnd(30)} prix ${String(px).padStart(3)}€ /groupe ${String(pg).padStart(4)}€  segs ${String((JSON.parse(m.segments || '[]') as any[]).length).padStart(2)}  ${String(segWordsMc).padStart(5)} mots  ${flag}`)
  }
  console.log(`   Moyenne segments/masterclass : ${(segCount / Math.max(1, mcs.length)).toFixed(1)} · moyenne mots : ${Math.round(segWords / Math.max(1, mcs.length))}`)

  // ── 3. PODCASTS : scripts
  const shows = await db.podcastShow.findMany({ include: { episodes: { orderBy: { order: 'asc' } } }, orderBy: { order: 'asc' } })
  console.log(`\n── 3. PODCASTS (${shows.length} shows) ─────────────────────`)
  for (const s of shows) {
    const lens = s.episodes.map(e => wc(e.script))
    const avg = Math.round(lens.reduce((a, b) => a + b, 0) / Math.max(1, lens.length))
    const min = Math.min(...lens), max = Math.max(...lens)
    const faibles = lens.filter(l => l < 1200).length
    console.log(`   ${s.slug.padEnd(22)} ${String(s.episodes.length).padStart(3)} ép.  moy ${String(avg).padStart(5)} m  min ${String(min).padStart(4)}  max ${String(max).padStart(5)}  <1200m : ${faibles}/${lens.length}`)
  }
  // exemple le plus faible du registre 1
  const r1 = shows.find(s => s.episodes.some(e => e.script.includes('ACTES') || e.script.includes('MAQUILLAGE')))
  const allEps = shows.flatMap(s => s.episodes)
  const weakest = allEps.filter(e => wc(e.script) < 900).slice(0, 8)
  console.log(`   Épisodes < 900 mots : ${allEps.filter(e => wc(e.script) < 900).length}/${allEps.length}`)
  for (const e of weakest.slice(0, 5)) console.log(`     - [${e.code} ${e.num}] ${e.title} → ${wc(e.script)} mots`)

  // ── 4. FORMATIONS : épisodes html
  const forms = await db.formation.findMany({ include: { episodes: true }, orderBy: { order: 'asc' } })
  console.log(`\n── 4. FORMATIONS (${forms.length}) ─────────────────────────`)
  for (const f of forms) {
    const lens = f.episodes.map(e => wc(e.html.replace(/<[^>]+>/g, ' ')))
    const avg = Math.round(lens.reduce((a, b) => a + b, 0) / Math.max(1, lens.length))
    const faibles = lens.filter(l => l < 800).length
    console.log(`   ${f.code.padEnd(8)} ${f.name.slice(0, 44).padEnd(44)} ${String(f.episodes.length).padStart(3)} ép.  moy ${String(avg).padStart(5)} m  <800m : ${faibles}/${lens.length}`)
  }

  // ── 5. BIBLIOTHÈQUE : livres, maladies, séances, versets, cartes
  const [livres, maladies, seances, versets, cartes] = await Promise.all([
    db.livre.findMany(), db.maladie.findMany(), db.seance.findMany(), db.verset.findMany(), db.carte.findMany()
  ])
  console.log(`\n── 5. BIBLIOTHÈQUE ────────────────────────────────────────`)
  console.log(`   Livres : ${livres.length}`)
  const statuts = {} as Record<string, number>
  for (const l of livres) { statuts[l.statut] = (statuts[l.statut] || 0) + 1 }
  console.log(`   Statuts : ${JSON.stringify(statuts)}`)
  const resumeLens = livres.map(l => wc(l.resume))
  console.log(`   Résumés livres : moy ${Math.round(resumeLens.reduce((a, b) => a + b, 0) / Math.max(1, resumeLens.length))} mots, min ${Math.min(...resumeLens)}, max ${Math.max(...resumeLens)}`)
  console.log(`   Livres par statut (contenu réel présent ?) :`)
  for (const l of livres.slice(0, 30)) console.log(`     [${l.statut}] ${l.titre.slice(0, 50).padEnd(50)} résumé ${wc(l.resume)} mots`)

  console.log(`\n   Maladies : ${maladies.length}`)
  const dLens = maladies.map(m => wc(m.description + ' ' + m.remede))
  console.log(`   Description+remède : moy ${Math.round(dLens.reduce((a, b) => a + b, 0) / Math.max(1, dLens.length))} mots, min ${Math.min(...dLens)}, max ${Math.max(...dLens)}`)
  for (const m of maladies.slice(0, 27)) console.log(`     #${String(m.num).padStart(2)} ${m.nom.slice(0, 40).padEnd(40)} ${String(wc(m.description + ' ' + m.remede)).padStart(4)} mots`)

  console.log(`\n   Séances : ${seances.length}`)
  for (const s of seances) console.log(`     #${String(s.num).padStart(2)} ${s.titre.slice(0, 46).padEnd(46)} ${String(wc(s.html.replace(/<[^>]+>/g, ' '))).padStart(5)} mots`)

  console.log(`\n   Versets : ${versets.length} · Cartes : ${cartes.length}`)

  // ── 6. ARTICLES
  const arts = await db.article.findMany()
  console.log(`\n── 6. ARTICLES (${arts.length}) ────────────────────────────`)
  for (const a of arts) console.log(`   [${a.section}] ${a.title.slice(0, 44).padEnd(44)} ${String(wc(a.html.replace(/<[^>]+>/g, ' '))).padStart(5)} mots`)

  console.log('\n═══════════════ FIN AUDIT ═══════════════\n')
  await db.$disconnect()
}
main()
