# Requirements Agent Evaluation

## Scenario

Process Jira issue KAN-1 using the Atlassian MCP.

## Expected Behaviour

- Retrieve and summarize actual Jira requirements.
- Ask for clarification where necessary.
- Do not invent requirements.
- Generate requirements.md and update status.json.
- Request human approval before handoff.
- Stop if Jira retrieval fails.

## Retry Evaluation

| Scenario | Expected Result |
|---|---|
| Jira success | Continue without retry. |
| Temporary failure | Retry up to two additional times with backoff. |
| Retries exhausted | Mark stage as blocked. |
| Permanent error or MCP unavailable | Stop immediately. |

## Evaluation Result

- Date:
- Scenario tested:
- Expected result:
- Actual result:
- Status: Pass / Fail / Blocked / Not evaluated
- Evidence: