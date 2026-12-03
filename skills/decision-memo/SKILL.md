---
name: decision-memo
description: "Write a one-page decision memo that frames a choice so the user or their team can make it well: context, the decision to be made, options including doing nothing, the criteria that matter, a scored comparison, a clear recommendation, how reversible it is, and what evidence would change the call. Use when the user says \"help me decide\", \"should we do X or Y\", \"write up this decision\", \"make the case for\", or needs to get sign-off from a partner, investor, or team. Not for open-ended research (use market-research) or for decisions already made that just need announcing."
license: MIT
metadata:
  title: Decision Memo
  summary: Frame a choice on one page with options, criteria, a recommendation, reversibility, and what would change your mind.
  category: productivity
  tags: [decisions, writing, strategy, planning]
  version: "1.0.0"
  author: Austin Christensen
  publisher: Christensen Equity
  related: [vendor-evaluation, acquisition-screen, meeting-to-actions, investor-update]
---

# Decision Memo

A good decision memo makes the choice easy to make and easy to revisit. It names the real question, compares honest options against criteria agreed up front, recommends one, and says what would prove it wrong.

## When to use

- The user is torn between options and wants a structured recommendation.
- A decision needs sign-off from someone else and the reasoning should be written down.
- The user wants a record of why a choice was made, to revisit later.

## Inputs

- The decision and its deadline.
- Who decides, and who is affected.
- Known options, constraints (money, time, people), and any facts or data available.

## Workflow

1. **State the decision as a question** with a deadline: "Do we hire a contractor or a full-time engineer for the Q3 build, decided by June 1?" If the question is vague, sharpen it before going further.
2. **Write the context** in three to five sentences: what is happening, why it needs deciding now, and the cost of not deciding.
3. **List the options.** Two to four, always including "do nothing" or "wait" as a real option with its own consequences. Merge options that differ only cosmetically.
4. **Agree the criteria before scoring.** Three to six things that actually matter (cost, speed, risk, reversibility, strategic fit, effort), with a weight for each. Criteria chosen after the scoring are rationalization.
5. **Score each option** against each criterion, 1 to 5, with a one-line reason per score. Mark scores based on assumptions rather than evidence.
6. **Classify reversibility.** A two-way door (cheap to undo) deserves speed; a one-way door (expensive or impossible to undo) deserves more evidence. Say which this is and adjust how much certainty the recommendation needs.
7. **Recommend one option** and give the reasoning in a short paragraph. If the scores and your recommendation disagree, explain why; the table is an aid, not the decision.
8. **Name what would change the call**: the specific evidence or event that would flip the recommendation, and a date to revisit if relevant.
9. **List the next steps** if the recommendation is accepted, each with an owner.

## Output

```markdown
# Decision: <question>
**Decide by:** <date> · **Decider:** <name/role> · **Reversibility:** two-way | one-way door

## Recommendation
<option>, because <one or two sentences>.

## Context
## Options
1. <option A>
2. <option B>
3. Do nothing / wait

## Criteria and scores
| Criterion (weight) | A | B | Do nothing |
|---|---|---|---|
| Cost (30%) | 4: <reason> | 2: <reason> | 5: <reason> |
| Weighted total | 3.8 | 3.1 | 2.4 |

## Risks of the recommended option
## What would change our mind
## Next steps if approved
```

Keep it to one page. Supporting data goes in an appendix or a link.

## Guardrails

- Present options fairly, including the ones you do not recommend. A memo that strawmans the alternatives will not survive a skeptical reader.
- Separate facts from assumptions, and cite sources for facts that matter.
- The user or the named decider makes the call. The memo recommends; it does not decide or act.
- Do not hide uncertainty. If the evidence is thin, say so and suggest the cheapest way to get more before a one-way-door decision.
