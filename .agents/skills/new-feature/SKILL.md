---
name: new-feature
description: Build a new Flutter feature (screen, flow or module) following the project architecture. Use when asked to add, create or scaffold a feature, screen or API integration.
---

# New feature

1. Run `graphify query "<feature concept>"` to find code you can reuse. Ask if states, errors or permissions are unclear.
2. List the files you'll create under `lib/features/<name>/`. If that's more than 3, wait for the user to approve.
3. Build in this order, copying the shape from `docs/ai/templates.md`:
   domain (entity, repository interface) → data (DTO, source, repository impl) → presentation (ViewModel, screen, widgets) → route → l10n strings.
4. Run `dart run build_runner build -d`.
5. Add tests: ViewModel and repository unit tests, plus one widget test per screen (loading / data / error).
6. Run the `verify` skill.

Read `docs/ai/architecture.md` only if the folder or layer rules are unclear.
