const files = ["port-ep-L1.json","port-ep-L2.json","port-ep-L3.json","port-ep-L4.json","port-ep-L5.json","port-ep-L6.json","port-ep-L7.json","port-ep-L8.json","port-ep-L9.json"];
const expected = { L1: ["13", 61], L2: ["14", 62], L3: ["15", 63], L4: ["16", 64], L5: ["17", 65], L6: ["18", 66], L7: ["19", 67], L8: ["20", 68], L9: ["21", 69] };
let bad = 0;
for (const f of files) {
  let o, err = "";
  try {
    o = JSON.parse(await Bun.file(f).text());
  } catch (e) {
    console.log(`${f} | JSON INVALID: ${e.message}`);
    bad++;
    continue;
  }
  const len = o.script.length;
  const oneLine = !o.script.includes("\n");
  const curly = /[\u2018\u2019\u201C\u201D]/.test(o.script);
  const codeOk = o.code === f.replace("port-ep-", "").replace(".json", "");
  const numOk = expected[o.code] && o.num === expected[o.code][0];
  const orderOk = o.order === expected[o.code][1];
  const audienceOk = o.audience === "Le Long Cours";
  const metaOk = typeof o.meta === "string" && o.meta.startsWith("Long cours · ");
  const flags = [
    len >= 3600 && len <= 4300 ? "LEN_OK" : `LEN_HORS(${len})`,
    oneLine ? "1LINE_OK" : "MULTILINE",
    curly ? "CURLY_APOSTROPHE!" : "apost_OK",
    codeOk ? "code_OK" : "code_BAD",
    numOk ? "num_OK" : "num_BAD",
    orderOk ? "order_OK" : "order_BAD",
    audienceOk ? "aud_OK" : "aud_BAD",
    metaOk ? "meta_OK" : "meta_BAD",
  ].join(" ");
  console.log(`${f} | len=${len} | ${flags}`);
  if (!(len >= 3600 && len <= 4300) || !oneLine || curly || !codeOk || !numOk || !orderOk || !audienceOk || !metaOk) bad++;
}
console.log(bad === 0 ? "ALL VALID" : `PROBLEMS: ${bad}`);
