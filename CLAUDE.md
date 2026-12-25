# Project Instructions

Package Delivery Status is a static web application. Open `src/index.html` in a browser; run `npm test` for application tests in `tests/`.

## General Rules

- For a Jira ID, follow `.claude/agents/sdlc-orchestrator.md` in the main session; do not invoke it as a specialist.
- Use approved requirements; ask for clarification when needed.
- Follow the SDLC workflow without skipping stages or approvals.
- Do not implement application code without an approved plan.
- Only the Requirements Agent accesses Jira; only the PR Agent uses GitHub MCP.
- Only the Implementation stage modifies application code.
- Use test-case-generator when creating tests. Use status-mismatch-checker and test-case-generator for relevant verification tasks.
- Preserve historical artifacts and approvals; `history/claude-cli-backup.zip` is historical only.

## MCP Access

- Use Atlassian MCP to retrieve Jira issues and GitHub MCP for authorized PR creation.
- Keep credentials in local environment variables.

## Git Branch Safety

- Work on a Jira feature branch, never directly on main or master.
- Ask before initializing Git or switching branches; do not switch with conflicting changes.
- Do not commit, push, create a PR or merge without separate user authorization.
