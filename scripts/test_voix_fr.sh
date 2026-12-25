#!/bin/bash
# Test objectif des voix de synthèse en français : génération → transcription → score de mots reconnus.
# Idempotent : ce qui est déjà généré/transcrit n'est pas refait. Tolérant aux échecs de débit (429).
T=/tmp/voix-test
mkdir -p $T
PHRASE="Bienvenue dans cet instant de silence. Chaque semaine, une histoire vraie, une leçon, et un pas concret pour ta semaine. Aujourd'hui : lire sans être touché, quand la routine mange la présence du cœur."

for voix in xiaochen tongtong douji luodo kazi; do
  echo "═══ voix : $voix ═══"
  if [ ! -s $T/$voix-16k.wav ]; then
    z-ai tts -i "$PHRASE" -o $T/$voix.wav --voice $voix --format wav 2>&1 | tail -1
    sleep 70
    if [ -s $T/$voix.wav ]; then
      ffmpeg -y -v quiet -i $T/$voix.wav -ar 16000 -ac 1 $T/$voix-16k.wav
    fi
  fi
  if [ ! -s $T/$voix-16k.wav ]; then
    echo "génération échouée — voix ignorée"
    sleep 10
    continue
  fi
  d=$(ffprobe -v quiet -show_entries format=duration -of csv=p=0 $T/$voix-16k.wav)
  echo "durée: ${d}s"
  if python3 -c "exit(0 if float('$d') <= 30 else 1)"; then
    if [ ! -s $T/$voix-asr.json ]; then
      z-ai asr -f $T/$voix-16k.wav -o $T/$voix-asr.json 2>&1 | tail -1 | sed 's/^/   /'
    fi
  else
    if [ ! -s $T/$voix-asr.json.txt ]; then
      ffmpeg -y -v quiet -i $T/$voix-16k.wav -f segment -segment_time 28 $T/$voix-seg-%02d.wav
      : > $T/$voix-asr.json.txt
      i=0
      for seg in $T/$voix-seg-*.wav; do
        i=$((i+1))
        [ -s $T/$voix-asr-$i.json ] || z-ai asr -f "$seg" -o $T/$voix-asr-$i.json 2>&1 | tail -1 | sed 's/^/   /'
        [ -f $T/$voix-asr-$i.json ] && python3 -c "import json;print(json.load(open('$T/$voix-asr-$i.json')).get('text',''))" >> $T/$voix-asr.json.txt
        sleep 12
      done
    fi
  fi
  sleep 12
done

python3 - <<'EOF'
import json, unicodedata, os
def norm(t):
    t = unicodedata.normalize('NFKD', t.lower()).encode('ascii', 'ignore').decode()
    return ''.join(c if c.isalnum() or c == ' ' else ' ' for c in t)
ref = "Bienvenue dans cet instant de silence. Chaque semaine, une histoire vraie, une leçon, et un pas concret pour ta semaine. Aujourd'hui : lire sans être touché, quand la routine mange la présence du cœur."
mots = [m for m in norm(ref).split() if len(m) >= 4]
print(f'mots de référence (≥4 lettres) : {len(mots)}')
for voix in ['xiaochen', 'tongtong', 'douji', 'luodo', 'kazi']:
    txt = ''
    p = f'/tmp/voix-test/{voix}-asr.json'
    pt = f'/tmp/voix-test/{voix}-asr.json.txt'
    if os.path.exists(p):
        txt = json.load(open(p)).get('text', '')
    elif os.path.exists(pt):
        txt = open(pt).read()
    if not txt.strip():
        print(f'{voix:10s} → PAS DE TRANSCRIPTION')
        continue
    n = norm(txt)
    trouves = [m for m in mots if m in n]
    score = round(len(trouves) / len(mots) * 100)
    print(f'{voix:10s} → {score:3d} % reconnu  ({len(trouves)}/{len(mots)} mots)')
    print(f'{"":11s}   transcription: {txt[:110]!r}')
EOF