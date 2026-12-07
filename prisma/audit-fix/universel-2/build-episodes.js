const base = "/home/z/my-project/prisma/audit-fix/universel-2";
const meta = JSON.parse(await Bun.file(`${base}/raw/meta.json`).text());
for (let i = 1; i <= 9; i++) {
  const code = `L${i}`;
  const m = meta[code];
  let script = await Bun.file(`${base}/raw/script-${code}.html`).text();
  script = script.replace(/\n+$/, "");
  const out = { code: m.code, num: m.num, title: m.title, audience: m.audience, meta: m.meta, script, order: m.order };
  await Bun.write(`${base}/port-ep-${code}.json`, JSON.stringify(out, null, 2) + "\n");
  console.log(`${code} written, script=${script.length} chars`);
}
