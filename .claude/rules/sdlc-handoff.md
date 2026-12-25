# SDLC Artifact Handoff

- Use the assigned Jira folder and required approved inputs.
- Stop if required inputs or approvals are missing.
- Write only the artifact owned by the current stage; design review may update architecture only with explicit user approval.
- Update only your stage in status.json according to the schema. The orchestrator coordinates any approved upstream revision and affected downstream status resets.
- Record progress, artifact path, evidence and blockers. Use not_started, in_progress, blocked or completed; implementation has no Markdown artifact.
- Request explicit human approval before handoff.
- Record approval only when supported by the user's explicit stage-specific response, with evidence. Keep pending until then.
- If direct user interaction is unavailable, relay questions
  and approval requests through the orchestrator. Reinvoke the same specialist with the actual answers or approval and existing context; do not repeat completed work.
- If an approved artifact changes, identify affected downstream
  stages, preserve prior evidence in notes, reset outdated states to not_started and approvals to pending (clear stale evidence), and request reapproval before continuing.
- On resume, verify that the Jira ID, status, artifacts and
  approval evidence are consistent.
- Keep PR status in progress until PR creation is confirmed.
  Approved PR preparation is not PR creation. Require separate explicit authorization for commit, push and PR creation.
