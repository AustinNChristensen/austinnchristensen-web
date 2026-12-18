# Christensen Equity Skills Library

Open agent skills from **Christensen Equity**, built and maintained by **Austin Christensen**.
Browse, search, and install them at **https://www.austinchristensen.tech/skills**.

Each folder holds one `SKILL.md` in the open [Agent Skills](https://agentskills.io) format, so it works
in Claude Code, Claude.ai, and any agent that reads that format. Everything here is MIT licensed.

## Install

**Whole library (Claude Code):**

```
/plugin marketplace add AustinNChristensen/austinnchristensen-web
/plugin install christensen-equity-skills@christensen-equity
```

**One skill (Claude Code, user-wide):**

```bash
curl -fsSL --create-dirs -o ~/.claude/skills/<name>/SKILL.md https://www.austinchristensen.tech/skills/<name>/SKILL.md
```

**Claude.ai:** download a `SKILL.md` from its page and upload it under Settings → Capabilities → Skills.

**Agents:** the full catalog is at https://www.austinchristensen.tech/skills/index.json.

## Adding a skill

1. Create `skills/<name>/SKILL.md`. The folder name must equal `name` (lowercase, hyphens, at most 64 characters).
2. Keep top-level frontmatter to `name`, `description`, and `license`. Put directory fields under `metadata`:
   `title`, `summary` (one sentence for cards), `category`, `tags`, `version`, `author`, `publisher`, and `related`.
3. Include `## Workflow` and `## Guardrails` sections. Keep the instructions in one self-contained `SKILL.md` so one `curl` installs it.
4. Add a `SPEC.md` next to it (see below).
5. Run `npm run test:skills`. It validates the format and fails on anything personal or private (names, paths, phone numbers, email addresses) leaking into a public skill.

## SPEC.md: the contract for each skill

Every skill is built spec-first. `SKILL.md` tells an agent how to do the job. `SPEC.md` says what the job is and how to check the skill did it: the problem, when it should and should not trigger, inputs, outputs, numbered requirements (R1, R2, ...), non-goals, guardrails, acceptance tests (T1, T2, ...) that each cover requirements, and a definition of done. Change the spec first, then the skill, then rerun the acceptance tests.

Frontmatter is `skill`, `spec_version`, `skill_version` (must equal the skill's `metadata.version`), and `status` (`draft`, `stable`, or `deprecated`). The sections, in order:

```markdown
# <Title>: spec
## Problem
## Users and triggers
## Inputs
## Outputs
## Requirements
## Non-goals
## Guardrails
## Acceptance tests
| # | Given | When | Then | Covers |
## Done when
## Changelog
```

`npm run test:skills` checks the shape and fails if any requirement has no acceptance test. See [`tech-spec/SPEC.md`](tech-spec/SPEC.md) for a full example.

Categories: `venture-building`, `marketing-growth`, `operations`, `engineering`, `app-architecture`, `workflows`, `agent-ops`, `productivity`.
