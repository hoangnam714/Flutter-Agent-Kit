---
name: commit
description: Create git branches and Conventional Commit messages checked by husky and commitlint. Use only when the user asks to commit, branch or open a PR.
---

# Commit

- Branch from `develop` as `<type>/<kebab-name>`, e.g. `feat/home-promo-cards`.
- Message format: `type(scope): subject`, plus an optional body explaining why.
  - Types: `feat`, `fix`, `perf`, `refactor`, `style`, `test`, `docs`, `build`, `ci`, `chore`, `revert`.
  - Scope: the feature or area in kebab-case (`auth`, `home-promo`, `deps`). Use one scope per commit.
  - Subject: lowercase, imperative, no trailing period; the whole header is at most 100 characters.
  - Example: `fix(home-promo): show full promo image instead of cropping it`.
- Stage specific paths only. Never stage env files, keys or build output.
- Never use `--no-verify`. If a hook fails, fix the message or the code.
- Run the `verify` skill before committing. Only push when asked.
