#!/usr/bin/env bash
# Triggers a Dokploy deployment, follows it to the end and checks the public
# health URL. Dokploy only queues the deploy (the API answers at once), so the
# new deployment is recognized by an id that did not exist before the trigger.
#
# DOKPLOY_KIND is "application" or "compose". Example:
#   DOKPLOY_KIND=application DOKPLOY_URL=https://dokploy.example.com \
#   DOKPLOY_API_KEY=... DOKPLOY_APP_ID=... HEALTH_URL=https://example.com/health \
#   .github/scripts/dokploy-deploy.sh
set -euo pipefail

for name in DOKPLOY_KIND DOKPLOY_URL DOKPLOY_API_KEY DOKPLOY_APP_ID HEALTH_URL; do
  if [ -z "${!name:-}" ]; then
    echo "::error::$name is empty; expected a value (see the repository secrets)"
    exit 1
  fi
done

case "$DOKPLOY_KIND" in
  application) id_field=applicationId list_path=deployment.all ;;
  compose) id_field=composeId list_path=deployment.allByCompose ;;
  *)
    echo "::error::DOKPLOY_KIND is '$DOKPLOY_KIND'; expected 'application' or 'compose'"
    exit 1
    ;;
esac

base_url="${DOKPLOY_URL%/}"
timeout_seconds="${DEPLOY_TIMEOUT_SECONDS:-1800}"
poll_seconds="${DEPLOY_POLL_SECONDS:-5}"
health_attempts="${HEALTH_ATTEMPTS:-30}"
title="GitHub Actions ${GITHUB_SHA:-local} (${GITHUB_RUN_ID:-0}.${GITHUB_RUN_ATTEMPT:-1})"

api() {
  curl --fail --silent --show-error --max-time 30 \
    -H "x-api-key: $DOKPLOY_API_KEY" -H 'accept: application/json' "$@"
}

list_deployments() {
  api --get "$base_url/api/$list_path" --data-urlencode "$id_field=$DOKPLOY_APP_ID"
}

known_ids="$(list_deployments | jq -c '[.[].deploymentId]')"

payload="$(jq -n --arg field "$id_field" --arg id "$DOKPLOY_APP_ID" --arg title "$title" \
  '{($field): $id, title: $title}')"
api -X POST "$base_url/api/$DOKPLOY_KIND.deploy" \
  -H 'content-type: application/json' -d "$payload" >/dev/null
echo "Deploy requested: $title"

# Dokploy replaces the title with the commit message when a deploy ends, so the
# title (or the commit, if it already ended) only finds the id to follow.
deadline=$((SECONDS + timeout_seconds))
status=queued
deployment_id=
while [ "$status" != "done" ]; do
  if [ "$SECONDS" -ge "$deadline" ]; then
    echo "::error::Deploy still '$status' after ${timeout_seconds}s; expected 'done'"
    exit 1
  fi
  sleep "$poll_seconds"
  # One failed poll is not a failed deploy: the next one asks again.
  if ! deployments="$(list_deployments)"; then
    echo "Dokploy did not answer, trying again"
    continue
  fi
  if [ -z "$deployment_id" ]; then
    deployment_id="$(jq -r --argjson known "$known_ids" --arg title "$title" --arg commit "Commit: ${GITHUB_SHA:-local}" \
      '[.[] | select((.deploymentId | IN($known[]) | not) and (.title == $title or .description == $commit))][0].deploymentId // ""' \
      <<<"$deployments")"
    [ -z "$deployment_id" ] || echo "Deploy found: $deployment_id"
  fi
  current="$(jq -r --arg id "$deployment_id" \
    '[.[] | select(.deploymentId == $id)][0].status // "queued"' <<<"$deployments")"
  [ "$current" = "$status" ] || echo "Deploy status: $current"
  status="$current"
  case "$status" in
    error | cancelled)
      echo "::error::Deploy ended as '$status'; expected 'done'. The log is in the Dokploy panel."
      exit 1
      ;;
  esac
done

for _ in $(seq "$health_attempts"); do
  if curl --fail --silent --show-error --max-time 10 -o /dev/null "$HEALTH_URL"; then
    echo "Healthy: $HEALTH_URL"
    exit 0
  fi
  sleep "$poll_seconds"
done
echo "::error::$HEALTH_URL did not answer 2xx after $health_attempts attempts"
exit 1
