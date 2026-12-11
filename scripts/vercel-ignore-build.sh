#!/usr/bin/env bash
# Vercel "Ignored Build Step" (wired up as ignoreCommand in vercel.json).
# Exit 0 = skip this build, exit 1 = run it. Any error falls through to building.
#
# Skips builds that would only cost build minutes:
#   1. The commit was already deployed on this branch (deploy-hook loops, duplicate triggers).
#   2. A preview for a branch with no open pull request.
#   3. Nothing changed in this project's folder (or the extra paths given as arguments)
#      since the last successful deployment.
#
# To force a build, add the env var FORCE_BUILD=1 to the project and redeploy.
# Usage: bash scripts/vercel-ignore-build.sh [extra paths that should also trigger a build]

set -u

echo "ignore-step: env=${VERCEL_ENV:-?} ref=${VERCEL_GIT_COMMIT_REF:-?} sha=${VERCEL_GIT_COMMIT_SHA:-?} prev=${VERCEL_GIT_PREVIOUS_SHA:-none} pr=${VERCEL_GIT_PULL_REQUEST_ID:-none}"

if [ "${FORCE_BUILD:-0}" = "1" ]; then
  echo "FORCE_BUILD=1: building."
  exit 1
fi

if [ -n "${VERCEL_GIT_PREVIOUS_SHA:-}" ] && [ "${VERCEL_GIT_COMMIT_SHA:-}" = "${VERCEL_GIT_PREVIOUS_SHA}" ]; then
  echo "This commit is already deployed on this branch: skipping."
  exit 0
fi

if [ "${VERCEL_ENV:-}" = "preview" ] && [ -z "${VERCEL_GIT_PULL_REQUEST_ID:-}" ]; then
  echo "Preview for a branch without a pull request: skipping."
  exit 0
fi

if [ -n "${VERCEL_GIT_PREVIOUS_SHA:-}" ]; then
  # Vercel clones shallow; fetch the previous deployment's commit if it isn't here.
  git cat-file -e "${VERCEL_GIT_PREVIOUS_SHA}^{commit}" 2>/dev/null \
    || git fetch --quiet --depth=50 origin "${VERCEL_GIT_PREVIOUS_SHA}" 2>/dev/null
  if git diff --quiet "${VERCEL_GIT_PREVIOUS_SHA}" HEAD -- . "$@" 2>/dev/null; then
    echo "No changes in $(pwd) ${*:-} since the last deployment: skipping."
    exit 0
  fi
fi

echo "Building."
exit 1
