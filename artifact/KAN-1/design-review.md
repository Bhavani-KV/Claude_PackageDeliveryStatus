# KAN-1: Design review

Inputs: approved `requirements.md` and `architecture.md`; code and tests under `src/` and `tests/`. Static review only: no tests or browser checks were run.

## Verdict

The design fits the requirements and needs no redesign. Two low-to-medium gaps remain. No other risk to the requirements was found: rendering uses `textContent` and there are no network calls.

## Findings

### DR-1 (Medium): AC8 announcement may not happen

Both live regions in `src/index.html` carry the `hidden` class (`display: none`) until they are filled. Some screen reader and browser combinations do not announce a region that appears this way. The required ARIA markup exists; actual behavior is untested.

- **Recommended fix:** in `src/index.html`, wrap each container in an always-present `div` and move its `role` and `aria-live` attributes to that wrapper. The inner containers keep their IDs and `hidden` class, so `app.js` and `styles.css` do not change.
- **Verify:** in a browser with Narrator or NVDA, submit `PKG-1001`, then `PKG-9999`, then an empty input. Each result or message is announced, and only one panel is visible.
- **Alternative:** keep the markup, run the same check first and fix only if it fails. This avoids a code change but covers only the combinations tested.

### DR-2 (Low): AC5 test does not check the message

The boundary test in `tests/trackerService.test.js` asserts only `success === false`, so it would pass if the AC3 message were returned. By code reading, the service returns the AC4 message.

- **Recommended fix:** in that test, assert the error equals "Package not found. Please check the tracking number." for both the 5-character and 20-character values.
- **Verify:** `npm test` passes.
- **Alternative:** leave the test and record a manual check of both values at verification. This gives no regression protection.

## Decisions for the user

| Question | Recommendation | Decision |
|---|---|---|
| DR-1: fix now, or check first? | Fix now | Pending |
| DR-2: strengthen the test, or check manually? | Strengthen the test | Pending |

## Action items

- If DR-1 "fix now" is approved: update `architecture.md`, which currently says no application code changes are needed, and record its revised approval. Then plan the `src/index.html` change.
- If DR-2 is approved: include the test change in the implementation plan. No architecture change.
- Verification stage: check AC6 to AC8 manually in a browser (no automated UI tests).

`architecture.md` has not been changed.
