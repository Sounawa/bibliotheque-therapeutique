import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();
const WIN_EXTRA = new Set([0x20AC,0x201A,0x0192,0x201E,0x2026,0x2020,0x2021,0x02C6,0x2030,0x0160,0x2039,0x0152,0x017D,0x2018,0x2019,0x201C,0x201D,0x2022,0x2013,0x2014,0x02DC,0x2122,0x0161,0x203A,0x0153,0x017E,0x0178]);
function isWA(c: string) { const cp = c.codePointAt(0)!; if (c === "\n" || c === "\t" || c === "\r") return true; if (cp >= 0x20 && cp <= 0x7e) return true; if (cp >= 0xa0 && cp <= 0xff) return true; return WIN_EXTRA.has(cp); }
async function main() {
  const all = await db.masterclass.findMany();
  const uni = all.filter(m => m.voie === "universel").map(m => m.slug);
  console.log("UNIVERSAL SLUGS:", uni.slice(0, 6).join(", "));
  const bad = new Map<string, number>();
  const samples = new Map<string, string>();
  for (const m of all) {
    const text = [m.title, m.tagline, m.promise, m.method, m.forWho, m.audience, m.outcomes, m.bonus, m.segments, m.upsellNote].join(" ");
    for (const ch of text) {
      if (!isWA(ch)) {
        const cp = ch.codePointAt(0)!.toString(16);
        bad.set(ch, (bad.get(ch) ?? 0) + 1);
        if (!samples.has(ch)) {
          const i = text.indexOf(ch);
          samples.set(ch, text.slice(Math.max(0, i - 30), i + 30).replace(/\n/g, " "));
        }
      }
    }
  }
  console.log("NON-WINANSI CHARS:", JSON.stringify([...bad.entries()], null, 0));
  for (const [ch, ctx] of samples) console.log(`  ${ch} (U+${ch.codePointAt(0)!.toString(16)}) → ${JSON.stringify(ctx)}`);
}
main().then(() => db.$disconnect()).catch(e => { console.error(e); process.exit(1); });
