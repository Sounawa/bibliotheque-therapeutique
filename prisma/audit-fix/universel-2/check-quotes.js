const l6 = JSON.parse(await Bun.file("/home/z/my-project/prisma/audit-fix/universel-2/port-ep-L6.json").text());
console.log("L6 Frankl complète:", l6.script.includes("choisir son attitude en toute circonstance. »"));
const l8 = JSON.parse(await Bun.file("/home/z/my-project/prisma/audit-fix/universel-2/port-ep-L8.json").text());
console.log("L8 Marc Aurèle attribution:", l8.script.includes("d'après les Pensées pour moi-même"));
const l9 = JSON.parse(await Bun.file("/home/z/my-project/prisma/audit-fix/universel-2/port-ep-L9.json").text());
console.log("L9 Angelou complète:", l9.script.includes("« Ils n'oublieront jamais ce que tu leur as fait ressentir. »"));
const l1 = JSON.parse(await Bun.file("/home/z/my-project/prisma/audit-fix/universel-2/port-ep-L1.json").text());
console.log("L1 shape:", JSON.stringify({ code: l1.code, num: l1.num, title: l1.title, audience: l1.audience, meta: l1.meta, order: l1.order }));
console.log("L1 script head:", l1.script.slice(0, 130));
