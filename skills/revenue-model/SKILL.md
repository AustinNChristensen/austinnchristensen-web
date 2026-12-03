---
name: revenue-model
description: Estimate a venture's revenue potential and choose a pricing model, covering bottom-up market sizing, price points and tiers, unit economics (CAC, LTV, payback), the customer count needed to hit the user's target, bear/base/bull scenarios, and explicit kill criteria. Use when the user asks "is this worth building", "how big can this get", "what should we charge", "business case", "unit economics", or when a venture reaches its first go/no-go gate. Not for designing the offer itself (use offer-design) or post-launch actuals (use launch-retro).
license: MIT
metadata:
  title: Revenue Model
  summary: Honest math on whether an idea can reach your revenue target, with pricing, unit economics, scenarios, and kill criteria set up front.
  category: venture-building
  tags: [pricing, unit-economics, market-sizing, finance]
  version: "1.0.0"
  author: Austin Christensen
  publisher: Christensen Equity
  related: [define-icp, market-research, offer-design, launch-retro]
---

# Revenue Model

Answer one question honestly: **can this plausibly reach the user's revenue target, and what would have to be true?** This is the math behind the first go/no-go decision. Do not flatter it.

## When to use

- A venture has research and an ICP and needs a business case before anyone builds.
- The user is choosing a pricing model or price point.
- The user wants to know how many customers a goal actually requires.

## Inputs

- `00-idea.md`, `01-research.md`, and `02-icp.md` if present.
- **The target.** Ask the user what success means: replacement income, a specific monthly recurring revenue figure, or an exit size. Everything below is measured against it.

## Workflow

1. **Size the market bottom-up.** Number of ICP buyers you can reasonably identify, times a realistic capture rate, times price. Show each assumption. Add a top-down figure only as a sanity check, and only with a source.
2. **Choose a pricing model.** Subscription, usage-based, one-time, freemium, services plus software, or a hybrid. Explain why it fits how the ICP already buys. Propose price points and tiers, anchored to the value delivered (see `offer-design`), not to the cost to build.
3. **Work the unit economics:**
   - Average revenue per customer and gross margin.
   - **CAC** (customer acquisition cost), estimated from the ICP's reachability: organic, content, outbound, or paid.
   - **Churn** assumption and the expected customer lifetime.
   - **LTV** = average revenue per customer × gross margin × expected lifetime.
   - **LTV:CAC** and **payback period**. Flag LTV:CAC below about 3 or payback longer than about 12 months for subscription businesses.
4. **Count the customers.** At the proposed price, how many paying customers reach the target? Is that a believable share of the bottom-up market, and over what time horizon?
5. **Run scenarios.** Bear, base, and bull, each driven by the one or two levers that matter most (usually conversion rate, price, or churn).
6. **Set kill criteria.** A concrete, dated threshold below which the venture is not worth continuing, for example "fewer than 20 paying customers 90 days after launch". These are checked later by `launch-retro`.
7. **Recommend.** Build, park, or pass, and the two or three assumptions that matter most.

## Output

Write to `ventures/<slug>/03-revenue.md`:

```markdown
# <Venture>: revenue model

**Target:** <user's goal>  ·  **Recommendation:** Build | Park | Pass

## Bottom-up market
## Pricing model and tiers
## Unit economics
| Metric | Value | Assumption |
|---|---|---|
## Customers needed for target
## Scenarios (bear / base / bull)
## Kill criteria
## Assumptions that matter most
```

## Guardrails

- Bottom-up over top-down. "1% of a huge market" is not a plan.
- State every assumption and mark the few that drive the answer.
- Do not invent benchmarks. If you cite a typical churn or conversion rate, give a source or label it as an assumption to test.
- Be the skeptic. The output is a decision tool, not a pitch deck.
- Kill criteria must be measurable and dated. Vague criteria get quietly ignored.

## Handoff

Record the kill criteria where the venture is tracked, then hold the **first go/no-go gate** with the user. Only a "go" should unlock offer design, naming, branding, and the tech spec. See `new-venture-plan` for the full sequence.
