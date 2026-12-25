---
name: status-mismatch-checker
description: "Compare actual delivery statuses with expected test data and report mismatches."
---

# Status Mismatch Checker

## Input
- Actual status results
- Expected test data containing status values
- Relevant application or test context

## Procedure
1. Pair each actual result with its matching expected test case or identifier.
2. Compare delivered status, state transitions, and relevant metadata.
3. Classify missing, unexpected, incorrect, or stale results.
4. Report the evidence and affected test case or result.

## Output
A concise mismatch list with input, expected status, actual status, and reason or impact.

## Practical Example
Expected test data says tracking ID `PKG-1004` is `Delivered`; the app returns `In Transit`. Report `PKG-1004: expected Delivered, actual In Transit (status mismatch)`.
