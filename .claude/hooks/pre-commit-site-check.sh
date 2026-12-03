#!/usr/bin/env bash
# Claude Code PreToolUse hook: runs fast site checks before any `git commit`.
# Blocks (exit 2) on rule breaks; prints warnings for known open items.
# Checks: AI crawler rules in robots.txt, location consistency, sitemap config.

input="$(cat)"

# Only act on git commit commands.
if ! grep -q 'git commit' <<<"$input"; then
  exit 0
fi

cd "${CLAUDE_PROJECT_DIR:-.}" || exit 0

errors=()
warnings=()

# 1. robots.txt must allow the AI search crawlers and point to the sitemap.
for bot in OAI-SearchBot Claude-SearchBot PerplexityBot Bingbot; do
  grep -qi "^User-agent: ${bot}\$" public/robots.txt || errors+=("robots.txt is missing a group for ${bot}")
done
grep -qi '^Sitemap: https://beaconledger.com/sitemap-index.xml' public/robots.txt \
  || errors+=("robots.txt has no Sitemap line for sitemap-index.xml")
for bot in Claude-Web Anthropic; do
  grep -qi "^User-agent: ${bot}\$" public/robots.txt \
    && warnings+=("robots.txt still has the deprecated ${bot} group")
done

# 2. The location in Claude.md must match llms.txt.
city="$(grep -m1 '\*\*Location\*\*' Claude.md | sed -E 's/.*\*\*Location\*\* *\| *([^,|]*).*/\1/' | xargs)"
if [ -n "$city" ]; then
  grep -q "$city" public/llms.txt || errors+=("llms.txt does not mention the location in Claude.md (${city})")
fi

# 3. Sitemap integration must stay enabled.
grep -q '@astrojs/sitemap' astro.config.mjs || errors+=("astro.config.mjs no longer uses @astrojs/sitemap")

# 4. Known open items: warn only.
count="$(grep -rl '\[PLACEHOLDER' src 2>/dev/null | wc -l | xargs)"
[ "$count" != "0" ] && warnings+=("${count} source file(s) still contain [PLACEHOLDER] markers")

for w in "${warnings[@]}"; do echo "WARNING: $w" >&2; done

if [ "${#errors[@]}" -gt 0 ]; then
  echo "Commit blocked by site checks:" >&2
  for e in "${errors[@]}"; do echo " - $e" >&2; done
  exit 2
fi
exit 0
