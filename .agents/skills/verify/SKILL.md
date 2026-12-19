---
name: verify
description: Run the project quality gate (format, analyze, test, graphify) and report results. Use before saying a task is done, before committing, or when asked to check or verify.
---

# Verify

Run these in order and stop at the first failure:

```bash
dart run build_runner build -d   # only if models, providers or routes changed
dart format --output=none --set-exit-if-changed lib test
flutter analyze
flutter test
graphify update .
```

Then check the diff for: hard-coded strings, colors or sizes; out-of-date doc comments; noise comments; secrets or env files.

Report the real results:

```text
Format ✅/❌ · Analyze <n> issues · Tests <passed>/<total> · Graphify ✅
Changed: <path:line, ...>
Open: <anything left>
```
