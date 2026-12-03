---
name: launch-retro
description: Run a post-launch retrospective on a product or venture by comparing actual metrics (revenue, signups, activation, churn, CAC, ROAS) against the original revenue model and the kill criteria set before building, then recommend scale, iterate, park, or kill with a dated next checkpoint. Use at 30, 60, and 90 days after launch and quarterly after that, or when the user asks "is this working", "should we keep going", "scale or kill", "retro on <product>". Not for live incident reviews (use incident-postmortem) or pre-launch planning (use revenue-model).
license: MIT
metadata:
  title: Launch Retro
  summary: Compare actuals to the plan and your own kill criteria, then make the hard call, scale, iterate, park, or kill.
  category: venture-building
  tags: [metrics, retrospective, decision-making, portfolio]
  version: "1.0.0"
  author: Austin Christensen
  publisher: Christensen Equity
  related: [revenue-model, launch-checklist, ad-performance-review, kpi-scorecard, decision-memo]
---

# Launch Retro

Close the loop: launch, measure, then decide. This is the discipline that turns a portfolio of experiments into a profitable business instead of a collection of half-launched apps. The job is a real decision, not a morale boost.

## When to use

- At scheduled checkpoints: 30, 60, and 90 days after launch, then quarterly.
- When a monitoring signal trips a kill threshold early.
- When the user asks whether a product is working or worth more time and money.

## Inputs

- `ventures/<slug>/03-revenue.md`: the projections and the **kill criteria** set before building.
- Current numbers: revenue, paying customers, signups, activation, churn, ad spend, CAC, ROAS, total cost and time invested.
- Previous retros, if any.

## Workflow

1. **Gather actuals** for the period. Get numbers from the source systems (payments, analytics, ad platforms), not from memory.
2. **Compare to plan.** Put each metric next to the revenue-model projection. Note the variance and the most likely reason.
3. **Check the kill criteria literally.** For each criterion, state the threshold, the actual, and met or missed. No reinterpretation.
4. **Judge the riskiest assumption.** Has it proven true, false, or still unknown?
5. **Capture learnings.** What is working, what is not, and what surprised everyone.
6. **Recommend one of four outcomes:**
   - **Scale**: beating plan. Where to put more time or budget, and how much.
   - **Iterate**: promising but off plan. The one or two specific changes to test, and a new checkpoint date.
   - **Park**: not now. Preserve the asset, stop the spend, and set a trigger for revisiting.
   - **Kill**: criteria missed. Stop spending, write the post-mortem, and free the time. A clean kill is a win.
7. **Set the next checkpoint**: a date and the single metric that will decide it.

## Output

Append a dated section to `ventures/<slug>/16-retro.md`:

```markdown
## Retro: <YYYY-MM-DD> (day <N> after launch)

**Recommendation:** Scale | Iterate | Park | Kill

### Actuals vs plan
| Metric | Plan | Actual | Variance | Why |
|---|---|---|---|---|

### Kill criteria
| Criterion | Threshold | Actual | Met? |
|---|---|---|---|

### Riskiest assumption: true / false / unknown
### What we learned
### If kill: post-mortem (what we would do differently)
### Next checkpoint: <date>, deciding metric: <metric>
```

## Guardrails

- Honor the kill criteria set before launch. Moving the goalposts to avoid a kill is the exact failure this skill exists to prevent. If criteria genuinely need to change, say so explicitly and record why.
- Compare against the plan, not against last week. Week-over-week drift feels like progress without a baseline.
- Do not invent or estimate numbers that should come from a system. Mark missing data as missing.
- Recommend; the user decides. Scaling, pausing spend, and shutting down are the user's calls.

## Handoff

Record the decision where the venture is tracked. On "kill" or "park", stop ad spend (see `ad-performance-review`) and note the freed budget and time. Roll the headline into the next `weekly-review`.
