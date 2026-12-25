# Claude Code SDLC Capstone

This project uses the same static Package Delivery Status web application and test suite as the approved GitHub Copilot capstone. The Claude configuration uses its native instructions, agents, skills, hooks and MCP format.

## Open the application

Extract into a clean folder (keep your existing CLI project as a backup) and open it in VS Code. From PowerShell:

```powershell
Start-Process .\src\index.html
npm test
node --test .claude/tests/hooks.test.cjs
```

Try PKG-1001 (Processing), PKG-1002 (In Transit), PKG-1003 (Out for Delivery), PKG-1004 (Delivered), PKG-9999 (not found), and blank input. No web server or npm install is required.

## Run the SDLC

1. Install Node.js 20+, Git and uvx. Ensure Claude Code can connect to its configured model. If your organization uses a local proxy, ensure it is running.
2. Set JIRA_URL, JIRA_USERNAME, JIRA_API_TOKEN and GITHUB_PERSONAL_ACCESS_TOKEN in the local launching environment. Use your authorized credentials and avoid putting secrets in files or chat.
3. Open a new Claude Code chat at this project's root. Use the built-in /agents, /hooks and /mcp diagnostics if needed. Enable the trusted MCP servers when prompted.
4. Send a normal message: **Process Jira KAN-1 through the SDLC pipeline.** Only use KAN-1 if it is accessible. The orchestrator creates a new Jira folder if absent, otherwise resumes its valid status automatically.
5. Respond to clarification questions and approve each stage after reviewing its output. For application changes, Git must be initialized and a Jira feature branch selected. Ask Claude to initialize the new local repository only if needed and authorized.
6. The workflow ends at PR preparation. Actual commit, push and GitHub MCP PR creation require separate authorization and a valid repository/remote. Never push to the approved Copilot repository by mistake.

## File guide

| Path | Purpose |
|---|---|
| CLAUDE.md | Project rules |
| .claude/agents/ | Main orchestrator and seven specialists |
| .claude/rules/ | Shared handoff and file-scoped artifact instructions |
| .claude/skills/ | Two reusable skills |
| .claude/settings.json | PreToolUse and PostToolUse registration |
| .claude/hooks/ | Branch protection; syntax check then relevant unit test |
| .claude/tests/ | Hook tests |
| .claude/evals/ | Manual Requirements Agent evaluation |
| .claude/sdlc-status.schema.json | Status format |
| .mcp.json | Atlassian and GitHub MCP |
| artifact/ | New per-Jira records created by the orchestrator |

## Important

- The web application and test suite are copied from the approved Copilot baseline, not claimed as outputs of a new Claude SDLC execution. If already satisfying the newly approved plan, record actual no-change evidence; do not fabricate code changes.
- The previous CLI application, tests and KAN-1 records are preserved in history/claude-cli-backup.zip. They are not active approvals. The new artifact/ directory starts empty.
- The branch hook covers recognized Write/Edit operations on application files, not shell edits or human approval. The post-hook checks JavaScript syntax and runs a matching unit test; a service unit test is not proof of browser behavior.
- Jira retry logic is instruction-driven and evaluated against actual MCP responses. The manual evaluation file is a checklist, not evidence of completed testing.
- MCP configuration is not proof of authentication; validate both connections locally. PR preparation can proceed without GitHub MCP, but actual authorized PR creation requires it.
- No Git commit, push or PR is included.
