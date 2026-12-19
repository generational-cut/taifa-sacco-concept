#!/usr/bin/env bash
# Run once inside the cloned Taifa repo on your Linux PC, after installing Claude Code.
# Plugin names change: if one fails, open Claude Code and type /plugin to see what is available.
set -u
claude mcp add playwright -- npx @playwright/mcp@latest || echo "Playwright MCP: add it by hand"
claude plugin install frontend-design@claude-plugins-official  || echo "frontend-design: check /plugin"
claude plugin install context7@claude-plugins-official         || echo "context7: check /plugin"
claude plugin install security-guidance@claude-plugins-official || echo "security-guidance: check /plugin"
npm i -D @playwright/test && npx playwright install chromium
echo "Done. Start with: claude"
