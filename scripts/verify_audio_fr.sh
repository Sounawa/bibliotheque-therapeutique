#!/bin/bash
# Preuve de langue : transcription complète des 2 épisodes par tronçons de 28 s (limite ASR : 30 s).
set -e
cd /home/z/my-project/download/podcast-social

transcrire() { # $1 = fichier mp3, $2 = étiquette
  local f="$1" tag="$2" i=0 txtfile="/tmp/asr-$tag-complet.txt"
  : > "$txtfile"
  ffmpeg -y -v quiet -i "$f" -ar 16000 -ac 1 -f segment -segment_time 28 /tmp/asr-$tag-%02d.wav
  for seg in /tmp/asr-$tag-*.wav; do
    i=$((i+1))
    z-ai asr -f "$seg" -o /tmp/asr-$tag-$i.json 2>&1 | tail -1 | sed "s/^/[$tag tronçon $i] /"
    if [ -f /tmp/asr-$tag-$i.json ]; then
      python3 -c "import json;print(json.load(open('/tmp/asr-$tag-$i.json')).get('text',''))" >> "$txtfile"
      echo " " >> "$txtfile"
    fi
  done
  echo "=== TRANSCRIPTION COMPLÈTE [$tag] — $(wc -w < "$txtfile") mots ==="
  cat "$txtfile"
}

transcrire E01-voie-musulmane-Lire-sans-etre-touche.mp3 musulmane
transcrire E01-voie-universelle-La-routine-qui-a-mange-ton-rituel.mp3 universelle

python3 - <<'EOF'
import unicodedata, re
def norm(t): return unicodedata.normalize('NFKD', t.lower()).encode('ascii', 'ignore').decode()
attendus = {'musulmane': ['silence', 'quatre', 'coran', 'verset', 'coeur', 'hizb', 'sounawa', 'prier'],
            'universelle': ['silence', 'quatre', 'livre', 'presence', 'discipline', 'sounawa', 'pratique', 'profondeur']}
anglais = re.compile(r'\b(the|and|with|you|your|for|this|that|episode is|reading|book|listen|share)\b')
for tag, cles in attendus.items():
    txt = norm(open(f'/tmp/asr-{tag}-complet.txt').read())
    trouves = [c for c in cles if c in txt]
    frags = anglais.findall(txt)
    print(f'[{tag}] mots-clés français retrouvés : {len(trouves)}/{len(cles)} → {trouves}')
    print(f'[{tag}] fragments anglais dans la transcription : {frags if frags else "AUCUN"}')
EOF