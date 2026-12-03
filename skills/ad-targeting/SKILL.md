---
name: ad-targeting
description: Translate an ideal customer profile into concrete ad targeting for Meta and Google (segments, interests, keywords, lookalike seeds, exclusions) plus a segment-to-angle map that copy and creative are written against. Use when the user asks "who do we target with ads", "set up audiences", "what keywords should we bid on", "ad persona", or is planning a paid campaign. Distinct from brand voice (brand-spec) and from writing the ads (ad-copy).
license: MIT
metadata:
  title: Ad Targeting
  summary: Turn your ideal customer profile into Meta and Google audiences, keywords, exclusions, and the angle each segment should see.
  category: marketing-growth
  tags: [ads, targeting, audiences, paid-media]
  version: "1.0.0"
  author: Austin Christensen
  publisher: Christensen Equity
  related: [define-icp, ad-copy, ad-campaign-launch, brand-spec]
---

# Ad Targeting

The brand persona is how you sound. The targeting plan is who you point the ads at, on which platform, and which message each group sees. It is the blueprint `ad-campaign-launch` configures and the angle source `ad-copy` writes against.

## When to use

- Before a first paid campaign.
- When a campaign is spending without converting and the audience may be wrong.
- When expanding to a new platform or segment.

## Inputs

- The ICP: `02-icp.md` from `define-icp`, or the user's description of the buyer. Do not re-derive it; translate it.
- The brand persona and the offer.
- Assets that seed audiences: customer list, site traffic, email list, social engagers, video viewers.
- Budget range, which limits how many segments can be tested at once.

## Workflow

1. **Cut the ICP into one to three segments** you can actually target. Each segment gets the pain or desire the ad will hit, and a funnel stage (cold, warm, hot).
2. **Meta (Facebook/Instagram) targeting** for each segment:
   - Interests, behaviors, demographics that proxy the ICP. Prefer specific interests (a niche publication, a tool the buyer uses) over broad categories.
   - Custom audiences: site visitors, customer list, engagers, video viewers.
   - Lookalike seeds: the best customers, not all customers.
   - Note when broad targeting with strong creative is the better bet. Platform algorithms often outperform hand-built interest stacks once a pixel has conversion data.
3. **Google targeting**:
   - High-intent keywords with match types. Lead with problem and solution phrases buyers type ("invoice software for contractors"), not brand-adjacent vanity terms.
   - Negative keywords: jobs, free, DIY, students, competitor support queries, anything that signals a non-buyer.
   - Audience layers (in-market, remarketing lists) as observation first, targeting later.
4. **Exclusions** for every segment: existing customers, recent converters, employees, bad-fit geographies, and anti-personas from the ICP.
5. **Segment to angle map.** For each segment, the one or two angles most likely to convert and why.
6. **Creative direction per segment**: format (static, carousel, short video, search text) and the visual cue that fits.
7. **Test plan.** Which segment gets budget first, what result moves budget to it, and the minimum spend before judging.

## Output

Write to `ventures/<slug>/09-ad-targeting.md` if the user keeps a ventures folder, otherwise return in chat:

```markdown
# <Product>: ad targeting

## Segments
| Segment | Pain/desire | Stage | Platform |

## Meta
### <Segment>: interests · custom audiences · lookalike seeds · exclusions

## Google
Keywords (match type) · negatives · audiences

## Segment → angle → creative
## Test order and budget split
```

## Guardrails

- Start narrow. A tight audience with a sharp angle beats broad and bland. Expand on data, not hope.
- Always define exclusions, existing customers above all, so the budget is not spent on people who already bought.
- Respect platform rules on sensitive categories. Housing, employment, credit, and some health and political ads have restricted targeting; check the platform's current policy.
- Customer lists are personal data. Upload them only through the platform's hashed-upload flow, only with the user's permission, and only if the business's privacy policy allows it.
- Mark guesses (interest names, keyword volumes) as hypotheses unless pulled from the platform's own planner tools.

## Handoff

Feed the angle map to `ad-copy`, then the full plan to `ad-campaign-launch`, which builds ad sets one per segment and angle.
