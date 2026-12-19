# AI setup (for humans)

## How each agent loads the rules

| Agent | Always loaded | Skills (loaded on demand) | Run a skill manually |
|---|---|---|---|
| Codex | `AGENTS.md` | `.agents/skills/` | `$new-feature …` or `/skills` |
| Claude Code | `CLAUDE.md` → imports `AGENTS.md` | `.claude/skills/` → symlink to `.agents/skills/` | `/new-feature …` |
| Antigravity | `AGENTS.md` + `GEMINI.md` | `.agents/skills/` | ask "use the new-feature skill" |

All three follow the open [Agent Skills](https://agentskills.io) format: a folder containing a `SKILL.md` with `name` and `description`. Agents see only each skill's name and description until a task matches it, then they load the body. You can also call a skill by name.

## Why this keeps token use low
- `AGENTS.md` is sent on every turn, so keep it under ~60 lines and put only rules that apply to every task there.
- Step-by-step workflows live in skills, which cost tokens only when used.
- References in `docs/ai/` are read one section at a time, only when a task needs them.
- graphify answers "where / how / what breaks" without reading whole folders.

## Editing the rules
- A rule for every task goes in `AGENTS.md`. A rule for one kind of task goes in that skill. Long explanations or examples go in `docs/ai/`.
- New skill: create `.agents/skills/<name>/SKILL.md` with `name` (same as the folder name) and a `description` that says **what it does and when to use it**. Agents choose skills based on that description.
- Don't duplicate content across files; link to it instead.
- Codex reads at most 32 KiB of `AGENTS.md` (`project_doc_max_bytes`).

## Setting up a new project
1. Copy `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.agents/`, `.claude/` and `docs/ai/` into an empty folder.
2. Ask the agent to run the `init-code-base` skill (`/init-code-base` or `$init-code-base`).
3. On Windows, enable symlinks in git (`git config core.symlinks true`) or copy `.agents/skills` into `.claude/skills`.
4. Fill in `env/.env.dev`, run `flutterfire configure` if you use Firebase, and set up signing.
