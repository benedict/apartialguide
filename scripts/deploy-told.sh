#!/usr/bin/env bash
# Tells someone how a deploy of main went, so a site that has stopped deploying is noticed: a failed
# one opens an issue, or adds to the one already open, and the next that works closes it.
#   scripts/deploy-told.sh failed|worked
# Needs gh, signed in, and RUN_URL, COMMIT and TELL (who the issue is given to).
set -euo pipefail
outcome=${1:-}
label=deploy-failed
case "$outcome" in
  failed | worked) ;;
  *) echo "Say how the deploy went: failed or worked" >&2; exit 2 ;;
esac
open=$(gh issue list --state open --label "$label" --limit 1 --json number --jq '.[0].number // empty')
if [ "$outcome" = worked ]; then
  if [ -n "$open" ]; then
    gh issue close "$open" --comment "The site deploys again, at $COMMIT: $RUN_URL"
  fi
elif [ -n "$open" ]; then
  gh issue comment "$open" --body "Failed again, at $COMMIT: $RUN_URL"
else
  gh label create "$label" --force --color B60205 --description 'The site did not deploy from main'
  gh issue create --title 'The site has stopped deploying' --label "$label" --assignee "$TELL" \
    --body "The deploy of $COMMIT failed, so what was merged is not live: the site stays as it was at the last deploy that worked.

What failed: $RUN_URL

This issue closes itself when a deploy works again."
fi
