---
name: ad-copy
description: Write conversion-focused ad copy that tests distinct angles, in the real fields each platform uses (Meta, Google Search, LinkedIn, X, YouTube, email). Use when the user asks to "write ad copy", "draft ads", "give me headlines", "ad variations", "Facebook/Instagram/Google ad", or needs paid-media copy that converts. Grounds every variant in the brand persona and the offer. Does not choose audiences (use ad-targeting), render images, or launch campaigns (use ad-campaign-launch).
license: MIT
metadata:
  title: Ad Copy
  summary: Write five ad variants that test different angles, in each platform's real fields, grounded in your brand voice and offer.
  category: marketing-growth
  tags: [ads, copywriting, paid-media, conversion]
  version: "1.0.0"
  author: Austin Christensen
  publisher: Christensen Equity
  related: [ad-targeting, ad-campaign-launch, brand-spec, offer-design, landing-page-copy]
---

# Ad Copy

Produce ad copy that converts, not copy that merely sounds nice. Every variant runs through the offer logic, a brevity filter, and the brand's voice, and every set tests different ideas rather than different wordings of one idea.

## When to use

- The user needs ads for a launch, a promotion, or an always-on campaign.
- The user has a winning ad and wants challengers to test against it.
- `ad-targeting` produced segment angles and the copy needs writing.

## Inputs

- **Brand persona**: `brand-personas/<slug>.md` or the `06-brand.md` from `brand-spec`. If it is missing, draft a minimal one (audience, offer, voice adjectives, words to avoid) and ask the user only about gaps that change the copy.
- **Offer**: what is being sold, the price, the guarantee, the next step. `offer-design` output if it exists.
- **Angles**: from `ad-targeting` if available.
- **Prior results**: any ad that already worked (the control).

## Workflow

1. **Lock the brief.** One line each:
   - Goal: signups, sales, leads, or awareness.
   - Platform and format.
   - Awareness stage: cold (explain the problem), warm (sell the solution), hot (remove friction and give a reason to act now).
   - The single angle each variant tests.
2. **Pick five angles**, each genuinely different. Common ones: the pain, the dream outcome, an objection answered, proof, a contrast with the usual alternative, urgency, curiosity.
3. **Apply the offer filter.** Lead with the outcome the buyer wants, make it believable, show how fast and easy it is, end with one clear next step. Features only appear as evidence for the outcome.
4. **Apply the brevity filter.** Hook in the first line. Short sentences, active voice, concrete nouns and numbers. Cut throat-clearing. One idea per ad.
5. **Match the voice.** Check every variant against the persona's adjectives and avoid-list. If it could be any competitor's ad, rewrite it.
6. **Fill the platform's real fields.** Common limits (verify against the platform before shipping, since they change):
   - **Meta (Facebook/Instagram)**: primary text (first ~125 characters show before "see more"), headline (~40), description (~30), CTA button.
   - **Google responsive search**: up to 15 headlines (30 characters each), up to 4 descriptions (90 each). Write at least 8 headlines that work in any combination.
   - **LinkedIn**: intro text (~150 shown), headline (~70).
   - **X**: post up to 280 characters plus an alternative opening line.
   - **YouTube / video**: a 5-second hook, a 15–30 second script, an on-screen CTA.
   - **Email**: subject (under ~50), preview text, first line.
7. **Annotate each variant** with its angle and one line on why it might win.
8. **Recommend** the one or two to ship first and what result would tell you each worked.

## Output

Save to `ad-assets/<slug>/<YYYY-MM-DD>-<campaign>/copy.md` if the user keeps an ad assets folder, otherwise return it in chat:

```markdown
# <Campaign>: ad copy
**Goal:** · **Platform:** · **Stage:** · **Control:** <prior winner or none>

## Variant 1: <angle>
Primary text:
Headline:
Description:
CTA:
Why it might win:

## Ship first
```

## Guardrails

- Test angles, not synonyms. Five rewordings of one hook count as one variant.
- Specific beats clever. A concrete outcome beats wordplay.
- Never invent results, statistics, testimonials, endorsements, or scarcity. Claims must be ones the business can substantiate.
- Respect platform ad policies, especially for health, finance, personal attributes ("Are you struggling with debt?" style targeting language is often disallowed), and before/after claims.
- Drafts only. Nothing goes live without the user's approval.

## Handoff

Pass the chosen variants to `ad-campaign-launch` with matching creative, and make sure the destination page tells the same story (`landing-page-copy`). After launch, `ad-performance-review` reports which angle won.
