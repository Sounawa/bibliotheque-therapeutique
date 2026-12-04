const { PrismaClient } = require("@prisma/client");
const db = new PrismaClient();
(async () => {
  const mcs = await db.masterclass.findMany({ orderBy: { order: "asc" } });
  // charge via bun (TS auto-compile)
  const slides = await import("/home/z/my-project/src/lib/mc-slides.ts");
  let min = 999, max = 0, minSlug = "", maxSlug = "";
  const counts = {};
  for (const m of mcs) {
    const segs = JSON.parse(m.segments);
    const mcData = {
      slug: m.slug, title: m.title, tagline: m.tagline, promise: m.promise, method: m.method,
      voie: m.voie, pillar: m.pillar, pillarLabel: m.pillar, audience: m.audience,
      duration: m.duration, price: m.price, priceGroupe: m.priceGroupe,
      outcomes: JSON.parse(m.outcomes), bonus: JSON.parse(m.bonus), segments: segs,
    };
    const deck = slides.buildDeck(mcData);
    counts[m.duration] = counts[m.duration] || { n: 0, slides: 0 };
    counts[m.duration].n++; counts[m.duration].slides += deck.length;
    if (deck.length < min) { min = deck.length; minSlug = m.slug; }
    if (deck.length > max) { max = deck.length; maxSlug = m.slug; }
    deck.forEach((s, i) => slides.renderSlideSvg(s.def, mcData, i, deck.length));
  }
  console.log("decks testés:", mcs.length, "| min:", min, `(${minSlug})`, "| max:", max, `(${maxSlug})`);
  for (const [d, v] of Object.entries(counts)) console.log(`${d}h: moyenne ${(v.slides/v.n).toFixed(1)} slides sur ${v.n} decks`);
  const first = JSON.parse(mcs[0].segments);
  console.log("fmtTC sample:", first[0].t, "->", slides.fmtTC(first[0].t), "| agenda:", slides.fmtTCShort(first[3]?.t || first[0].t));
  await db.$disconnect();
})().catch(e=>{console.error(e);process.exit(1)});
