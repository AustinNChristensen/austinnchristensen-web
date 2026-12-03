---
name: sop-writer
description: Turn tribal knowledge into a standard operating procedure someone else can follow without asking questions. Use when the user pastes a call or meeting transcript, a screen-recording transcript, a messy doc, Slack thread, or their own brain dump and asks to "write an SOP", "document how we do X", "make a process doc", "turn this into a checklist", or "get this out of my head so someone else can do it". Produces one procedure per process with an owner, trigger, steps, checks, and exceptions. Not for designing a brand-new process from scratch with no source material (ask questions first), and not for automating the process with an agent (use workflow-designer).
license: MIT
metadata:
  title: SOP Writer
  summary: Turn a transcript, brain dump, or messy doc into an SOP with an owner, trigger, steps, checks, and exceptions that a new hire can follow.
  category: operations
  tags: [sop, process, documentation, delegation, operations]
  version: "1.0.0"
  author: Austin Christensen
  publisher: Christensen Equity
  related: [workflow-designer, kpi-scorecard, ops-leak-audit, meeting-to-actions]
---

# SOP Writer

Most small businesses run on what is in the owner's head. That works until the owner is sick, sells, or wants a week off. This skill extracts a process from whatever the user has and writes it so a competent stranger could run it on day one.

The test of a good SOP: could a new hire follow it alone, know when they are done, and know when to stop and ask?

## When to use

- The user shares a recording transcript, call notes, a doc, or a description of "how we do X".
- The user is delegating a task, onboarding someone, or preparing a business for sale (documented processes reduce owner dependence and raise buyer confidence).
- An existing SOP is stale, too long, or nobody follows it.

## Inputs

- The source material: transcript, notes, doc, thread, or a dictated walkthrough.
- Optional: who will run it (role, experience level), the tools involved, and how often it happens.

If the source is thin, ask at most three questions that would change the steps. Otherwise write the draft and mark gaps inline as `[CONFIRM: ...]`.

## Workflow

1. **Name one process.** An SOP covers one job with one finish line ("Process a new customer refund", not "Customer service"). If the source covers several, split them and list the others as follow-ups.
2. **Find the trigger and the finish line.** What starts this (an email arrives, the 1st of the month, a form submission)? What does "done" look like, observably?
3. **Assign an owner role**, not a person's name, plus a backup. Note who it escalates to.
4. **Extract the steps in order.** Each step starts with a verb, does one thing, and names the tool and the exact screen, field, or template where it matters. Strip the storytelling, keep the decisions.
5. **Surface the hidden judgment.** Experts skip the parts they do without thinking. Look for words like "usually", "depends", "I just know", "unless". Turn each into an explicit rule or decision point ("If the order is over $500, get manager approval first").
6. **Add checks.** Where can this go wrong, and how does the operator confirm a step worked? Put quality checks at the step where the mistake happens, not at the end.
7. **List exceptions.** The known edge cases and what to do, plus a catch-all: "Anything not covered here: stop and ask <role>."
8. **Set the timing.** How long it should take, deadlines, and service levels ("respond within 4 business hours").
9. **Define one measure.** A number that tells the owner the process is healthy (turnaround time, error rate, count completed). This can feed `kpi-scorecard`.
10. **Read it as the new hire.** Remove jargon or define it. Any step that needs the expert's memory gets rewritten or flagged.

## Output

```markdown
# SOP: <Process name>

**Owner:** <role> · **Backup:** <role> · **Escalate to:** <role>
**Trigger:** <what starts it> · **Frequency:** <how often> · **Time to complete:** <estimate>
**Done when:** <observable finish line>
**Tools / access needed:** <systems, logins, templates>
**Last reviewed:** <date> · **Health metric:** <one number>

## Steps
1. <Verb> <thing> in <tool/location>.
   - Check: <how to confirm it worked>
2. If <condition>, <do X>. Otherwise <do Y>.

## Exceptions
| Situation | What to do |
|---|---|

## Common mistakes
- <mistake> → <how to avoid it>

## Open questions
- [CONFIRM: ...]
```

Keep it to one or two pages. If it runs longer, the process is probably two processes.

## Guardrails

- Do not invent steps, thresholds, or policies the source does not support. Mark them `[CONFIRM]` instead.
- Never paste passwords, API keys, or account numbers into an SOP. Reference where the credential lives (a password manager entry name), not the secret.
- Use roles, not people, so the doc survives turnover.
- Flag steps with legal, safety, financial, or compliance weight (refunds, payroll, licensed work, customer data) for the owner to confirm before the SOP is used.
- Prefer a checklist the operator will actually open over a beautiful document nobody reads.

## Handoff

Once processes are documented, use `ops-leak-audit` to find where they break down, `kpi-scorecard` to watch their health weekly, and `workflow-designer` if a step is repetitive enough to hand to an agent.
