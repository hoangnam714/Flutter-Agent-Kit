# Flutter-Agent-Kit

Shared Flutter instructions and six on-demand skills for Codex, Claude Code and Antigravity.

## Install

Run from your project root with Node.js 18 or later.

```sh
npx flutter-agent-kit init
```

The installer copies the agent guides, skills and reference docs into the current directory. It skips existing files and symlinks. Review skipped paths and merge any custom rules manually. Claude uses a directory link to the shared skills.

## Use

Ask your agent to use one of these skills. In Codex, try `$init-code-base` in an empty workspace or `$fix-bug` with a reproduction.

| Skill | Purpose |
| --- | --- |
| init-code-base | Scaffold a Flutter app after confirming project settings |
| new-feature | Add a feature and tests |
| fix-bug | Reproduce and fix a defect |
| figma-to-code | Build UI from Figma |
| verify | Check formatting, analysis, tests and the code graph |
| commit | Prepare a Conventional Commit |

Installation only adds guidance. Flutter, Graphify and MCP setup are separate. See the [setup guide](https://github.com/hoangnam714/Flutter-Agent-Kit/blob/main/docs/ai/README.md).
