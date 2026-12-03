---
name: brand-spec
description: Define a venture's brand into one concrete brand persona file covering identity, positioning statement, voice and tone with always/avoid lists, visual identity with exact hex colors, typography and imagery style, and guardrails, so copywriting and image-generation work stays on brand. Use when the user says "brand spec", "define the brand", "brand identity", "positioning", "what's our voice", "brand guidelines", or when a venture has its ICP, offer, and name. Not for picking the name (use company-namer) or writing specific ads (use ad-copy).
license: MIT
metadata:
  title: Brand Spec
  summary: One brand persona file with positioning, voice, exact colors, imagery style, and guardrails that every writer and image tool can follow.
  category: venture-building
  tags: [branding, positioning, voice, design]
  version: "1.0.0"
  author: Austin Christensen
  publisher: Christensen Equity
  related: [define-icp, offer-design, company-namer, ad-copy, landing-page-copy]
---

# Brand Spec

Produce the single file that keeps every piece of copy and creative on brand. Vague brand guides ("premium, modern, friendly") produce generic output. This one is specific enough that a copywriter or an image model can follow it without asking questions.

## When to use

- A venture has its ICP, offer, and name and needs a brand before marketing starts.
- Copy or creative from different people or agents feels inconsistent.
- The user wants written brand guidelines for an existing business.

## Inputs

- `ventures/<slug>/02-icp.md` (who), `04-offer.md` (what is promised), `05-name.md` (the name).
- Any existing logo, colors, website, or past marketing that worked.

## Workflow

1. **Identity.** Business name, one-line description, stage, and the primary goal of marketing right now (signups, sales, leads, awareness).
2. **Audience.** Summarize the primary ICP and link to `02-icp.md`. Do not re-derive it.
3. **Positioning statement.** Fill in: "For [ICP] who [pain], [name] is the [category] that [unique value], unlike [main alternative], which [its shortfall]."
4. **Voice and tone.**
   - Three to five adjectives, each with a one-line "which means..." clarification.
   - **Always** list: habits to keep (short sentences, concrete numbers, active voice, plain words).
   - **Avoid** list: words, claims, and styles that are off brand.
   - Reading level and energy. Anchor it to how the ICP actually talks; quote their language.
5. **Visual identity.**
   - Palette with exact hex values and roles (primary, accent, background, text).
   - Logo file location and placement rules.
   - Typography direction (font families or a precise description).
   - Imagery style: photography versus illustration, lighting, subjects, composition, mood.
   - Visual do and don't lists.
6. **Guardrails.** Claims never to make, competitors never to name, compliance constraints for the industry, platform-policy issues, and any people or employers that must not be mentioned.
7. **Reference assets.** Links to on-brand examples and past winners.
8. **Ownability check.** Read the voice section and ask: could a competitor use this unchanged? If yes, push it further.

## Output

Write to `ventures/<slug>/06-brand.md` (some teams keep it at `brand-personas/<slug>.md` so ad tools can find it):

```markdown
# <Name>: brand persona

## Identity
## Audience (see 02-icp.md)
## Offer (see 04-offer.md)
## Positioning
## Voice and tone
- Adjectives:
- Always:
- Avoid:
## Visual identity
- Palette: #1B3A2F primary · #E8B04A accent · ...
- Logo:
- Type:
- Imagery:
- Do / Don't:
## Guardrails
## Reference assets
```

## Guardrails

- Concrete over vague: "high-contrast outdoor photography, early-morning light, forest green #1B3A2F" beats "premium feel".
- Never include fabricated claims, statistics, awards, or testimonials in the brand file; downstream tools will repeat them.
- Keep it tight, roughly one to two pages. Copy and image skills read it on every run.
- Respect trademark and likeness rights: do not specify another brand's logo, characters, or a real person's likeness as a style.

## Handoff

The persona file feeds `ad-copy`, `landing-page-copy`, image generation, and the product UI.
