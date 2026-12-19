# Coding

Base: [Effective Dart](https://dart.dev/effective-dart) + `very_good_analysis`.

## Naming

| Item | Example |
|---|---|
| File | `login_view_model.dart` |
| Screen / ViewModel | `LoginScreen` / `LoginViewModel` → `loginViewModelProvider` |
| Repository | `AuthRepository` (interface), `AuthRepositoryImpl` |
| Source / DTO / Entity | `AuthRemoteSource` / `UserDto` / `User` |
| Callback / bool | `onSubmit` / `isLoading`, `hasError` |

## Dart 3

```dart
String label(Failure f) => switch (f) {          // exhaustive on sealed classes
  NetworkFailure() => context.l10n.offline,
  UnauthorizedFailure() => context.l10n.signInAgain,
  _ => context.l10n.genericError,
};

(int total, int unread) count(List<Message> m) => (m.length, m.where((x) => !x.isRead).length);

Column(mainAxisAlignment: .center, children: [...]);  // dot shorthand
```

- `final` by default, `final class` / `sealed class` / `abstract interface class` where they fit.
- Avoid `!` and `dynamic`.

## Widgets (Compose style)

```dart
class LoginScreen extends ConsumerWidget {
  const LoginScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final state = ref.watch(loginViewModelProvider);
    final vm = ref.read(loginViewModelProvider.notifier);
    return LoginForm(
      email: state.email,
      isLoading: state.isLoading,
      onEmailChanged: vm.updateEmail,
      onSubmit: vm.submit,
    );
  }
}
```

- Only the screen watches the ViewModel; children are stateless and get `value` + `onXxx`.
- `ref.read` only in callbacks. Use `.select` to limit rebuilds.
- Split widgets over ~80 lines or 4 nesting levels into classes.
- Use `Column(spacing:)`, `ListView.builder`, theme tokens, `context.l10n`.
- Check `context.mounted` / `ref.mounted` after `await`.

## Comments (Apple / DocC style)

```dart
/// Signs the user in and stores the session.
///
/// - Parameters:
///   - email: Trimmed, lower-cased email.
///   - password: Raw password; never logged.
/// - Returns: `Ok(User)`, or `Err(UnauthorizedFailure)` for wrong credentials.
/// - Important: Only `LoginViewModel` should call this.
Future<Result<User>> signIn({required String email, required String password});
```

- Summary line, optional details, then `- Parameter(s):`, `- Returns:`, `- Throws:`, `- Note:`, `- Important:`, `- Warning:`.
- Group code with `// MARK: - Section` only in long files.
- Inline `//` only for non-obvious *why* (workarounds, business rules, ordering).

**On fixes and updates**

| Case | Do |
|---|---|
| Behavior unchanged | Change code only. No new comment. |
| Behavior changed | Update the doc comment above the function. |
| Dead code | Delete it, don't comment it out. |
| Follow-up | `// TODO(TICKET-123): ...` |

Never write `// fixed`, `// changed`, `// old`, `// added by`. Explain changes in the commit message.
