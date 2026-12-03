---
name: offer-design
description: Design an irresistible offer using the value equation, covering dream outcome, perceived likelihood of success, time to result, effort and sacrifice, a value stack priced well above the ask, guarantees, bonuses, and scarcity or urgency that is honest. Use when the user asks "design the offer", "how do we package this", "should I charge more", "add a guarantee", "why isn't this converting", or when a venture reaches its offer stage. Not for raw market sizing (use revenue-model) or writing the ads themselves (use ad-copy).
license: MIT
metadata:
  title: Offer Design
  summary: Package a product so saying no feels foolish, using the value equation, a value stack, guarantees, and honest urgency.
  category: venture-building
  tags: [offers, pricing, conversion, value-equation]
  version: "1.0.0"
  author: Austin Christensen
  publisher: Christensen Equity
  related: [revenue-model, define-icp, ad-copy, landing-page-copy]
---

# Offer Design

A good product with a weak offer loses to a decent product with a great one. This skill packages what the user sells so the value is obvious, the risk feels low, and the price looks small next to what the buyer gets.

The framework is the "value equation" and "Grand Slam Offer" popularized by Alex Hormozi in *$100M Offers*, described here in our own words.

## The value equation

```
Value = (Dream outcome × Perceived likelihood of achievement)
        ÷ (Time delay × Effort and sacrifice)
```

Raise the top, shrink the bottom. Every element of the offer should move at least one of these four levers.

## When to use

- A venture has an ICP and a revenue model and needs its offer before branding and copy.
- An existing product converts poorly and the user suspects packaging, not the product.
- The user is deciding on price, tiers, guarantees, or a launch promotion.

## Inputs

- `ventures/<slug>/02-icp.md` (pains, dream outcome, buying trigger) and `03-revenue.md` (price range), if present.
- What the product actually does today. Do not design an offer around features that do not exist.

## Workflow

1. **State the dream outcome** in the buyer's terms, concrete and measurable. Not "better bookkeeping" but "books closed by the 5th of every month without touching a spreadsheet".
2. **List every obstacle** the buyer faces on the way to that outcome: time, skill, money, fear, confusion, past failures.
3. **Turn each obstacle into a solution component.** Software features, templates, done-for-you setup, onboarding calls, support, community, checklists.
4. **Score each component against the four levers.** Prefer components that increase confidence (proof, guarantees, case studies) or cut time and effort (done-for-you, defaults, automation).
5. **Build the value stack.** Give each component a standalone value based on what the buyer would otherwise pay to get it. Aim for a total that is many times the price. If the stack does not justify the price, either add value or lower the price.
6. **Add risk reversal.** Pick a guarantee the business can honor: free trial, money-back, outcome-based ("if you do X and do not get Y, refund"), or a service guarantee ("we keep working until..."). Tie it to the outcome, not the product.
7. **Add honest urgency or scarcity.** Real limits only: limited onboarding slots, a founding-member price that actually ends, a cohort start date.
8. **Name the offer.** A short, outcome-led name for the package, not the product name.
9. **Check it against "more, better, new".** Before inventing a new offer, ask whether doing more of what already works, or improving it, would beat starting over.

## Output

Write to `ventures/<slug>/04-offer.md`:

```markdown
# <Venture>: offer

**Offer name:**  ·  **Price:**  ·  **Guarantee:**

## Dream outcome
## Obstacles → solutions
| Obstacle | Component | Lever moved |
|---|---|---|
## Value stack
| Component | Standalone value |
|---|---|
| **Total value** | |
| **Price** | |
## Risk reversal
## Urgency / scarcity (and why it is real)
```

## Guardrails

- Never promise outcomes the product cannot deliver, and never invent testimonials, results, or proof.
- Scarcity and deadlines must be true. Fake countdown timers destroy trust and can break consumer-protection rules.
- Guarantees must be affordable to honor. Model the refund risk before offering one.
- Standalone values should be defensible (comparable tools, services, or hourly costs), not made up to inflate the stack.
- Keep compliance in mind for regulated areas (finance, health, legal). Frame those offers as tools or documentation, not professional advice.

## Handoff

The offer feeds `brand-spec` (what the brand dramatizes), `landing-page-copy`, and `ad-copy`. Revisit `revenue-model` if the price moved.
