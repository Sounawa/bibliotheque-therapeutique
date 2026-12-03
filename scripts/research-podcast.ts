/* Recherche web : bonnes pratiques podcast + écriture thérapeutique */
import ZAI from 'z-ai-web-dev-sdk'

async function search(zai: any, query: string, num = 8) {
  try {
    const res = await zai.functions.invoke('web_search', { query, num })
    return res || []
  } catch (e) {
    console.error('FAIL', query, (e as Error).message)
    return []
  }
}

async function main() {
  const zai = await ZAI.create()
  const queries = [
    'comment écrire un bon script de podcast qui accroche structure hook storytelling',
    'podcast script structure best practices hook cold open monologue',
    'comment faire un podcast qui donne envie d écouter techniques narration',
    'écriture méditation guidée guidage vocal bien-être script bonnes pratiques',
  ]
  for (const q of queries) {
    console.log('\n═══════════════════════════════════════════════════════')
    console.log('Q:', q)
    const results = await search(zai, q)
    for (const r of results as any[]) {
      console.log('---')
      console.log('T:', (r.name || '').slice(0, 100))
      console.log('U:', (r.url || '').slice(0, 110))
      console.log('S:', (r.snippet || '').slice(0, 400))
    }
  }
}
main()
