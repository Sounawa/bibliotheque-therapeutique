#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Assemble and validate Qalb Salim episode scripts (W7 — A4, A5, A6)."""
import json, re, sys

SRC = '/home/z/my-project/tool-results/qs_scripts2'
OUT = '/home/z/my-project/data-source/podcast-scripts/qalb-salim.3.json'
SECTIONS = ['COLD', 'INTRO', 'ACT1', 'ACT2', 'ACT3', 'PRATIQUE', 'OUTRO']
LIMITS = {'COLD': (40, 80), 'INTRO': (60, 100), 'ACT1': (400, 500),
          'ACT2': (400, 500), 'ACT3': (250, 350), 'PRATIQUE': (150, 200),
          'OUTRO': (80, 120)}
TOTAL = (1400, 1600)

def words(s):
    return len(re.sub(r'<[^>]+>', ' ', s).split())

def build(code):
    parts = {s: [] for s in SECTIONS}
    cur = None
    for line in open(f'{SRC}/{code}.txt'):
        line = line.rstrip()
        m = re.match(r'^### (\w+)', line.strip())
        if m:
            cur = m.group(1)
            continue
        if cur and line.strip():
            parts[cur].append(line.strip())
    html = ' '.join('<p>' + x + '</p>' for s in SECTIONS for x in parts[s])
    return html, parts

problems = []
data = {}
summary = []
for code in ['A7', 'A8', 'A9']:
    html, parts = build(code)
    data[code] = html
    total = words(html)
    counts = {s: words(' '.join(parts[s])) for s in SECTIONS}
    for s, (lo, hi) in LIMITS.items():
        if not (lo <= counts[s] <= hi):
            problems.append(f'{code}: section {s} = {counts[s]} mots (attendu {lo}-{hi})')
    if not (TOTAL[0] <= total <= TOTAL[1]):
        problems.append(f'{code}: total = {total} mots (attendu {TOTAL[0]}-{TOTAL[1]})')
    for m in re.finditer(r'<p>(.*?)</p>', html):
        w = words(m.group(1))
        if w < 25 or w > 85:
            problems.append(f'{code}: bloc de {w} mots -> {m.group(1)[:60]}...')
    pauses = html.count('[pause]')
    if not (2 <= pauses <= 4):
        problems.append(f'{code}: {pauses} [pause] (attendu 2-4)')
    if re.search(r'<h[12345]|<ul|<ol|<br', html, re.I):
        problems.append(f'{code}: balise interdite')
    if '"' in html:
        problems.append(f'{code}: guillemets doubles anglais présents')
    cold = ' '.join(parts['COLD'])
    if re.search(r'\bbonjour\b|\bbienvenue\b', cold, re.I):
        problems.append(f'{code}: cold open contient bonjour/bienvenue')
    summary.append((code, total, counts))

# cross checks: intros distinctes, du'as distinctes
intros = [build(c)[1]['INTRO'][0][:50] for c in data]
if len(set(intros)) != len(data):
    problems.append('intros non distinctes')
duas = []
for c in data:
    outro = ' '.join(build(c)[1]['OUTRO'])
    m = re.findall(r'« [^«»]*»', outro)
    duas.append([x for x in m if 'Allah' in x or 'Seigneur' in x][-1] if m else '')
if len(set(duas)) != len(data):
    problems.append('du\'as non distinctes')
# cold opens distincts
colds = [build(c)[1]['COLD'][0][:50] for c in data]
if len(set(colds)) != len(data):
    problems.append('cold opens non distincts')

# write json
with open(OUT, 'w') as f:
    json.dump(data, f, ensure_ascii=False, indent=1)

# report
for code, total, counts in summary:
    print(f'{code}: total={total} | ' + ' '.join(f'{s}={counts[s]}' for s in SECTIONS))
tot = [t for _, t, _ in summary]
print(f'\nMIN={min(tot)} MAX={max(tot)} AVG={sum(tot)/len(tot):.1f}')
print('DUAS:', duas)
print('PROBLEMS:')
for p in problems:
    print(' -', p)
if not problems:
    print(' none')
