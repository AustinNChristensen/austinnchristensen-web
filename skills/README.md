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
3. Include `## Workflow` and `## Guardrails` sections. Keep each skill to a single self-contained file so one `curl` installs it.
4. Run `npm run test:skills`. It validates the format and fails on anything personal or private (names, paths, phone numbers, email addresses) leaking into a public skill.

Categories: `venture-building`, `marketing-growth`, `operations`, `engineering`, `app-architecture`, `workflows`, `agent-ops`, `productivity`.
