---
name: coding-agent-handoff
description: Protocol for spawning background coding agents, tracking what each one owes, checking that they are still alive, and handing their work off across sessions. Use when starting any coding agent or subagent on a task that outlives the current turn, when a session resumes and needs to know what was in flight, when the user asks "is that done?" or "what are the agents doing?", or when reporting finished work. Prevents the most common agent failure, which is saying work was started or done when it wasn't. Not for writing the task prompt itself (use agent-task-brief) or for one-shot edits done inline.
license: MIT
metadata:
  title: Coding Agent Handoff
  summary: Keep a written ledger of every spawned coding agent, check it is alive, and never report done without a PR link or commit hash.
  category: engineering
  tags: [agents, delegation, reliability, git, handoff]
  version: "1.0.0"
  author: Austin Christensen
  publisher: Christensen Equity
  related: [agent-task-brief, promise-ledger, review-to-prs, pr-description]
---

# Coding Agent Handoff

Sessions restart with no memory. Background agents crash, lose their worktree, or stall quietly. Without a written record, the next session cannot tell what was promised, started, or finished, and the user gets told "done" about work that does not exist. This skill makes every spawned agent a row in a ledger and every "done" a link.

## When to use

- Before spawning any coding agent, subagent, or background job that will outlive this turn.
- At the start of a session, to recover what was in flight.
- Whenever the user asks for status, and before reporting anything as finished.

## Inputs

- The task, the repository, and the base branch.
- A ledger file. Default: `agents/ledger.md` in the workspace (outside the repo being changed), or wherever the user already keeps state.

## Workflow

1. **Write the ledger entry before spawning.** Not after. If the spawn fails, mark the entry failed.
   ```markdown
   ## 2026-03-04 14:10 · fix-invoice-rounding
   - Agent/session id: <id the tool returned>
   - Repo / base: <owner/repo> @ main
   - Branch: fix/invoice-rounding
   - Worktree: <path>
   - Task: <one sentence>
   - Expected deliverable: PR against main with a regression test
   - Check back: 30 min
   - Status: RUNNING
   ```
2. **Isolate the work.** One agent, one branch, one worktree:
   ```bash
   git fetch origin main
   git worktree add ../wt-invoice-rounding -b fix/invoice-rounding origin/main
   ```
   Agents sharing a checkout overwrite each other.
3. **End the agent's prompt with a definition of done**: lint, typecheck, and tests pass; the branch is pushed; a PR is open; reply with the PR URL and the final commit hash. Use `agent-task-brief` to write the rest of the prompt.
4. **Check liveness on a schedule.** For every entry still RUNNING past its check-back time:
   ```bash
   git -C <worktree> log --oneline -3 2>/dev/null || echo "WORKTREE GONE"
   git ls-remote --heads origin fix/invoice-rounding
   gh pr list --head fix/invoice-rounding --json number,url,state
   ```
   Plus the agent tool's own status for its session id. Then classify:
   - **Progressing**: new commits or output. Leave it alone.
   - **Stalled**: no commits or output for longer than expected. Nudge the agent or tell the user it has gone quiet.
   - **Dead**: process gone or worktree missing. Mark it DEAD, record what it produced, and tell the user.
5. **Verify before closing an entry.** Branch pushed, PR exists, checks green or their failures understood:
   ```bash
   gh pr view <number> --json url,headRefOid,state
   gh pr checks <number>
   ```
   Record the PR URL and head commit in the ledger, set Status to DONE, and remove the worktree once merged.
6. **Report with evidence.** Every status line the user sees carries a link or hash.

## Output

A status report, newest first:

```markdown
| Task | Status | Evidence |
|---|---|---|
| fix-invoice-rounding | DONE, checks green | PR #212, a1b2c3d |
| upgrade-auth-lib | RUNNING, 2 commits | branch upgrade/auth-lib |
| export-pagination | DEAD (worktree gone) | no commits; respawn? |
```

## Guardrails

- Never say "the agent is building it" without a session id in the ledger.
- Never say "done" without a PR URL or commit hash you have just checked.
- Never let a dead agent sit as RUNNING. Stale entries are how work silently disappears for weeks.
- Never point an agent at the user's live working copy or a production system; use a worktree or a fresh clone.
- Don't let an agent merge its own PR or push to the default branch unless the user explicitly allowed it.
- Keep secrets out of agent prompts and the ledger.

## Handoff

Use `promise-ledger` for human-facing promises ("I'll tell you when CI is green"). For a batch of fixes from an audit, pair with `review-to-prs`; for PR bodies, `pr-description`.
