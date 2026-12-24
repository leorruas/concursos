#!/usr/bin/env bash
# Publicação local, sem GitHub Actions.
#   scripts/publicar.sh            testa, envia HEAD à main (fast-forward) e publica o site na branch gh-pages
#   scripts/publicar.sh testar     só roda os testes e o build
#   scripts/publicar.sh site       testa e republica o site do HEAD (que já deve ser a main), sem push na main
#   scripts/publicar.sh --instalar-hooks   ativa .githooks (bloqueia push direto na main)
set -euo pipefail
cd "$(dirname "$0")/.."
URL="https://leorruas.github.io/concursos/"
MODO="${1:-publicar}"

if [ "$MODO" = "--instalar-hooks" ]; then git config core.hooksPath .githooks; echo "Hooks ativados."; exit 0; fi
case "$MODO" in publicar|testar|site) ;; *) echo "Modo desconhecido: $MODO"; exit 2;; esac

# 1. Estado: só o commit é publicado; nada local pode vazar para o build.
if [ -n "$(git status --porcelain --untracked-files=no)" ]; then
  echo "Há alterações não commitadas em arquivos rastreados. Commite ou guarde antes de publicar." >&2; exit 1
fi
SOLTOS="$(git ls-files --others --exclude-standard -- data web scripts assets '1 - Planejamento' '2 - Editais' '3 - Materias' '2 - Provas' wiki)"
if [ -n "$SOLTOS" ]; then echo "Arquivos não rastreados entrariam no build:" >&2; echo "$SOLTOS" >&2; exit 1; fi
git fetch -q origin
if [ "$MODO" != "site" ] && ! git merge-base --is-ancestor origin/main HEAD; then
  echo "origin/main avançou. Reaplique seu commit sobre ela (rebase) e rode de novo. Nunca force." >&2; exit 1
fi
if [ "$MODO" = "site" ] && [ "$(git rev-parse HEAD)" != "$(git rev-parse origin/main)" ]; then
  echo "No modo 'site' o HEAD precisa ser igual à origin/main." >&2; exit 1
fi
SHA="$(git rev-parse HEAD)"

# 2. Portão: os mesmos testes que o antigo pages.yml e o preflight executavam.
passo(){ echo; echo "▶ $*"; "$@"; }
passo node scripts/preflight-vault.js
passo node scripts/test-public-question-shards.mjs
passo node scripts/test-priority-sync.js; passo node scripts/test-progress-sync.js
passo node scripts/audit-camara-reference-headings.js
passo node scripts/test-camara-questions.js
passo node scripts/validate-flashcards.js
passo node scripts/test-article-identity.js
passo node scripts/test-contest-catalog.js
passo node scripts/test-contest-home-filter.js
passo node scripts/test-contest-article-filter.js
passo node scripts/test-contest-search-scope.js
passo node scripts/test-home-without-provas.js
passo node scripts/test-changeset-transaction.js
passo node scripts/validate-search-governance.js
passo node scripts/build-site.js
passo node scripts/test-quiz-insights.cjs
passo node scripts/test-anpd-questoes.cjs
passo node scripts/test-results-by-subject.cjs
passo node scripts/test-results-retests.cjs
passo node scripts/test-daily-plan.cjs
passo node scripts/test-results-planner.cjs
passo node scripts/test-public-privacy.js
passo node scripts/validate-flashcards.js --site
passo node scripts/test-public-projects.js
passo node scripts/validate-search-index.js
passo node scripts/test-glossary.js
passo node scripts/test-glossary-flashcards.js
passo node scripts/test-multi-glossary.js
passo node scripts/test-search-index.js
passo node scripts/test-search-routing.js
passo node scripts/test-results-deeplinks.js
passo node scripts/test-hub-ordering.js
passo node scripts/test-mermaid-modal.cjs
passo node scripts/test-wikilinks-tables.js
passo node scripts/test-math-rendering.js
passo node scripts/test-search-ranking.js
echo; echo "✓ Portão local aprovado para $SHA"
[ "$MODO" = "testar" ] && exit 0

# 3. main por fast-forward, sem force (o hook libera só com PUBLICAR_OK=1).
if [ "$MODO" = "publicar" ] && [ "$SHA" != "$(git rev-parse origin/main)" ]; then
  PUBLICAR_OK=1 git push origin "$SHA:refs/heads/main"
  echo "✓ main avançou para $SHA"
fi

# 4. Site: _site vai como commit único na branch gerada gh-pages (única exceção ao "sem force").
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
cp -R _site/. "$TMP"; touch "$TMP/.nojekyll"
git -C "$TMP" init -q -b gh-pages
git -C "$TMP" add -A
git -C "$TMP" -c user.name="publicar.sh" -c user.email="noreply@users.noreply.github.com" commit -q -m "Site de $SHA"
git -C "$TMP" push -q --force "$(git remote get-url origin)" gh-pages:gh-pages
echo "✓ gh-pages atualizada com o site de $SHA"

# 5. Verificação: o site no ar precisa coincidir com o build.
for i in $(seq 1 24); do
  if node scripts/verify-live-pages.js "$URL" >/tmp/verify-live.log 2>&1; then echo "✓ Pages servindo o build de $SHA"; exit 0; fi
  echo "… aguardando o Pages ($i/24)"; sleep 15
done
cat /tmp/verify-live.log; echo "Pages ainda não confere com o build de $SHA." >&2; exit 1
