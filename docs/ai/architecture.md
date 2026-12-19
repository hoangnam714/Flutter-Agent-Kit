# Architecture

Feature-first folders + MVVM + Repository, as recommended by the [Flutter architecture guide](https://docs.flutter.dev/app-architecture). UseCases are optional: add one only when logic is shared by several ViewModels.

## Structure

```text
lib/
├── main.dart
├── app/            # app.dart, bootstrap.dart, router/
├── core/           # no business logic
│   ├── config/     # env.dart
│   ├── error/      # failure.dart, result.dart
│   ├── network/    # dio provider, interceptors
│   ├── storage/
│   ├── theme/      # colors, spacing, typography tokens
│   ├── widgets/    # shared widgets
│   └── extensions/
├── shared/         # business code used by several features (e.g. session)
├── features/<name>/
│   ├── data/          # dtos/, sources/, <name>_repository_impl.dart
│   ├── domain/        # entities/, <name>_repository.dart (interface)
│   └── presentation/  # <screen>_screen.dart, <screen>_view_model.dart, widgets/
└── l10n/           # app_en.arb, app_vi.arb
test/               # mirrors lib/
env/                # .env.example (committed), .env.dev|stg|prod (ignored)
```

## Dependency rules

| Layer | May import | Must not import |
|---|---|---|
| domain | Dart, `freezed_annotation`, `core/error` | Flutter, dio, Firebase, data, presentation |
| data | domain, core, dio, Firebase | presentation |
| presentation | domain, core, Riverpod, go_router | data sources, dio, Firebase |
| core | Flutter, infra packages | features |

## Data flow

```text
Widget --event--> ViewModel --> Repository --> Source (dio / Firebase)
Widget <--state-- ViewModel <-- Result<T> <--
```

State is immutable and owned by the ViewModel. One-off effects (navigate, snackbar) use `ref.listen` in the screen.

## Compose → Flutter

| Compose | Flutter |
|---|---|
| `@Composable` | small `StatelessWidget` / `ConsumerWidget` |
| `ViewModel` + `StateFlow` | `@riverpod` Notifier |
| `collectAsState()` | `ref.watch(provider)` |
| sealed `UiState` | `AsyncValue<T>` or `@freezed` state |
| state hoisting | child gets `value` + `onChanged` |
| `remember` | small `StatefulWidget` (controllers, animation) |
| `LaunchedEffect` | `ref.listen` / `initState` |
| `@Preview` | Flutter Widget Previews `@Preview` |
| Hilt / Navigation | Riverpod / go_router |

## Errors & navigation
- Data layer maps exceptions to a sealed `Failure`; UI uses an exhaustive `switch`.
- Global errors: `FlutterError.onError` + `PlatformDispatcher.onError` → log + Crashlytics.
- Route names in `app/router/app_routes.dart`; auth guard in GoRouter `redirect`.
