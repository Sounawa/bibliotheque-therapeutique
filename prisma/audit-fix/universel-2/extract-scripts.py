import json, re, os

base = "/home/z/my-project/prisma/audit-fix/universel-2"
raw_dir = os.path.join(base, "raw")
os.makedirs(raw_dir, exist_ok=True)

fields = {}
for i in range(1, 10):
    f = os.path.join(base, f"port-ep-L{i}.json")
    s = open(f, encoding="utf-8").read()
    code = re.search(r'"code": "([^"]+)"', s).group(1)
    num = re.search(r'"num": "([^"]+)"', s).group(1)
    title = re.search(r'"title": "([^"]+)"', s).group(1)
    audience = re.search(r'"audience": "([^"]+)"', s).group(1)
    meta = re.search(r'"meta": "([^"]+)"', s).group(1)
    order = int(re.search(r'"order": (\d+)', s).group(1))
    start = s.index('"script": "') + len('"script": "')
    end = s.index('",\n  "order"')
    script = s[start:end]
    script = script.replace('\\"', '"')  # normalise mixed escaping
    assert "\n" not in script, f"script L{i} not one line"
    assert '<p><span class="stage-note">[4 secondes de silence' in script, f"L{i} missing opener"
    assert script.endswith("</p>"), f"L{i} bad end"
    fields[code] = {
        "code": code, "num": num, "title": title, "audience": audience,
        "meta": meta, "order": order,
    }
    with open(os.path.join(raw_dir, f"script-{code}.html"), "w", encoding="utf-8") as out:
        out.write(script)
    print(code, "extracted", len(script), "chars")

with open(os.path.join(raw_dir, "meta.json"), "w", encoding="utf-8") as out:
    json.dump(fields, out, ensure_ascii=False, indent=2)
print("raw extraction done")
