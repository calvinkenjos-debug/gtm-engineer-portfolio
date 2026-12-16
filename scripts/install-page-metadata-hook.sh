#!/usr/bin/env bash
set -euo pipefail

repo_root="$(git rev-parse --show-toplevel)"
cd "$repo_root"

current_hooks_path="$(git config --local --get core.hooksPath || true)"
if [[ -n "$current_hooks_path" && "$current_hooks_path" != ".githooks" ]]; then
  echo "core.hooksPath is already set to '$current_hooks_path'; refusing to replace it." >&2
  exit 1
fi

if ! command -v bb >/dev/null 2>&1; then
  echo "The BB CLI is required to launch the metadata review. Install/configure BB, then rerun this script." >&2
  exit 1
fi

bb_status="$(bb status --json)"
project_id="$(printf '%s' "$bb_status" | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{try{console.log(JSON.parse(s).project?.id ?? "")}catch{}})')"
environment_id="$(printf '%s' "$bb_status" | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{try{console.log(JSON.parse(s).thread?.environment?.display?.id ?? "")}catch{}})')"

if [[ -z "$project_id" || -z "$environment_id" ]]; then
  echo "Could not read the active BB project and environment from 'bb status --json'." >&2
  exit 1
fi

git config --local bb.pageMetadata.projectId "$project_id"
git config --local bb.pageMetadata.environmentId "$environment_id"
git config --local core.hooksPath .githooks

echo "Installed the post-commit page metadata hook for BB project $project_id."
echo "Website commits will launch a review; any edits remain uncommitted for you to review."
