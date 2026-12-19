# Git & testing

Task steps (new feature, fix bug, Figma, verify, commit) live in `.agents/skills/`.

## Git

- Branches: `main` (releases, tagged `vX.Y.Z`), `develop` (integration), work branches `<type>/<kebab-name>` from `develop`, e.g. `feat/home-promo-cards`.
- Merge into `develop` via PR. Hotfix: `hotfix/<name>` from `main`, merged into both.

### Commit messages (Conventional Commits, checked by husky + commitlint)

```text
type(scope): subject

optional body: why, wrapped at 100 chars

optional footer: BREAKING CHANGE: ... / Refs: TICKET-123
```

```text
feat(home): redesign promo cards with full-width images
fix(footer): move social icons under contact info
style(social): match manager buttons and icon sizes
chore(deps): upgrade riverpod to 3.1
```

- Types: `feat`, `fix`, `perf`, `refactor`, `style`, `test`, `docs`, `build`, `ci`, `chore`, `revert`.
- Scope: feature or area in kebab-case (`auth`, `home-promo`, `theme`, `deps`). One scope per commit.
- Subject: lowercase, imperative, no period, header ≤ 100 chars. Breaking change: `feat(auth)!:` plus a footer.

### Hook setup (when the project is created)
- `npm i -D husky @commitlint/cli @commitlint/config-conventional`, then `npx husky init`.
- `commitlint.config.mjs`: `export default { extends: ['@commitlint/config-conventional'] };`
- `.husky/commit-msg`: `npx --no -- commitlint --edit "$1"`
- `.husky/pre-commit`: `dart format --output=none --set-exit-if-changed lib test && flutter analyze`

## Testing

| Level | Covers | Tools |
|---|---|---|
| Unit | repositories, ViewModels, mappers | `flutter_test`, `mocktail`, `ProviderContainer.test` |
| Widget | each screen: loading / data / error | `ProviderScope(overrides: ...)` |
| Integration | critical flows | `integration_test` |

- `test/` mirrors `lib/`. Test names say the outcome: `'emits error when offline'`.
- Mock repositories and sources, not Flutter. No real network in unit or widget tests.
- Aim for ≥ 80% coverage on domain and data.
