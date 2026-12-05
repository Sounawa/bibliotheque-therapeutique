const { PrismaClient } = require("@prisma/client");
const db = new PrismaClient();
(async () => {
  const mcs = await db.masterclass.findMany();
  const kinds = {};
  let noQuote = 0, segsTotal = 0, contentNoInstr = 0, pratiqueNoSteps = 0, contentNoPoints = 0;
  for (const m of mcs) {
    const segs = JSON.parse(m.segments);
    for (const s of segs) {
      segsTotal++;
      const kind = /^pause/i.test(s.title.trim()) ? "pause" : /pratique|exercice/i.test(s.title) ? "pratique" : /question/i.test(s.title) ? "qna" : "content";
      if (kind === "content" || kind === "pratique") {
        const nq = (s.content.match(/<blockquote>/gi) || []).length;
        const nstr = (s.content.match(/<strong>/gi) || []).length;
        const nmi = /<em>\s*Micro-instruction/i.test(s.content) ? 1 : 0;
        const nsteps = (s.content.match(/<strong>\d+\.<\/strong>/g) || []).length;
        if (nq === 0) noQuote++;
        if (kind === "content" && !nmi) contentNoInstr++;
        if (kind === "content" && nstr < 4) contentNoPoints++;
        if (kind === "pratique" && nsteps >= 2) pratiqueNoSteps++;
      }
    }
  }
  console.log("segments:", segsTotal, "| sans blockquote:", noQuote, "| content sans micro-instruction:", contentNoInstr, "| content avec <2 phrases fortes:", contentNoPoints, "| pratique avec étapes numérotées:", pratiqueNoSteps);
  await db.$disconnect();
})().catch(e=>{console.error(e);process.exit(1)});
