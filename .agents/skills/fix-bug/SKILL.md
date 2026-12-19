---
name: fix-bug
description: Find the root cause of a bug and fix it with a regression test. Use when asked to fix a bug, crash, error or wrong behavior.
---

# Fix bug

1. Locate the bug with `graphify query "<symptom>"` and `graphify explain "<symbol>"`. Read only the files involved.
2. State the root cause in 1–2 sentences before changing code.
3. Write a failing test that reproduces the bug.
4. Make the smallest fix that passes the test.
   - Add no `// fixed`, `// changed` or `// old` comments, and leave no commented-out code.
   - If the function's behavior changed, update its `///` doc comment.
5. Run `graphify affected "<changed symbol>"` and run the tests for the affected code.
6. Run the `verify` skill. Report the root cause, the fix and the new test.
