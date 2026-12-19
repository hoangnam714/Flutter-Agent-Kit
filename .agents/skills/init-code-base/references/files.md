# Config files for init-code-base

## analysis_options.yaml
```yaml
include: package:very_good_analysis/analysis_options.yaml
analyzer:
  exclude: ["**/*.g.dart", "**/*.freezed.dart", "lib/l10n/gen/**"]
  errors:
    invalid_annotation_target: ignore   # @JsonKey on freezed factories
linter:
  rules:
    public_member_api_docs: false       # doc comments enforced by AGENTS.md rules
    lines_longer_than_80_chars: false
formatter:
  page_width: 100
```

## l10n.yaml
```yaml
arb-dir: lib/l10n
template-arb-file: app_en.arb
output-dir: lib/l10n/gen
nullable-getter: false
```

## .gitignore (append to Flutter's default)
```gitignore
# env & secrets
env/.env.*
!env/.env.example
android/key.properties
*.jks
*.keystore
*.p8
*.p12

# git hooks tooling
node_modules/

# graphify: keep report + graph for agents
graphify-out/*
!graphify-out/GRAPH_REPORT.md
!graphify-out/graph.json

.claude/settings.local.json
```

## .graphifyignore
```gitignore
build/
.dart_tool/
node_modules/
**/*.g.dart
**/*.freezed.dart
lib/l10n/gen/
ios/
android/
```

## env/.env.example
```dotenv
# Copy to .env.dev / .env.stg / .env.prod. Never commit those.
# Every key needs a getter in lib/core/config/env.dart.
APP_FLAVOR=dev
API_BASE_URL=https://api-dev.example.com
API_TIMEOUT_MS=15000
ENABLE_LOGGING=true
```

## .mcp.json (Claude Code; other agents: see docs/ai/tools.md)
```json
{
  "mcpServers": {
    "dart": { "command": "dart", "args": ["mcp-server"] },
    "figma": { "type": "http", "url": "https://mcp.figma.com/mcp" },
    "firebase": { "command": "npx", "args": ["-y", "firebase-tools@latest", "mcp"] }
  }
}
```

## package.json (git hooks only)
```json
{
  "private": true,
  "scripts": { "prepare": "husky" },
  "devDependencies": {}
}
```
Then `npm i -D husky @commitlint/cli @commitlint/config-conventional` and create the hooks listed in `docs/ai/git-testing.md`.
