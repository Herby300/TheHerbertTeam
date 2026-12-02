#!/usr/bin/env bash
# Merges open pull requests labeled "ready-to-publish" whose new blog post is due.
# Used by .github/workflows/publish-approved-posts.yml. Needs: gh, GH_TOKEN, REPO.
# Set DRY_RUN=true to only report.
set -euo pipefail

LABEL="ready-to-publish"
DRY_RUN="${DRY_RUN:-false}"
TODAY="$(TZ=America/Chicago date +%F)"
echo "Today in Central time: $TODAY (dry run: $DRY_RUN)"

prs="$(gh pr list --repo "$REPO" --state open --label "$LABEL" --json number --jq '.[].number')"
if [ -z "$prs" ]; then
  echo "No open pull requests labeled $LABEL."
  exit 0
fi

for pr in $prs; do
  info="$(gh pr view "$pr" --repo "$REPO" --json title,headRefOid,files,statusCheckRollup,mergeable)"
  title="$(jq -r '.title' <<<"$info")"
  sha="$(jq -r '.headRefOid' <<<"$info")"
  echo "--- #$pr: $title"

  posts="$(jq -r '.files[].path | select(test("^src/content/blog/[^/]+\\.mdx?$"))' <<<"$info")"
  if [ -z "$posts" ]; then
    echo "  Skipped: no blog post in this pull request."
    continue
  fi

  due=true
  while IFS= read -r path; do
    content="$(gh api "repos/$REPO/contents/$path?ref=$sha" --jq '.content' | base64 -d)"
    front="$(awk 'NR==1 && /^---/ {f=1; next} f && /^---/ {exit} f' <<<"$content")"
    pub="$(grep -E '^pubDate:' <<<"$front" | head -1 | sed -E "s/^pubDate:[[:space:]]*['\"]?([0-9]{4}-[0-9]{2}-[0-9]{2}).*/\1/")"
    draft="$(grep -E '^draft:' <<<"$front" | head -1 | sed -E 's/^draft:[[:space:]]*//' | tr -d "'\"" || true)"
    if ! [[ "$pub" =~ ^[0-9]{4}-[0-9]{2}-[0-9]{2}$ ]]; then
      echo "  Skipped: $path has no readable pubDate."; due=false
    elif [ "$draft" = "true" ]; then
      echo "  Skipped: $path is marked draft: true."; due=false
    elif [[ "$pub" > "$TODAY" ]]; then
      echo "  Waiting: $path publishes on $pub."; due=false
    else
      echo "  Due: $path (pubDate $pub)."
    fi
  done <<<"$posts"
  $due || continue

  failing="$(jq '[.statusCheckRollup[]? | (.conclusion // .state // "") | ascii_upcase | select(. == "FAILURE" or . == "ERROR" or . == "CANCELLED" or . == "TIMED_OUT" or . == "ACTION_REQUIRED")] | length' <<<"$info")"
  pending="$(jq '[.statusCheckRollup[]? | select((.status // "") != "" and (.status | ascii_upcase) != "COMPLETED") ] + [.statusCheckRollup[]? | select((.state // "") | ascii_upcase == "PENDING")] | length' <<<"$info")"
  if [ "$failing" != "0" ]; then
    echo "  Skipped: $failing check(s) failing. Fix the preview build first."
    [ "$DRY_RUN" = "true" ] || gh pr comment "$pr" --repo "$REPO" --body "Not published on $TODAY: a check is failing on this pull request. Fix it and the next run will publish it." >/dev/null
    continue
  fi
  if [ "$pending" != "0" ]; then
    echo "  Skipped for now: $pending check(s) still running. The next run will try again."
    continue
  fi
  if [ "$(jq -r '.mergeable' <<<"$info")" = "CONFLICTING" ]; then
    echo "  Skipped: merge conflict with main."
    [ "$DRY_RUN" = "true" ] || gh pr comment "$pr" --repo "$REPO" --body "Not published on $TODAY: this pull request conflicts with main." >/dev/null
    continue
  fi

  if [ "$DRY_RUN" = "true" ]; then
    echo "  Would merge now."
  else
    gh pr merge "$pr" --repo "$REPO" --squash --delete-branch --match-head-commit "$sha"
    echo "  Merged. Vercel will deploy it to the live site."
  fi
done
