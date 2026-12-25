---
name: test-case-generator
description: "Generate comprehensive test cases from requirements, considering existing test coverage to identify gaps and avoid duplication."
---

# Test Case Generator

## Input
- Approved requirements or acceptance criteria
- Existing test files and summaries
- Optional implementation behavior or interfaces

## Procedure
1. Extract observable scenarios and edge cases from the requirements.
2. Map them to existing tests and identify uncovered or weakly covered cases.
3. Generate concise scenarios covering normal, boundary, error, and relevant cross-component behavior.
4. Avoid duplicate scenarios and mark assumptions or dependencies.

## Output
A prioritized list of missing test scenarios with requirement or criterion links, suggested test level, and rationale.

## Practical Example
For a requirement that "an unknown tracking ID shows not found," existing tests cover only known IDs. Generate an unknown-ID UI/integration scenario and an empty-ID boundary case, both linked to the same criterion.
