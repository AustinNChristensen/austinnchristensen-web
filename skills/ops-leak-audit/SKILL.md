---
name: ops-leak-audit
description: Audit an owner-led service business (trades, home services, restoration, contractors, agencies, clinics) by tracing the path from lead to quote to job to invoice to payment, and find where money and time leak, ranked by estimated dollar impact with the single fix to do first. Use when the user says "where are we losing money", "audit our operations", "why is cash tight", "we're busy but not profitable", "find the leaks", or is evaluating a business they run, advise, or might buy. Works from interviews, exports, and spot checks. Not a financial audit or accounting review, and not for software product funnels (use ad-performance-review or app-health-check).
license: MIT
metadata:
  title: Ops Leak Audit
  summary: Trace lead to cash in a service business, find where money and time leak, rank leaks by dollar impact, and name the one fix to do first.
  category: operations
  tags: [operations, service-business, cash-flow, process, audit]
  version: "1.0.0"
  author: Austin Christensen
  publisher: Christensen Equity
  related: [kpi-scorecard, sop-writer, acquisition-screen, workflow-designer]
---

# Ops Leak Audit

Busy service businesses rarely lose money in one dramatic place. They lose it in small, constant leaks: a lead that waited four hours for a callback and booked someone else, a quote nobody followed up on, a change order done and never billed, an invoice that sat 70 days. This skill walks the path from lead to cash, sizes each leak in dollars, and picks the one fix worth doing first.

## When to use

- An owner says they are busy but cash is tight or margins are thin.
- The user advises, operates, or is considering buying a service business and wants to find upside.
- Before buying software: confirm which problem actually costs the most.

## Inputs

Gather what is available; the audit works with partial data and says where it is guessing.

- Average job value, gross margin, and monthly volume (leads, quotes, jobs).
- How leads arrive (phone, web form, referrals, marketplaces) and who answers them.
- Exports if available: CRM or lead log, quotes, scheduling, invoices, AR aging.
- A short owner interview. Useful questions: "What happens when the phone rings and nobody picks up?", "Who follows up on quotes, and when?", "How does extra work on a job get billed?", "What is the oldest unpaid invoice?"

## Workflow

1. **Map the path.** Write the actual stages with who owns each and what tool or habit moves work forward: lead → first response → appointment or estimate → quote sent → follow-up → won → scheduled → completed → invoiced → paid. Note every handoff; leaks cluster at handoffs.
2. **Check each stage for the common leaks:**
   - **Speed to lead:** missed calls with no callback, after-hours calls to voicemail, web forms answered the next day.
   - **Quote follow-up:** quotes sent once and never chased; no record of why lost.
   - **Quote turnaround:** days between site visit and quote.
   - **Scheduling:** no-shows, unconfirmed appointments, wasted drive time, idle crews.
   - **Unbilled work:** change orders, extra materials, and add-ons done but not invoiced; jobs completed but not invoiced for days.
   - **Collections:** AR over 30/60/90 days, no reminder process, deposits not taken.
   - **Rework and callbacks:** jobs redone for free.
   - **Owner bottleneck:** steps that wait on the owner (approvals, pricing, scheduling decisions).
3. **Spot-check with evidence.** Pull a sample: the last 20 leads and their response times, the last 20 quotes and their outcomes, 10 completed jobs against their invoices, the AR aging report. A small honest sample beats a confident guess. If a test call or form submission is appropriate and the owner agrees, time the response.
4. **Size each leak in dollars per month** with the formula shown: e.g. *missed calls per month × share that would have booked × close rate × average job value × gross margin*. Use the business's own numbers; where an input is assumed, label it and give a range.
5. **Rank** leaks by monthly dollar impact, then adjust for effort and confidence. A large leak with a cheap fix wins.
6. **Choose the first fix.** One change, owned by one person, testable in two to four weeks (a callback rule with a named owner, a quote follow-up cadence, invoicing on job completion, a deposit policy). Define the metric that proves it worked.
7. **List the next two fixes** and what would need to be true to start them.

## Output

```markdown
# Ops leak audit: <Business>

**Biggest leak:** <name>, about $X–$Y per month (<confidence>)
**Fix first:** <one change> · Owner: <role> · Measure: <metric> · Check on: <date>

## Lead-to-cash map
<stages, owners, tools, handoffs>

## Leaks ranked
| # | Leak | Evidence | Monthly impact (range) | Formula and assumptions | Fix | Effort | Confidence |
|---|---|---|---|---|---|---|---|

## Spot-check results
## Next two fixes
## Data gaps (what to capture going forward)
```

## Guardrails

- Every dollar figure shows its formula and labels assumptions. Never present an estimate as a measured loss.
- Do not use industry averages as if they describe this business. If a benchmark is mentioned at all, label it as a rough outside reference.
- Test calls, form submissions, or contacting customers happen only with the owner's permission.
- Handle customer and financial data carefully; work from exports the owner provides and do not share them outside the engagement.
- Recommend process fixes before software. Suggest a tool only when the process is clear and the tool removes a step.
- Accounting or tax issues found along the way (misclassified revenue, sales tax gaps) go to the owner's accountant.

## Handoff

Write the chosen fix as a procedure with `sop-writer`, track its metric weekly with `kpi-scorecard`, and use `workflow-designer` if a step (like follow-up reminders) is a good fit for automation. In an acquisition, these leaks become the value-creation plan alongside `acquisition-screen`.
