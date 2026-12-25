# KAN-1: Package Delivery Tracker – Claude Code Implementation

## Summary

Issue: [KAN-1](https://testcaseenhancer.atlassian.net/browse/KAN-1). A customer enters a tracking number and sees its delivery status.

The web application and test suite already exist in the baseline commit on `main` (copied from the approved Copilot baseline, per `CLAUDE-SETUP.md`). This PR does not add them. It closes two gaps found in the KAN-1 design review and adds the KAN-1 SDLC artifacts.

## Changes Made

- `src/index.html`: the error and result containers are wrapped in always-present live regions (`role` and `aria-live` moved to the wrappers). No JavaScript or CSS change.
- `tests/trackerService.test.js`: the 5- and 20-character boundary test now asserts `success === false` and the not-found message.
- `artifact/KAN-1/`: requirements, architecture, design review, implementation plan, code review, verification report, this description and `status.json`.

## Test Evidence

From `artifact/KAN-1/verification-report.md`:

- `npm test`: 15/15 passed, 0 skipped.
- `node --test .claude/tests/hooks.test.cjs`: 9/9 passed.
- Headless Microsoft Edge 159: 4 samples by click and Enter, and a 12-input sequence, passed with 0 page exceptions.
- Screenshots against `HEAD` (initial, result, error; 900x800): identical.
- Acceptance criteria: AC1-AC7 met. **AC8 unverified.**

## Known Limitations

- AC8 is unverified: the manual screen reader check (Narrator or NVDA) was deferred. The Edge accessibility tree shows the live regions, but speech was not heard.
- Not run: headed browser, other browsers, narrow widths.
- No automated UI tests.
- CR-2 (open): a comment in `src/index.html` cites a nonexistent "DR-03".
- CR-3 (open): stray `//test` comment in `tests/trackerService.test.js`.

## Reviewer Checklist

- [ ] The diff to `src/index.html` changes only the wrappers and indentation; inner IDs and classes are unchanged.
- [ ] The boundary test covers both values.
- [ ] `npm test` passes.
- [ ] With a screen reader, results and errors are announced, including a repeated identical message (AC8).
- [ ] AC8 being unverified and CR-2/CR-3 being open are acceptable for merge.
