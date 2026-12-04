import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();
async function main() {
  const mcs = await db.masterclass.findMany({ select: { slug: true, voie: true } });
  console.log("COUNT:", mcs.length);
  const m = await db.masterclass.findUnique({ where: { slug: "mc-anxiete-presence-apaisante" } });
  console.log("SLUG:", m.slug, "| voie:", m.voie, "| duration:", m.duration, "| price:", m.price, "| priceGroupe:", m.priceGroupe);
  console.log("TITLE:", m.title);
  console.log("TAGLINE:", m.tagline);
  console.log("PILLAR:", m.pillar, "| audience:", m.audience);
  console.log("METHOD:", m.method);
  console.log("PROMISE:", m.promise.slice(0, 200));
  console.log("FORWHO:", m.forWho.slice(0, 150));
  const segs = JSON.parse(m.segments);
  console.log("SEGMENTS:", segs.length);
  console.log("SEG[0]:", JSON.stringify(segs[0]).slice(0, 500));
  console.log("SEG[1] content (first 800):", segs[1].content.slice(0, 800));
  const pauses = segs.filter((s: any) => /^pause/i.test(s.title));
  console.log("PAUSES:", pauses.map((p: any) => p.title));
  console.log("OUTCOMES:", JSON.parse(m.outcomes).slice(0, 3));
  console.log("BONUS:", JSON.parse(m.bonus).slice(0, 3));
  console.log("UPSELL:", m.upsellFormation);
  let all = "";
  for (const s of segs) all += s.title + s.objective + s.content;
  const specials = new Set([...all].filter((c: string) => c.charCodeAt(0) > 127));
  console.log("SPECIAL CHARS:", [...specials].join(" "));
}
main().then(() => db.$disconnect()).catch((e) => { console.error(e); process.exit(1); });
