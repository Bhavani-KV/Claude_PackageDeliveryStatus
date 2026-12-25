# KAN-1: Implementation plan

Inputs: approved `requirements.md`, `architecture.md` and `design-review.md`. Branch: `feature/KAN-1-claude`. Constraint: preserve the existing UI and functionality.

## Tasks (in order)

| # | Stage | Task and check | Component | Maps to | Depends on |
|---|---|---|---|---|---|
| T1 | Implementation | In `tests/trackerService.test.js`, test `accepts 5-character and 20-character boundaries`: for both values, also assert the error equals "Package not found. Please check the tracking number." Keep the `success === false` assertions. | `trackerService.test.js` | AC5, DR-2 | Plan approval |
| T2 | Implementation | In `src/index.html`, wrap `#error-container` and `#result-container` each in an always-present `div` with no class. Move `role` and `aria-live` (error: `alert`, `assertive`; result: `status`, `polite`) to the wrapper. Inner IDs, classes and content stay unchanged. No JavaScript or CSS change. | `index.html` | AC8, DR-1 | Plan approval |
| T3 | Implementation | Run `npm test` and record the actual result. Confirm only the two files above were changed for this plan. | Tests | AC1 to AC5 | T1, T2 |
| T4 | Verification | In a browser: the layout looks unchanged; all four samples work by Track button and Enter; the hint lists all four; only the latest result or error is visible. | `index.html`, `app.js`, `styles.css` | AC1, AC6, AC7 | T3, code review |
| T5 | Verification | With Narrator or NVDA, submit `PKG-1001`, `PKG-9999`, then empty input. Each result or message is announced. Record the browser and screen reader used. | `index.html` | AC8 | T3, code review |

## Summary

- **Tasks:** 5 (2 changes, 3 checks).
- **Order:** T1 is test-only and has the lowest risk. T2 is independent of T1. T3 checks both changes before code review; T4 and T5 follow in Verification.
- **Blockers:** implementation waits for approval of this plan. T5 needs a person to listen with a screen reader; without that, AC8 announcement stays unconfirmed.
