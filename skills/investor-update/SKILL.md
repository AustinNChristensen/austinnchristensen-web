---
name: investor-update
description: Draft a short, honest monthly or quarterly update for investors, partners, lenders, or a board, with highlights, lowlights, metrics against plan, and specific asks. Use when the user says "investor update", "monthly update", "write the partner letter", "quarterly report to investors", "update for my lender", or shares numbers and notes and wants them turned into an update. Not for fundraising pitch decks or marketing newsletters (use newsletter-issue), and not for internal weekly status (use weekly-review).
license: MIT
metadata:
  title: Investor Update
  summary: A short, honest investor or partner update with metrics against plan, highlights, lowlights, and specific asks.
  category: operations
  tags: [investors, reporting, updates, metrics, communication]
  version: "1.0.0"
  author: Austin Christensen
  publisher: Christensen Equity
  related: [kpi-scorecard, weekly-review, decision-memo, launch-retro]
---

# Investor Update

Investors forgive bad months. They do not forgive surprises. A consistent, short update that reports bad news as plainly as good news builds the trust that makes the next raise, loan, or hard conversation easy. This skill turns numbers and notes into that update.

## When to use

- A regular update is due to investors, partners, a lender, or a board.
- The user has metrics and scattered notes and wants a clean draft.
- Something went wrong and the user needs to communicate it well.

## Inputs

- Metrics for the period and the plan or prior period to compare against (revenue, gross margin, cash, burn or cash flow, runway, customers, plus the few metrics that matter for this business).
- Notes on what happened: wins, losses, hires, launches, problems.
- Optional: the previous update (to keep format and follow up on last period's asks and promises), and the audience.

If the plan numbers are missing, compare to the prior period and say so.

## Workflow

1. **Lead with the one-line summary.** How the period went in a sentence a busy reader can stop after. "Revenue grew 8% but we missed plan on new customers; cash runway is 14 months."
2. **Lay out the metrics table**: metric, this period, plan, prior period, variance. Use the same metrics every time so readers can track trends. Do not swap a bad metric for a flattering one.
3. **Explain the variances that matter.** For any metric more than about 10% off plan, one line on why and what is being done.
4. **Highlights**: three to five, concrete and measurable. "Signed two contracts worth $40k ARR", not "great momentum".
5. **Lowlights**: two or three, stated plainly with the response. Never empty. A list with no lowlights reads as hiding something.
6. **Close the loop on last update.** What was promised or asked for last time, and what happened.
7. **Asks**: specific and easy to act on. "Intro to a CFO at a 50-person HVAC company", "feedback on pricing page by Friday". Two or three at most.
8. **Look ahead**: the top priorities for next period and the number that will show if they worked.
9. **Cut.** Aim for something readable in under three minutes. Move detail to an appendix or link.

## Output

```markdown
Subject: <Company> <Month/Quarter> update: <one-line headline>

**TL;DR:** <one or two sentences>

| Metric | This period | Plan | Last period | Var. vs plan |
|---|---|---|---|---|
| Revenue | | | | |
| Cash on hand | | | | |
| Runway (months) | | | | |

**Highlights**
- ...

**Lowlights**
- ... → what we are doing about it

**Last update's asks and promises**
- ...

**Asks**
1. ...

**Next period focus**
- ...
```

## Guardrails

- Never fabricate, round up, or cherry-pick numbers. If a number is preliminary or unaudited, label it.
- Bad news goes in the update it happened in, not the next one.
- Do not include forward-looking promises the user has not agreed to. Flag projections as projections.
- Keep confidential details (customer names, employee issues, deal terms) out unless the user confirms the audience is cleared to see them.
- For lender or regulated-investor reporting, note that required covenant or compliance reporting may have its own format and should be checked with the user's accountant or counsel.

## Handoff

Use `kpi-scorecard` to keep the metric set consistent month to month, and `decision-memo` when an update needs to explain a major strategic change.
