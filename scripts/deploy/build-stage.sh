#!/bin/bash
# Reconstruit et vérifie le stage de déploiement ZCode Sites (bibliothèque-therapeutique).
# Prérequis : bun + node. Exécutable depuis la racine du dépôt.
set -e
cd "$(dirname "$0")/.."
echo "1/5 — installation des dépendances"
bun install
echo "2/5 — client Prisma"
bunx prisma generate
echo "3/5 — build Next.js standalone"
bun run build
ST=.zcode-site/stage
rm -rf $ST && mkdir -p $ST
cp -r .next/standalone/. $ST/
cp -r db $ST/db
echo "4/5 — start.sh"
cat > $ST/start.sh <<'EOS'
#!/bin/bash
set -e
cd "$(dirname "$0")"
export NODE_ENV=production
export PORT="${PORT:-3000}"
unset HOSTNAME
export HOSTNAME=0.0.0.0
export DATABASE_URL="file:${PWD}/db/custom.db"
exec node server.js
EOS
chmod +x $ST/start.sh
echo "5/5 — vérification locale"
node /home/z/my-project/skills/site-deploy/scripts/zcode-site.mjs check $ST
echo "Stage prêt : $ST — déployer avec : node /home/z/my-project/skills/site-deploy/scripts/zcode-site.mjs deploy $ST (premier déploiement : ajouter --new --name \"Bibliothèque Thérapeutique\" --prefix bibliotheque-therapeutique)"
