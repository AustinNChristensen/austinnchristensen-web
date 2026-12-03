---
name: ad-performance-review
description: Review paid ad performance (spend, CPM, CPC, CTR, conversions, CAC, ROAS) by campaign, ad set, and ad; flag winners to scale, losers to pause, and any overspend; and recommend the next test. Use when the user asks "how are the ads doing", "what's our CAC/ROAS", "which ad is winning", "should we scale", or on a scheduled daily or weekly check. Recommends budget changes but never makes them without approval. Does not build campaigns (ad-campaign-launch).
license: MIT
metadata:
  title: Ad Performance Review
  summary: Read your ad metrics against target CAC, name what to scale, pause, or rewrite, and catch overspend before it burns budget.
  category: marketing-growth
  tags: [ads, analytics, cac, roas, paid-media]
  version: "1.0.0"
  author: Austin Christensen
  publisher: Christensen Equity
  related: [ad-campaign-launch, ad-copy, revenue-model, kpi-scorecard, launch-retro]
---

# Ad Performance Review

Ads are a tap left running. This skill reads the numbers on a schedule and turns them into decisions: scale, hold, cut, or rewrite. It recommends; the user approves anything that changes spend.

## When to use

- Daily for the first week of a new campaign, then weekly.
- Whenever the user asks how ads are doing.
- When spend jumps or conversions drop.

## Inputs

- Platform reporting (API, export, or screenshots) for the period: spend, impressions, clicks, conversions, conversion value.
- Analytics or backend data for the same period, to cross-check conversions by UTM.
- Targets: the daily cap and the target CAC or ROAS. If none exist, derive a break-even CAC from `revenue-model` (gross margin times expected customer lifetime value), and say that's what you did.
- The previous review, for trend.

## Workflow

1. **Pull the numbers** per campaign, ad set, and ad for the window (yesterday and last 7 days at minimum).
2. **Compute the core metrics**: spend vs cap, CPM, CTR, CPC, conversion rate, CAC (spend divided by conversions), ROAS (revenue divided by spend). Show the formula for anything derived.
3. **Reconcile** platform conversions against your own analytics. Platforms over-count with view-through and modeled conversions; note the gap rather than picking whichever number looks better.
4. **Check significance before judging.** A common rule: don't call an ad set a loser until it has spent at least one to two times the target CAC with no conversion, or collected enough conversions to compare. One noisy day is not a trend.
5. **Diagnose by funnel step**:
   - Low CTR: the hook or creative isn't stopping the scroll, or the audience is wrong.
   - Good CTR, low conversion rate: the landing page or the offer, not the ad. Check `landing-page-copy`.
   - Rising CPM with falling CTR: creative fatigue. Rotate in new angles.
6. **Decide per ad set**: scale (beating target with enough data; suggest a 20–30% budget increase, not a doubling), hold, pause, or rewrite.
7. **Alarm conditions**, raised immediately: spend over the cap, CAC more than double target after meaningful spend, tracking broken (spend with zero recorded conversions where conversions used to appear), or a disapproved ad.
8. **Name the next test**: one variable, one hypothesis.

## Output

Append a dated entry, newest first, to `ventures/<slug>/15-ad-performance.md` (or return in chat):

```markdown
## <YYYY-MM-DD>: <one-line headline>
Spend $X of $Y cap · CAC $A (target $B) · ROAS C
| Ad set | Spend | CTR | Conv | CAC | Call |
Alarms: none | <alarm>
Recommend: <scale/pause/rewrite with reason>, awaiting approval
Next test: <variable, hypothesis>
```

## Guardrails

- Recommend, don't act. Budget increases, new spend, and pausing whole campaigns need the user's approval.
- Never report a metric you didn't compute from real data. If an export is missing, say what's missing.
- Compare against the target and the plan, not only against last week.
- Stay quiet when nothing changed. A routine check with no decision should be one line, not a report.
- Treat customer-level data in exports as private. Report aggregates.

## Handoff

Rewrites go to `ad-copy`. Landing-page problems go to `landing-page-copy`. Chronic misses against kill criteria feed `launch-retro`.
