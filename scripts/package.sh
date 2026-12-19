#!/usr/bin/env bash
# Build the archives people upload to Claude Desktop and claude.ai.
#
#   bash scripts/package.sh [output-directory] [git-ref]
#
# Writes <out>/kuudo-skills.zip (the whole plugin, files at the archive root)
# and <out>/skills/<skill-name>.zip (one skill each, its folder at the archive
# root). Archives come from committed files at <git-ref> (default HEAD), never
# from the working tree. Requires a v2 catalog at that commit and Node.js.
#
# File names are fixed on purpose: Claude identifies an uploaded plugin or
# skill by its file name, so a renamed archive becomes a duplicate instead of
# replacing the earlier upload. Don't add a version or commit to the names.

set -euo pipefail

repo_root="$(git -C "$(dirname "${BASH_SOURCE[0]}")" rev-parse --show-toplevel)"
out="${1:-${repo_root}/dist}"
ref="${2:-HEAD}"

commit="$(git -C "${repo_root}" rev-parse --verify --quiet --end-of-options "${ref}^{commit}")" || {
  echo "package: ${ref} is not a commit" >&2
  exit 1
}

exec node "${repo_root}/scripts/package.mjs" "${repo_root}" "${out}" "${commit}"
