#!/usr/bin/env bash
# Déploie le site buildé sur la branche main (GitHub Pages, racine).
# Usage : npm run deploy   (depuis la branche source, ou en CI)
set -euo pipefail

REPO_DIR="$(cd "$(dirname "$0")/.." && pwd)"
WORKTREE="${WORKTREE:-/tmp/wildr-main-deploy}"

cd "$REPO_DIR"
echo "==> build"
npm run build

echo "==> préparation du worktree main"
git fetch origin main
git worktree remove --force "$WORKTREE" 2>/dev/null || rm -rf "$WORKTREE"
git worktree prune
git worktree add --force --detach "$WORKTREE" origin/main

echo "==> copie du build sur main"
rsync -a --delete --exclude ".git" "$REPO_DIR/dist/" "$WORKTREE/"

cd "$WORKTREE"
# identité git requise pour le commit (absente sur les runners CI)
git config user.name "${GIT_USER_NAME:-wildr-deploy}"
git config user.email "${GIT_USER_EMAIL:-wildr-deploy@users.noreply.github.com}"
git add -A
if git diff --cached --quiet; then
  echo "==> aucun changement, rien à déployer"
else
  SHORT="$(git -C "$REPO_DIR" rev-parse --short HEAD)"
  git commit -m "deploy: build du site depuis ${SHORT}"
  git push origin HEAD:main
  echo "==> déployé sur main"
fi
