# Stack: libraries, env, platforms

## Library criteria
A package is allowed only if: verified publisher, ≥ 140 pub points, iOS + Android support, released in the last 12 months, MIT/BSD/Apache license, and no overlap with the list below. Add it with `flutter pub add` (never guess versions) and get user approval first.

## Approved

| Purpose | Package |
|---|---|
| State / DI | `flutter_riverpod`, `riverpod_annotation`, dev: `riverpod_generator`, `riverpod_lint` |
| Codegen | dev: `build_runner` |
| Routing | `go_router` |
| HTTP | `dio` |
| Models | `freezed_annotation`, `json_annotation`, dev: `freezed`, `json_serializable` |
| Storage | `flutter_secure_storage` (tokens), `shared_preferences` |
| Logging | `logging` |
| i18n | `flutter_localizations`, `intl` |
| Lint / test | dev: `very_good_analysis`, `mocktail`; `integration_test` |
| Firebase | `firebase_core`, `firebase_crashlytics`, `firebase_analytics`, `firebase_messaging`, others as needed |
| As needed | `cached_network_image`, `flutter_svg`, `drift`, `url_launcher`, `permission_handler`, `connectivity_plus`, `package_info_plus` |

**Banned:** GetX, `provider` (new code), `get_it`, `flutter_dotenv`, `http`, `equatable`, `flutter_screenutil`, discontinued packages.

## Environment

- Files: `env/.env.example` (committed), `env/.env.dev|stg|prod` (git-ignored).
- Run: `flutter run --flavor dev --dart-define-from-file=env/.env.dev`.
- Read values only through `core/config/env.dart`:

```dart
/// Compile-time configuration from `--dart-define-from-file`.
///
/// - Important: Values ship inside the binary. Never store secrets here.
abstract final class Env {
  static const apiBaseUrl = String.fromEnvironment('API_BASE_URL');
  static const enableLogging = bool.fromEnvironment('ENABLE_LOGGING');
}
```

- Each flavor has its own bundle ID (`.dev`, `.stg`) and Firebase project (`flutterfire configure` per flavor).
- New variable → update `.env.example`, `Env`, and tell the user to fill in real values.

## Platforms

| | Minimum | Target |
|---|---|---|
| iOS | 17.0 (Podfile + Xcode deployment target) | latest SDK required by App Store |
| Android | minSdk 29 (Android 10) | targetSdk = Google Play requirement (36 in 2026), compileSdk = latest |

Why Android 10: same device generation as iOS 17 and still most active devices. Google only patches the last ~4 Android versions (13+), so use minSdk 33 for apps with sensitive data if the client accepts the smaller reach.

Also: Java 17, Gradle Kotlin DSL, R8 in release, edge-to-edge, runtime notification permission (Android 13+), iOS privacy manifest and clear permission texts. Never change minimum versions without approval.
