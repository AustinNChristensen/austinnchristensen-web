---
name: define-icp
description: Define the Ideal Customer Profile for a product or venture, covering the one primary buyer, their jobs-to-be-done, pains in their own words, buying trigger, ability to pay, where they gather, secondary segments, and anti-personas. Use when the user asks "who is the customer", "who are we building for", "define our ICP", "target market", or when a venture needs its customer artifact before revenue modeling, branding, or ad targeting. Not for platform ad audiences (use ad-targeting) or brand voice (use brand-spec).
license: MIT
metadata:
  title: Define ICP
  summary: Pick one specific buyer to win first, with their pains, triggers, budget, watering holes, and who you should refuse to target.
  category: venture-building
  tags: [customers, icp, positioning, segmentation]
  version: "1.0.0"
  author: Austin Christensen
  publisher: Christensen Equity
  related: [market-research, revenue-model, brand-spec, ad-targeting]
---

# Define ICP

"Everyone" is not a customer. A sharp Ideal Customer Profile makes every later decision easier: the revenue math, the brand voice, the ad targeting, and even what to leave out of the product.

## When to use

- A venture has an idea and some research, and needs to commit to a buyer.
- Marketing feels generic and the user cannot say who it is for.
- Two or more audiences are competing for attention and the user needs to pick one.

## Inputs

- `ventures/<slug>/00-idea.md` (the problem) and `01-research.md` (the market), if present.
- Anything the user knows from real customer conversations. Real quotes beat inferred ones.

## Workflow

1. **List candidate segments.** Three to five plausible buyer groups from the research.
2. **Pick one primary ICP.** Choose the segment with the sharpest pain, the clearest ability to pay, and the cheapest path to reach. If you cannot choose, the idea is too broad: narrow it.
3. **Profile the primary ICP:**
   - **Who they are.** Role, company size, industry, life stage, or income, whichever applies.
   - **Jobs-to-be-done.** What they are trying to accomplish that this product serves.
   - **Top pains.** Two or three frustrations, quoted in their own words where possible.
   - **Dream outcome.** What "great" looks like to them.
   - **Buying trigger.** The moment they go looking for a solution.
   - **Ability to pay.** Do they have budget? Who approves the purchase?
   - **Where they gather.** Communities, search terms, publications, events, and people they trust.
4. **Name one or two secondary segments** to expand into later, and say why they wait.
5. **Write anti-personas.** Who to explicitly not target: people who will not pay, drain support, or pull the product in the wrong direction. This list is as useful as the ICP.
6. **Judge reachability.** How expensive and how easy is it to get in front of the primary ICP? This feeds customer acquisition cost in `revenue-model`.
7. **Flag assumptions to test.** Anything not grounded in research or real conversations.

## Output

Write to `ventures/<slug>/02-icp.md`:

```markdown
# <Venture>: ideal customer profile

## Primary ICP: <short label, e.g. "solo bookkeepers with 20 to 60 clients">
- Who:
- Jobs-to-be-done:
- Pains (their words):
- Dream outcome:
- Buying trigger:
- Ability to pay / approver:
- Where they gather:

## Secondary segments (later)
## Anti-personas (do not target)
## Reachability
## Assumptions to test
```

## Guardrails

- One primary ICP. Hedging across several defeats the purpose.
- Specific beats aspirational: "owner-operated landscaping companies with 5 to 20 crew" beats "small businesses".
- Ground claims in research or label them as assumptions. Do not invent quotes or demographics.
- Keep this file the single source of truth for "who". Later stages should reference it, not re-derive it.

## Handoff

Feeds `revenue-model` (customer counts and acquisition cost), `brand-spec` (voice and positioning), `tech-spec` (critical flows), and `ad-targeting` (platform audiences).
