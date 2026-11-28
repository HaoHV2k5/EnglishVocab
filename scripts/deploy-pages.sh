#!/usr/bin/env bash
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
if [[ -n "$(git status --porcelain -- dist)" ]]; then
  echo "Commit the changes in dist/ before deploying." >&2
  exit 1
fi
node tests/check.cjs
pages_commit=$(git subtree split --prefix=dist main)
git -c credential.helper= -c 'credential.helper=!gh auth git-credential' push origin "$pages_commit:refs/heads/gh-pages"
echo "Published source branch: gh-pages"
echo "Website: https://HaoHV2k5.github.io/EnglishVocab/"
