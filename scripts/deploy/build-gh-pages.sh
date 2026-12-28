#!/bin/bash
# Build GitHub Pages : export statique de la SPA + données JSON pré-générées.
# Produit out/ (à publier sur la branche gh-pages). Ne touche pas au mode serveur.
set -e -o pipefail
cd "$(dirname "$0")/../.."

echo "1/4 — données statiques (miroir de l'API)"
 STATIC=1 python3 scripts/deploy/gen_static_data.py | tail -2

echo "2/4 — désactivation temporaire des routes API (incompatibles avec output:export)"
mv src/app/api src/app/_api_server_only
trap 'mv src/app/_api_server_only src/app/api 2>/dev/null || true' EXIT

echo "3/4 — build Next.js export (binaire local du projet)"
STATIC=1 NEXT_PUBLIC_STATIC=1 node node_modules/next/dist/bin/next build

echo "4/4 — restauration des routes API"
mv src/app/_api_server_only src/app/api

echo "OK — out/ prêt :"
du -sh out

# Garde-fou critique : sans .nojekyll, Jekyll ignore tout le dossier _next/
# (tous les chunks JS/CSS renvoient 404 et le site apparaît cassé).
# Le fichier a déjà été perdu deux fois lors de la publication (23 déc, 25 déc).
touch out/.nojekyll
if [ ! -f out/.nojekyll ]; then
  echo "ERREUR : out/.nojekyll introuvable après le build — publication interrompue." >&2
  exit 1
fi
echo "Garde-fou .nojekyll : OK"
# Rappel avant publication manuelle : ne JAMAIS exclure les fichiers cachés
# (rsync sans -a, cp oubliant les dotfiles, ou commit filtrant les fichiers cachés = panne garantie).
