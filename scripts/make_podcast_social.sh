#!/bin/bash
# Assemblage du micro-podcast social : silence signature (4 s) + segments + MP3 final.
# Usage: bash scripts/make_podcast_social.sh
set -e
SEG=/home/z/my-project/download/podcast-social/.segments
OUT=/home/z/my-project/download/podcast-social
mkdir -p "$OUT"

assemble() { # $1 = clé, $2 = titre mp3
  local key="$1"
  # silence signature 4 s à 24 kHz mono (la marque sonore : le silence avant la parole)
  ffmpeg -y -v quiet -f lavfi -i anullsrc=r=24000:cl=mono -t 4 "$SEG/${key}-silence.wav"
  # liste de concat (silence + parts, sans le silence final de fin)
  local list="$SEG/${key}-list.txt"
  echo "file '${key}-silence.wav'" > "$list"
  for f in "$SEG/${key}"-part*.wav; do echo "file '$(basename "$f")'" >> "$list"; done
  # concat + conversion MP3 mono 96 k (voix)
  ffmpeg -y -v quiet -f concat -safe 0 -i "$list" -ar 24000 -ac 1 -b:a 96k "$OUT/$2"
  ffprobe -v quiet -show_entries format=duration -of csv=p=0 "$OUT/$2" | xargs -I{} echo "$2 : {} s ($(stat -c%s "$OUT/$2") o)"
}

assemble e01-voie-musulmane  "DEMO-E01-voie-musulmane-Lire-sans-etre-touche.mp3"
assemble e01-voie-universelle "DEMO-E01-voie-universelle-La-routine-qui-a-mange-ton-rituel.mp3"
