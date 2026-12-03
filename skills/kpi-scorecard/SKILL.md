---
name: kpi-scorecard
description: Design a weekly business scorecard of 5 to 15 measurables, each with one owner, a goal, a data source, and red/yellow/green thresholds, then help review it each week. Use when the user asks "what should I track", "build a scorecard", "set up KPIs", "dashboard for my business", "weekly metrics", or shares a scorecard and wants it reviewed or filled in. Works for owner-led businesses, small teams, and portfolio companies. Not for building the dashboard software itself, and not for one-off analysis of a single metric.
license: MIT
metadata:
  title: KPI Scorecard
  summary: A weekly scorecard of 5 to 15 measurables with owners, goals, and red, yellow, green thresholds that show trouble before the P&L does.
  category: operations
  tags: [kpis, metrics, scorecard, management, operations]
  version: "1.0.0"
  author: Austin Christensen
  publisher: Christensen Equity
  related: [ops-leak-audit, investor-update, weekly-review, sop-writer]
---

# KPI Scorecard

The monthly P&L tells you what already happened. A weekly scorecard of leading numbers tells you what is about to happen, early enough to act. This skill picks the few numbers that matter, gives each an owner and a threshold, and makes the weekly review take ten minutes.

## When to use

- The user runs a business or team without a regular set of numbers.
- An existing dashboard has 60 metrics and nobody acts on it.
- The user acquired or invested in a business and wants a consistent view across companies.

## Inputs

- What the business does and how it makes money (the steps from lead to cash).
- Team roles, so every number has an owner.
- What data exists and where (CRM, accounting, scheduling, payments, ads, support tools).
- Optional: current goals or plan, and any metrics already tracked.

## Workflow

1. **Map the money path.** Write the stages from attention to cash for this business (for a service business: leads → booked appointments → quotes → jobs won → jobs completed → invoiced → collected). Most good measurables sit at a stage boundary.
2. **Draft candidates** across the business: demand (leads, inbound calls), conversion (close rate, quote turnaround), delivery (jobs completed, on-time rate, callbacks or rework), cash (collections, AR over 30 days, cash on hand), customers (reviews, churn, NPS), and capacity (utilization, backlog in weeks).
3. **Cut to 5–15.** Keep a number only if it is weekly, controllable by someone, and would change a decision. Prefer leading indicators over lagging ones. Revenue can stay; it should not be alone.
4. **Define each precisely.** Exact formula, data source, when it is pulled, and the time window. "Close rate = jobs won ÷ quotes sent, by quote date, trailing 4 weeks" leaves no room for argument.
5. **Assign one owner per number.** A person (role) who reports it and explains misses. Shared ownership is no ownership.
6. **Set goals and thresholds.** Green at or beyond goal, yellow within a tolerance band, red beyond it. Base goals on the user's plan or recent history; if no history exists, mark the goal "provisional" and set it after four weeks of data.
7. **Choose the cadence and format.** Same day each week, 13 weeks of history visible so trends show, reds discussed first.
8. **Run the review** when the user shares a week's numbers: list the reds and yellows, for each ask "is this a blip or a trend?", and turn real problems into an owner + action + due date. Greens need no discussion.
9. **Revisit quarterly.** Drop numbers that never drive action; add ones the business has outgrown its need for.

## Output

```markdown
# Weekly scorecard: <Business>

| # | Measurable | Owner | Definition / source | Goal | Green | Yellow | Red |
|---|---|---|---|---|---|---|---|
| 1 | New leads | Sales lead | Count of new inquiries in CRM, Mon–Sun | 40 | ≥40 | 30–39 | <30 |
| 2 | Quote turnaround | Estimator | Median hours from visit to quote sent | 24h | ≤24h | 25–48h | >48h |

## Review: week of <date>
**Reds:** ... → owner, action, due date
**Yellows to watch:** ...
**Trend notes:** ...
```

Provide the table so it can go straight into a spreadsheet.

## Guardrails

- Do not invent baselines or industry benchmarks. Thresholds come from the user's plan, their history, or are marked provisional.
- Every measurable needs a real data source. If the data does not exist yet, say what it would take to capture it, and keep the number off the scorecard until it does.
- Avoid metrics that reward gaming (counting calls made instead of appointments booked) unless paired with a quality check.
- The scorecard is for finding problems, not blaming people. Frame reds as questions to solve.

## Handoff

When a red points at a broken process, use `ops-leak-audit` to find the leak and `sop-writer` to fix the process. Monthly roll-ups of the same numbers feed `investor-update`.
