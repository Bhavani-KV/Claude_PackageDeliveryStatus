# KAN-1: Build a simple package delivery tracker

Link: https://testcaseenhancer.atlassian.net/browse/KAN-1

## Story

As a customer, I want to enter a tracking number and see the current delivery status so that I know where my package is.

Jira provides no acceptance criteria or comments. The requirements below come from the story and the clarifications the user accepted.

## Requirements

1. A web page lets the customer enter a tracking number and submit it with the Track button or the Enter key.
2. Status comes from built-in mock data. There is no backend or carrier API.

   | Tracking number | Status |
   |---|---|
   | PKG-1001 | Processing |
   | PKG-1002 | In Transit |
   | PKG-1003 | Out for Delivery |
   | PKG-1004 | Delivered |

3. A successful lookup shows the tracking number and its current status.
4. A valid tracking number has 5 to 20 characters, using only letters A-Z or a-z, digits and hyphens.
5. Matching is exact. Input is not trimmed or case-converted.
6. The page lists the sample tracking numbers as a hint.
7. Each new lookup clears the previous result or error.
8. Results and errors are announced to screen readers.

## Acceptance criteria

| ID | When the customer submits | Then the page shows |
|---|---|---|
| AC1 | Each tracking number in the table above, by Track button or Enter | That tracking number and its listed status |
| AC2 | Empty or whitespace-only input | "Please enter a tracking number." |
| AC3 | Non-blank input shorter than 5 or longer than 20 characters, or containing any other character (for example `PKG_1001` or ` PKG-1001 ` with surrounding spaces) | "Invalid tracking number. Use 5–20 letters, digits, or hyphens." |
| AC4 | A validly formatted number not in the mock data (for example `PKG-9999` or `pkg-1001`) | "Package not found. Please check the tracking number." |
| AC5 | A 5-character or 20-character value made of allowed characters and not in the mock data | The AC4 message, not the AC3 message |

Page behavior:

- AC6: Before any lookup, the hint lists PKG-1001, PKG-1002, PKG-1003 and PKG-1004.
- AC7: After a new lookup, only that lookup's result or error is visible.
- AC8: The result area and the error area are ARIA live regions, so their content is announced to screen readers.

## Clarifications

The user accepted all six recommendations ("Accept all six recommendations"):

1. Data source: built-in mock data.
2. Output: tracking number and one of four statuses.
3. Format: 5 to 20 letters, digits or hyphens.
4. Matching: exact, with no trimming or case conversion.
5. Errors: the three messages in AC2 to AC4.
6. Page behavior: Track button or Enter, sample hint, clearing of earlier feedback, screen reader announcements.

## Out of scope

- Backend, database, carrier API or live tracking.
- Tracking history, package location or estimated delivery date.
- Trimming or case-insensitive matching.
- Accounts, authentication, notifications, or adding and editing packages.
