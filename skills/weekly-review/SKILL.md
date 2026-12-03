---
name: weekly-review
description: "Run a once-a-week review across the user's projects: gather open pull requests, issues, and in-flight work from their repos and task lists, reconcile a single projects file (mark shipped work done, update statuses, archive resolved detail), and write a five-bullet \"what shifted this week\" recap. Use on a weekly schedule or when the user says \"weekly review\", \"what shifted this week\", \"end-of-week recap\", \"sync my projects list\", or \"what's stale\". It is the week's arc, not a daily plan, and it does not merge, close, or reassign anything on its own."
license: MIT
metadata:
  title: Weekly Review
  summary: Reconcile open work across projects, archive what's done, and write a five-bullet recap of what shifted this week.
  category: productivity
  tags: [reviews, planning, github, projects]
  version: "1.0.0"
  author: Austin Christensen
  publisher: Christensen Equity
  related: [promise-ledger, kpi-scorecard, hours-from-git, investor-update, meeting-to-actions]
---

# Weekly Review

A weekly checkpoint keeps the projects list honest and surfaces work that is rotting quietly. Reconcile first, then summarize, so the recap reflects reality instead of memory.

## When to use

- A weekly schedule fires (pick one fixed day; exact timing belongs in a scheduler, not an ad-hoc reminder).
- The user asks for a weekly recap, a projects sync, or what has gone stale.

## Inputs

- The list of active repos and projects. Ideally a projects file the user keeps, such as `projects.md`, which this skill treats as the source of truth.
- Optional: task manager exports, a promise or follow-up list, key metrics.

## Workflow

1. **Gather open work** for each active repo:
   ```bash
   gh pr list --repo <owner>/<repo> --state open \
     --json number,title,author,updatedAt,isDraft,reviewDecision
   gh pr list --repo <owner>/<repo> --state merged --search "merged:>=$(date -d '7 days ago' +%F)" \
     --json number,title,mergedAt
   gh issue list --repo <owner>/<repo> --state open --assignee @me --json number,title,updatedAt
   ```
   (On macOS use `date -v-7d +%F`.) If a repo errors, note it and keep going.
2. **Reconcile the projects file.**
   - Mark anything merged or shipped this week as done.
   - Update each project's status and next step.
   - Remove entries that no longer matter, after confirming with the user if unsure.
   - Update a `Last updated:` line.
3. **Archive.** Move resolved detail out of the live file into an archive file such as `archive/YYYY-Q#.md`, leaving a one-line pointer. The live file should stay short enough to scan in a minute.
4. **Find the rot.** Pull requests open more than a week with no movement, issues assigned to the user and untouched, promises past due, and projects with no activity. Call each out by name and number.
5. **Write the recap**: exactly five bullets.
   - What shipped or merged.
   - What is blocked or waiting on the user.
   - What slipped, and why.
   - The single most important thing for next week.
   - One number that matters (revenue, PRs merged, signups, hours, cash runway).
6. **Deliver** the recap where the user wants it and keep a dated copy alongside the projects file.

## Output

```markdown
# Week of <date>

- **Shipped:** checkout redesign (#142), onboarding emails live
- **Waiting on you:** review of #151 (pricing page), open since Tuesday
- **Slipped:** analytics migration; blocked on vendor API access
- **Next week's one thing:** launch the paid tier to the waitlist
- **Number:** 38 paying customers (+6)

Stale: #133 (no activity 12 days) · issue #97 assigned to you, untouched since last month
```

## Guardrails

- Five bullets. Anything that does not fit goes into the projects file, not the recap.
- Reconcile before drafting. Never write the recap from memory.
- Do not merge, close, reassign, or comment on pull requests or issues. Recommend; the user acts.
- Do not delete project entries or archive content without leaving a pointer, and confirm before removing anything you are unsure about.
- If a data source failed (auth error, missing repo), say which one so the recap is not mistaken for complete.
