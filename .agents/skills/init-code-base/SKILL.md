---
name: init-code-base
description: Create a new Flutter project from this template — project, dependencies, folder skeleton, core files, env, platform minimums, lints, git hooks, graphify and MCP. Use when asked to init, bootstrap, set up or create the code base or project.
---

# Init code base

Ask the user before starting, and stop if anything is missing:
- app name and package name (snake_case)
- org / bundle ID prefix (e.g. `com.company`)
- flavors (default `dev`, `stg`, `prod`)
- whether the project uses Firebase
- locales (default `en`, `vi`)

The full contents of every config file are in `references/files.md`. Read it at step 2.

1. **Create the project** (keeps existing files):
   `flutter create . --org <org> --project-name <name> --platforms ios,android`
2. **Add config files** from `references/files.md`: `analysis_options.yaml`, `l10n.yaml`, `.gitignore`, `.graphifyignore`, `env/.env.example`, `.mcp.json`.
3. **Add dependencies** with `flutter pub add`, using the core list in `docs/ai/stack.md`. Never type version numbers. Add Firebase packages only if the project uses Firebase.
4. **Create the folder skeleton** described in `docs/ai/architecture.md` (`app/`, `core/`, `shared/`, `features/`, `l10n/`, `test/helpers/`).
5. **Write the core files**, using the shapes in `docs/ai/templates.md`, each with a `///` doc comment:
   `core/error/{failure,result}.dart`, `core/config/env.dart`, `core/network/dio_provider.dart` and the error mapper, `core/theme/` (`app_theme`, colors, spacing, typography), `core/logging/app_logger.dart`, `app/{app,bootstrap}.dart`, `app/router/{app_router,app_routes}.dart`, `main.dart`, `l10n/app_en.arb` (+ other locales), `test/helpers/pump_app.dart`.
   Add one sample feature, `home`, with a screen, a ViewModel and a widget test, to prove the wiring works.
6. **Set platform minimums** (see `docs/ai/stack.md`):
   - iOS: deployment target 17.0 in the Xcode project (all configurations) and in the `Podfile`, if CocoaPods is used.
   - Android `build.gradle.kts`: `minSdk = 29`, `targetSdk` = current Google Play requirement, `compileSdk` = latest stable, Java 17.
7. **Set up flavors**: Android `productFlavors` and iOS schemes/configurations per flavor, with bundle ID suffixes `.dev` and `.stg`. If the project uses Firebase, ask the user to run `flutterfire configure` once per flavor; never create Firebase apps without approval.
8. **Set up git and hooks**: run `git init` (only if there's no repo yet), create the `develop` branch, then set up husky + commitlint as described in `docs/ai/git-testing.md`.
9. **Build the code graph**:
   `graphify extract . --code-only && graphify cluster-only . --no-label`, then `graphify hook install`.
10. **Generate and verify**: run `flutter gen-l10n` and `dart run build_runner build -d`, then the `verify` skill. Then run the app once:
    `flutter run --flavor dev --dart-define-from-file=env/.env.dev` (copy `.env.example` to `.env.dev` first).

Report: what was created, the commands the user still has to run (Firebase, signing, real env values) and the real verify output. Don't commit unless asked; if asked, use the `commit` skill with `chore(init): bootstrap project skeleton`.
