---
name: landing-page-copy
description: Write or critique the copy for a landing page, homepage, or sales page, section by section, from the offer and the buyer's own language (hero, problem, outcome, how it works, proof, objections, pricing, FAQ) with a single call to action. Use when the user says "write my landing page", "homepage copy", "sales page", "why isn't this page converting", or needs a page for an ad campaign or launch. Produces copy and a wireframe outline, not code or visual design.
license: MIT
metadata:
  title: Landing Page Copy
  summary: Write a landing page section by section from the offer and the buyer's own words, with one clear call to action and no invented proof.
  category: marketing-growth
  tags: [copywriting, conversion, landing-pages, website]
  version: "1.0.0"
  author: Austin Christensen
  publisher: Christensen Equity
  related: [offer-design, define-icp, brand-spec, ad-copy, seo-content-brief]
---

# Landing Page Copy

A landing page has one job: move one kind of visitor to one action. Most underperforming pages fail the same ways: a vague headline, features before outcomes, no proof, and three competing buttons. This skill writes the page in the order a skeptical buyer reads it.

## When to use

- A new product, offer, or campaign needs a page.
- An existing page gets traffic but doesn't convert.
- Ads are being written and the destination needs to match their promise.

## Inputs

- The offer (`offer-design`): outcome, price, guarantee, what's included.
- The buyer (`define-icp`): their pains and the exact words they use. Reviews, support tickets, sales-call notes, and forum posts are gold.
- Brand voice (`brand-spec` persona).
- Traffic source: ad, search, email, or referral. The page should continue the promise that brought the visitor.
- Real proof: testimonials with permission, logos the business may display, numbers it can back up.

## Workflow

1. **Pick the one action**: start trial, book a call, buy, join the waitlist. Every section points to it. Secondary links (docs, login) stay visually quiet.
2. **Write the hero first, and spend the most time on it.**
   - Headline: the outcome for this buyer, in their words, in under about ten words. Not the product category.
   - Subhead: who it's for, what it does, and why it's different, in one or two sentences.
   - CTA button: a verb plus the value ("Start my free trial"), with a risk reducer beneath it (no card required, cancel anytime) if true.
   - Supporting visual: show the product or the result, not stock smiles.
3. **Problem.** Describe the current pain so precisely the reader feels seen. Use their language.
4. **Outcome.** What life looks like after. Three benefit blocks, each an outcome with the feature that makes it happen as the evidence.
5. **How it works.** Three steps. Lower perceived effort.
6. **Proof.** Real testimonials naming a specific result, case snippets, logos, usage numbers, founder credibility. If the business has none yet, use honest substitutes: a guarantee, a transparent founder note, a demo video, or a free tier.
7. **Objections.** List the top reasons a buyer hesitates (price, switching cost, trust, "will this work for me?") and answer each, inline or in the FAQ.
8. **Pricing**, if shown: anchor against the cost of the problem or the alternative, highlight one recommended plan.
9. **Final CTA**: restate the outcome and repeat the button.
10. **Check message match.** If an ad sends traffic here, the headline should echo the ad's promise.
11. **Read it as the buyer** at a glance: headline plus subheads plus buttons alone should tell the story.

## Reviewing an existing page

Score each section above as missing, weak, or strong, then give the three changes most likely to lift conversion, hero first. Suggest one A/B test (usually the headline) with a clear success metric.

## Output

```markdown
# <Page>: copy
**Visitor:** · **Source:** · **One action:**

## Hero
Headline / Subhead / CTA / Risk reducer / Visual
## Problem
## Outcome (3 blocks)
## How it works (3 steps)
## Proof
## Objections / FAQ
## Pricing
## Final CTA
## Meta title and description
```

## Guardrails

- Never invent testimonials, customer counts, logos, ratings, awards, or "as seen in" badges. Leave a clearly marked placeholder instead.
- Claims must be ones the business can substantiate; regulated categories (health, finance, legal) need extra care and the user's review.
- One page, one primary action.
- Write for scanners: short paragraphs, specific subheads, no walls of text.

## Handoff

Pair with `ad-copy` so ads and page tell the same story, and with `seo-content-brief` if the page should also rank in search.
