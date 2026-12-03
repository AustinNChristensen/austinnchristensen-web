---
name: new-venture-plan
description: Take a raw product idea through a full zero-to-plan pass in one run (ideation, market research, ICP, revenue model, first go/no-go gate, offer, name, brand, tech spec, ad targeting and copy angles) and synthesize everything into one launch plan with a second go/no-go recommendation. Use when the user says "new venture", "take this idea and build the plan", "zero to launch plan", "spin up <idea>", or wants the whole lifecycle mapped. It plans only; it does not build code, deploy, or spend money.
license: MIT
metadata:
  title: New Venture Plan
  summary: One idea in, one decision-ready launch plan out, chaining every planning stage with two go/no-go gates.
  category: venture-building
  tags: [startups, planning, orchestration, launch]
  version: "1.0.0"
  author: Austin Christensen
  publisher: Christensen Equity
  featured: true
  related: [product-ideation, market-research, define-icp, revenue-model, offer-design, tech-spec]
---

# New Venture Plan

One idea in, a complete and honest launch plan out. This skill orchestrates the planning stages in order, keeps each stage's artifact in one folder, and stops at two gates so nobody pours build time or ad money into something that failed the research or the math.

## The lifecycle

| # | Stage | Skill | Artifact in `ventures/<slug>/` |
|---|---|---|---|
| 0 | Idea | `product-ideation` | `00-idea.md` |
| 1 | Market research | `market-research` | `01-research.md` |
| 2 | Ideal customer | `define-icp` | `02-icp.md` |
| 3 | Revenue model and kill criteria | `revenue-model` | `03-revenue.md` |
| Gate 1 | **Go / no-go #1** | this skill | `venture.md` |
| 4 | Offer | `offer-design` | `04-offer.md` |
| 5 | Name | `company-namer` | `05-name.md` |
| 6 | Brand | `brand-spec` | `06-brand.md` |
| 7 | Tech spec | `tech-spec` | `07-techspec.md` |
| 9 | Ad targeting | `ad-targeting` | `09-ad-targeting.md` |
| 10 | Ad copy | `ad-copy` | `10-ad-copy.md` |
| Gate 2 | **Go / no-go #2** | this skill | `launch-plan.md` |
| 8 | Build | `coding-agent-handoff` | (after approval) |
| 12 | Launch | `launch-checklist` | `12-launch.md` |
| 13 to 15 | Ads and monitoring | `ad-campaign-launch`, `app-health-check`, `ad-performance-review` | |
| 16 | Retro | `launch-retro` | `16-retro.md` |

This run covers stages 0 through 10. Build, launch, and spend happen only after gate 2.

## Workflow

1. **Set up the folder.** Create `ventures/<slug>/venture.md` with the stage table above, a status per stage (todo, in progress, done), and an empty gate log. Ask the user for their success target (for example a monthly revenue figure) if it is not given.
2. **Run stages 0 to 3 in order.** Each stage reads the earlier artifacts. Do not re-derive what an earlier stage already decided.
3. **Hold gate 1.** Summarize the idea, market evidence, ICP, revenue math, and kill criteria. Recommend build, park, or pass, and **pause for the user's decision**. If the user asked for a full draft regardless, continue but put the gate verdict at the top of the plan.
4. **Run stages 4 to 10** on a "go". For creative, default to a written creative brief rather than generating paid images unless the user asks.
5. **Write `launch-plan.md`** (format below).
6. **Hold gate 2.** Recommend whether to approve the build and what launch and ad budget to set. Update the gate log with the decision and date.

## Output: launch-plan.md

```markdown
# <Venture>: launch plan

**TL;DR:** what it is, for whom, path to the target, gate recommendation.

## Gate 1 verdict
## The idea and riskiest assumption (+ its test)
## Market and ICP (who, why now, who not)
## Path to revenue (model, price, unit economics, customers needed, kill criteria)
## Offer
## Name and domain status
## Brand (positioning, voice, visual direction)
## MVP tech plan (scope, cut list, milestones, work breakdown)
## Go-to-market (targeting, lead copy angles, creative direction)
## Gate 2: what approval unlocks, and the proposed budget
## Next actions on "go"
```

## Guardrails

- **Plan, do not build or spend.** No code, deploys, domain purchases, or ad spend in this run.
- **Respect gate 1.** A weak revenue model should end the run with "pass" or "park". A cheap no is the point.
- **Keep state on disk.** Update `venture.md` after every stage so work survives across sessions and agents.
- **Be honest, not promotional.** Surface risks and assumptions clearly; this is a decision tool.
- **Mind the cost.** Scope research to the decision, and do not run paid generation or tools without approval.

## Handoff

On a gate-2 "go": hand the tech-spec work breakdown to builders through `agent-task-brief` and `coding-agent-handoff`, then `launch-checklist`, monitoring, and a scheduled `launch-retro`.
