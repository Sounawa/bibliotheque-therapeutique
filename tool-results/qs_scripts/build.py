#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Assemble and validate Qalb Salim episode scripts (W3)."""
import json, re, sys

SRC = '/home/z/my-project/tool-results/qs_scripts'
OUT = '/home/z/my-project/data-source/podcast-scripts/qalb-salim.1.json'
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
    html = ' '.join(' '.join(parts[s]) for s in SECTIONS)
    return html, parts

problems = []
data = {}
summary = []
for code in ['A1', 'A2', 'A3', 'A4', 'A5', 'A6']:
    html, parts = build(code)
    data[code] = html
    total = words(html)
    counts = {s: words(' '.join(parts[s])) for s in SECTIONS}
    # checks
    for s, (lo, hi) in LIMITS.items():
        if not (lo <= counts[s] <= hi):
            problems.append(f'{code}: section {s} = {counts[s]} mots (attendu {lo}-{hi})')
    if not (TOTAL[0] <= total <= TOTAL[1]):
        problems.append(f'{code}: total = {total} mots (attendu {TOTAL[0]}-{TOTAL[1]})')
    # block length check
    for m in re.finditer(r'<p>(.*?)</p>', html):
        w = words(m.group(1))
        if w < 25 or w > 85:
            problems.append(f'{code}: bloc de {w} mots -> {m.group(1)[:60]}...')
    # pause count
    pauses = html.count('[pause]')
    if not (2 <= pauses <= 4):
        problems.append(f'{code}: {pauses} [pause] (attendu 2-4)')
    # forbidden tags
    if re.search(r'<h[12345]|<ul|<ol|<br', html, re.I):
        problems.append(f'{code}: balise interdite')
    # forbidden quotes
    if '"' in html:
        problems.append(f'{code}: guillemets doubles anglais présents')
    # cold open greeting
    cold = ' '.join(parts['COLD'])
    if re.search(r'\bbonjour\b|\bbienvenue\b', cold, re.I):
        problems.append(f'{code}: cold open contient bonjour/bienvenue')
    summary.append((code, total, counts))

# cross checks
intros = [' '.join(build(c)[1]['INTRO'])[:60] for c in data]
if len(set(intros)) != 6:
    problems.append('intros non distinctes')
duas = [re.findall(r'« Seigneur[^»]*»', ' '.join(build(c)[1]['OUTRO']))[0] for c in data]
if len(set(duas)) != 6:
    problems.append('du\'as non distinctes')

# write json
with open(OUT, 'w') as f:
    json.dump(data, f, ensure_ascii=False, indent=1)

# report
for code, total, counts in summary:
    print(f'{code}: total={total} | ' + ' '.join(f'{s}={counts[s]}' for s in SECTIONS))
tot = [t for _, t, _ in summary]
print(f'\nMIN={min(tot)} MAX={max(tot)} AVG={sum(tot)/len(tot):.1f}')
print('PROBLEMS:')
for p in problems:
    print(' -', p)
if not problems:
    print(' none')
