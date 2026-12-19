# Templates

Minimal skeleton of one feature (`profile`). Copy the shape, not the names.

## core/error

```dart
/// An error the UI knows how to present.
sealed class Failure { const Failure(); }
final class NetworkFailure extends Failure { const NetworkFailure(); }
final class UnauthorizedFailure extends Failure { const UnauthorizedFailure(); }
final class ServerFailure extends Failure { const ServerFailure(this.statusCode); final int? statusCode; }

/// The outcome of an operation that can fail.
sealed class Result<T> { const Result(); }
final class Ok<T> extends Result<T> { const Ok(this.value); final T value; }
final class Err<T> extends Result<T> { const Err(this.failure); final Failure failure; }
```

## domain

```dart
@freezed
abstract class Profile with _$Profile {
  const factory Profile({required String id, required String name}) = _Profile;
}

/// Reads the signed-in user's profile.
abstract interface class ProfileRepository {
  /// Fetches the current profile.
  ///
  /// - Returns: `Ok(Profile)`, or `Err(UnauthorizedFailure)` when the session expired.
  Future<Result<Profile>> fetchProfile();
}
```

## data

```dart
@freezed
abstract class ProfileDto with _$ProfileDto {
  const factory ProfileDto({required String id, @JsonKey(name: 'full_name') required String name}) = _ProfileDto;
  factory ProfileDto.fromJson(Map<String, dynamic> json) => _$ProfileDtoFromJson(json);
}

/// [ProfileRepository] backed by the REST API.
class ProfileRepositoryImpl implements ProfileRepository {
  const ProfileRepositoryImpl(this._dio);
  final Dio _dio;

  @override
  Future<Result<Profile>> fetchProfile() async {
    try {
      final res = await _dio.get<Map<String, dynamic>>('/me');
      final dto = ProfileDto.fromJson(res.data!);
      return Ok(Profile(id: dto.id, name: dto.name));
    } on DioException catch (e) {
      return Err(mapDioError(e)); // defined in core/network
    }
  }
}

@Riverpod(keepAlive: true)
ProfileRepository profileRepository(Ref ref) => ProfileRepositoryImpl(ref.watch(dioProvider));
```

## presentation

```dart
/// Loads the profile for `ProfileScreen`.
@riverpod
class ProfileViewModel extends _$ProfileViewModel {
  @override
  Future<Profile> build() async => switch (await ref.watch(profileRepositoryProvider).fetchProfile()) {
    Ok(:final value) => value,
    Err(:final failure) => throw failure,
  };
}

class ProfileScreen extends ConsumerWidget {
  const ProfileScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) => Scaffold(
    body: switch (ref.watch(profileViewModelProvider)) {
      AsyncData(:final value) => ProfileView(profile: value),
      AsyncError(:final error) => ErrorView(error: error, onRetry: () => ref.invalidate(profileViewModelProvider)),
      _ => const LoadingView(),
    },
  );
}

class ProfileView extends StatelessWidget {
  const ProfileView({required this.profile, super.key});
  final Profile profile;

  @override
  Widget build(BuildContext context) => Center(child: Text(profile.name, style: context.textTheme.titleLarge));
}
```

## test

```dart
class _MockRepo extends Mock implements ProfileRepository {}

test('loads profile', () async {
  final repo = _MockRepo();
  when(repo.fetchProfile).thenAnswer((_) async => const Ok(Profile(id: '1', name: 'Jane')));
  final container = ProviderContainer.test(overrides: [profileRepositoryProvider.overrideWithValue(repo)]);

  expect(await container.read(profileViewModelProvider.future), const Profile(id: '1', name: 'Jane'));
});
```
