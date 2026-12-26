# KAN-1: Architecture

Source: approved `requirements.md`. Revised after `design-review.md` (DR-1, DR-2).

## Recommendation

Keep the existing static web application (HTML, CSS, plain JavaScript; no backend, build step or dependencies). From reading the code, it satisfies AC1 to AC8. Two small changes are approved, preserving the existing UI and functionality:

- DR-1 (AC8): in `src/index.html`, wrap the error and result containers in always-present elements and move their `role` and `aria-live` attributes to the wrappers. No JavaScript or CSS change.
- DR-2 (AC5): in `tests/trackerService.test.js`, assert the AC4 message for the 5-character and 20-character values.

This is based on static review: no tests or browser checks have been run.

## Components

| Component | Responsibility | Criteria |
|---|---|---|
| `src/index.html` | Form (Track button and Enter both submit), sample hint, error and result live regions | AC1, AC6, AC8 |
| `src/app.js` | Handles submit, clears earlier feedback, renders with `textContent`, builds the hint | AC1, AC6, AC7 |
| `src/trackerService.js` | Blank and format validation, exact lookup in an in-memory `Map` | AC1 to AC5 |
| `src/styles.css` | Layout, status badges, hidden state | AC7 |
| `tests/trackerService.test.js` | Service tests, run with `npm test` (`node --test`) | AC1 to AC5 |

## Data flow

Submit -> `app.js` passes the raw input to `TrackerService.getPackageStatus` -> `{success, data}` or `{success, error}` -> `app.js` clears both panels and shows one.

There are no external integration points or network calls.

## Decisions and trade-offs

| Decision | Benefit | Trade-off |
|---|---|---|
| Static page, no framework | Opens directly from `index.html`; little to maintain | UI is updated by hand |
| Mock data in a `Map` | Exact matching; inherited object keys cannot match | Changing data means changing code |
| Service separate from UI, exported for browser and Node | Logic is testable without a DOM; a later API could replace it | A real API would need asynchronous calls in `app.js` |

## Risks and gaps

- **AC8, announcement not confirmed:** addressed by DR-1. Actual announcement must be checked with a screen reader at the Verification stage.
- **AC5, weak test:** addressed by DR-2; confirm with `npm test`.
- **AC6 to AC8, no automated UI tests:** verify these manually in a browser.

## Open questions

None block design review.
