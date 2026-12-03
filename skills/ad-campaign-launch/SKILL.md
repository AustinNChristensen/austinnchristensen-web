---
name: ad-campaign-launch
description: Stand up a paid campaign on Meta or Google from an approved targeting plan, copy, and creative, with tracking verified, everything created paused, and a written daily cap the user approves before any money is spent. Use when the user says "launch the ads", "set up the campaign", "turn on Meta/Google ads", or "start advertising". Covers structure, tracking, UTMs, and the approval gate. Does not write copy (ad-copy) or pick audiences (ad-targeting), and never spends without explicit approval.
license: MIT
metadata:
  title: Ad Campaign Launch
  summary: Build a Meta or Google campaign paused, with tracking verified and a written budget cap, and only go live on explicit approval.
  category: marketing-growth
  tags: [ads, paid-media, campaigns, tracking]
  version: "1.0.0"
  author: Austin Christensen
  publisher: Christensen Equity
  related: [ad-targeting, ad-copy, ad-performance-review, launch-checklist, secrets-hygiene]
---

# Ad Campaign Launch

Turn targeting, copy, and creative into a live campaign without wasting the first week of budget. Ads spend real money, so this skill is built around two gates: tracking must work before spend, and the user must approve the budget in writing.

## When to use

- The targeting plan, copy, and creative are approved and the product or landing page is live.
- The user wants to relaunch or restructure a campaign.

## Inputs

- Targeting plan (`ad-targeting`), approved copy (`ad-copy`), approved creative.
- Destination URL, already live and passing `launch-checklist`.
- Daily cap and total test budget, from the user.
- Platform access. Ad account IDs and API tokens come from the user's secret manager or environment variables. Never ask the user to paste a token into chat and never write one into a file in the repo; see `secrets-hygiene`.

## Workflow

1. **Access check.** Confirm you can reach the right ad account for the right business. If credentials are missing, tell the user exactly which ones and where to create them, and stop. If the user runs several businesses, double-check the account ID; launching on the wrong account is an expensive mistake.
2. **Tracking first.**
   - Pixel or conversion tag installed on the destination and firing on the conversion event (signup, purchase, lead). Verify with the platform's test tool or a real test conversion.
   - Conversion events configured in the ad account and mapped to the campaign objective.
   - UTM convention set, for example `utm_source=meta&utm_medium=paid&utm_campaign=<campaign>&utm_content=<segment>-<angle>`, so analytics can attribute signups.
3. **Structure.**
   - Objective that matches the funnel stage: conversions or leads for warm and hot, traffic or awareness only when there is a reason.
   - One ad set (Meta) or ad group (Google) per segment and angle, so results are readable.
   - Two or three ads per set, not ten. Too many variants starve each other of data.
   - Exclusions from the targeting plan applied to every set.
4. **Budget.** Apply the user's daily cap. Prefer a campaign-level cap so no set can overspend. Set an end date or a total spend limit for the test.
5. **Create everything paused.** Double-check spelling, links, UTMs, and that each ad lands on the intended page.
6. **Show the user a launch summary**: account, objective, sets, audiences, ads, daily cap, total budget, end date, tracking status. Ask for explicit approval.
7. **Go live only on a clear yes.** Record what launched and when.
8. **First-day check.** A few hours after launch, confirm delivery started, spend is within cap, and conversions are being recorded. Fix tracking before more money goes out.

## Output

Write `ventures/<slug>/13-ads.md` (or return in chat):

```markdown
# <Campaign>: launch record
Account · Objective · Status (paused/live) · Launched at
Daily cap · Total test budget · End date
| Ad set | Audience | Ads | UTM content |
Tracking: pixel ✅ · conversion event ✅ · UTMs ✅
Approval: <who, when, exact words>
```

## Guardrails

- No spend without explicit, written approval of the daily cap and total budget. "Sounds good" to a draft is not approval to go live.
- Everything is created paused. Never auto-scale a budget.
- Credentials stay in the secret manager or environment, never in chat, commits, or skill files.
- Tracking must be verified before launch. Spending blind wastes the test.
- Follow platform ad policies and the brand's guardrails. A rejected or banned account costs more than a delayed launch.
- One variable per ad set, so the results mean something.

## Handoff

Run `ad-performance-review` daily for the first week, then on a regular cadence. It decides what to scale, cut, or rewrite.
