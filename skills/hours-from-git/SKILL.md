---
name: hours-from-git
description: "Estimate hours worked on a project from git commit history, cross-checked with any session logs, calendar blocks, or notes the user has, and produce a day-by-day breakdown with conservative and realistic totals. Use when the user asks \"how many hours have I put into this\", needs to prep an invoice or timesheet for a client, or wants to review work history for a repo over a date range. It estimates after the fact; it is not a live time tracker and does not replace one where a contract requires tracked time."
license: MIT
metadata:
  title: Hours from Git
  summary: Estimate hours worked from git history and session notes, with a day-by-day table and conservative and realistic totals for invoices.
  category: productivity
  tags: [time-tracking, invoicing, git, freelancing]
  version: "1.0.0"
  author: Austin Christensen
  publisher: Christensen Equity
  related: [weekly-review, investor-update]
---

# Hours from Git

Commits leave a trail of when work happened. This skill turns that trail, plus any other notes, into a defensible estimate of hours worked, with its assumptions shown.

## When to use

- The user needs an hours estimate for an invoice, a timesheet, or a client report.
- The user wants to know how much time a project or feature actually took.

## Inputs

- The repo or repos, and the date range.
- The user's git author identity. Get it with `git config user.name` and `git config user.email`, and check `git shortlog -sne` for other names or emails they have committed under.
- Optional: session logs, calendar blocks, daily notes, or chat history that show when work happened.

## Workflow

1. **Pull the commits** for the user's identities in the range, excluding merges:
   ```bash
   git log --all --no-merges --author="<name or email>" \
     --since="2026-03-01" --until="2026-03-31 23:59" \
     --date=iso-local --format="%ad %h %s"
   ```
   Repeat `--author` for each identity. Include every relevant repo.
2. **Group commits into sessions.** Within a day, commits less than about 90 minutes apart belong to the same session. A larger gap starts a new session.
3. **Size each session.**
   - Span = last commit time minus first commit time.
   - Add lead-in time before the first commit (default 30 minutes), because work starts before anything is committed.
   - A session with a single commit counts as the lead-in only, unless other evidence says more.
4. **Cross-check other sources.** Where a session log, calendar block, or note gives a real start and end, use it instead of the commit estimate. Add logged work that left no commits: planning, calls, research, code review.
5. **Avoid double counting.** Overlapping sessions across repos on the same day count once.
6. **Round** each session to the nearest half hour.
7. **Produce two totals**:
   - **Conservative**: commit-derived sessions plus explicitly logged time only.
   - **Realistic**: conservative plus reasonable allowances for uncommitted work, stated per item.

## Output

```markdown
# Hours: <project>, <date range>

| Date | Hours | Basis | Summary |
|---|---|---|---|
| 2026-03-03 | 3.5 | commits 14:10–17:05 + 30m lead-in | Checkout flow, webhook handler |
| 2026-03-04 | 1.0 | calendar block | Client call, scoping |
| **Total** | **4.5** | | |

**Conservative:** 4.5 h · **Realistic:** 6.0 h
Assumptions: 90-minute session gap, 30-minute lead-in, +1.5 h for research not in git.
Not captured: <work the user mentioned that left no trace>
```

Summaries come from commit messages, condensed to what a client would recognize.

## Guardrails

- Show the method and every assumption. A client or the user should be able to re-derive the number.
- Estimates are estimates. Label them so, and never present them as tracked time.
- Do not inflate. When evidence is thin, the conservative figure is the default for invoicing; let the user decide whether to bill the realistic one.
- Only count commits by the user's own identities. Ask before attributing co-authored or pair-programmed commits.
- Keep commit messages that reveal other clients or private details out of anything meant for a client.
