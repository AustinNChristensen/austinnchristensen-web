---
name: product-ideation
description: Capture a raw product or business idea and pressure-test it into a one-page, decision-ready brief with a pursue / park / pass call. Use when the user says "I have an idea", "what if we built", "is this worth pursuing", "gut-check this idea", or pastes a half-formed concept. This is the first, cheapest stage of evaluating a venture; it does not do full market research (use market-research) or revenue math (use revenue-model).
license: MIT
metadata:
  title: Product Ideation
  summary: Turn a raw idea into a one-page brief with the riskiest assumption named and a pursue, park, or pass call.
  category: venture-building
  tags: [ideas, validation, startups, strategy]
  version: "1.0.0"
  author: Austin Christensen
  publisher: Christensen Equity
  related: [market-research, define-icp, revenue-model, new-venture-plan]
---

# Product Ideation

Turn "I had a thought" into a brief sharp enough to decide on. The job is honesty, not hype. Most ideas should die here, cheaply, before anyone writes code or buys a domain.

## When to use

- The user describes a new product, service, or business idea and wants a reaction.
- The user asks whether an idea is worth pursuing, or which of several ideas to chase.
- A venture folder needs its first artifact before research begins.

## Inputs

- The idea, in whatever form the user gives it.
- Optional: who the user is (skills, audience, assets, time and money available). Ask once if it changes the verdict; otherwise state your assumption and move on.

## Workflow

1. **Restate the problem in one sentence.** Who feels the pain, how often, and how badly. If you can only describe a solution, say so. A clever solution to a non-problem is a pass.
2. **Name who hurts.** A rough buyer, not "everyone". It gets sharpened later in `define-icp`.
3. **Ask "why now?"** What changed (technology, behavior, regulation, cost) that makes this viable today and not five years ago.
4. **Sketch the smallest solution.** The least you could build or sell that solves the core pain. No feature lists.
5. **Find the unfair advantage.** Why this builder can win: distribution, expertise, speed, an existing audience or asset. "None" is a legitimate and important answer.
6. **Name the riskiest assumption.** The one belief that kills the idea if false, plus the cheapest test for it (a landing page, ten customer calls, a concierge version, a pre-sale).
7. **Glance at the competition.** Three to five existing options, including "do nothing" and spreadsheets, and how this differs. Keep it quick; `market-research` does the full scan.
8. **Check scale fit.** Could this plausibly reach the size the user cares about (a side income, a $1M ARR business, a venture-scale outcome)? If the ceiling is low, say so plainly.
9. **Score it** with ICE, 1 to 10 each:
   - **Impact**: how big is the win if it works?
   - **Confidence**: how much evidence is there that the problem is real and people will pay?
   - **Ease**: how fast can a testable version exist?
10. **Make the call**: pursue, park, or pass, with a one-line reason.

## Output

Write the brief to `ventures/<slug>/00-idea.md` if the user keeps a ventures folder, otherwise return it in chat:

```markdown
# <Idea name>: idea brief

**Verdict:** Pursue | Park | Pass. <one-line reason>
**ICE:** Impact 7 · Confidence 4 · Ease 8 (avg 6.3)

## Problem
## Who hurts
## Why now
## Smallest solution
## Unfair advantage
## Riskiest assumption and cheapest test
## Alternatives today
## Scale fit
```

## Guardrails

- Lead with the problem, not the solution.
- Do not inflate the market or wave away the riskiest assumption. A cheap "no" beats an expensive "maybe".
- Label guesses as guesses. Facts about competitors or markets need a source, or they are hypotheses for `market-research` to check.
- Parking or passing is a successful outcome. Record why, so the idea can be revisited if the "why now" changes.

## Handoff

On "pursue", run `market-research` to validate demand and competition, then `define-icp` and `revenue-model`. To run the whole planning pass in one go, use `new-venture-plan`.
