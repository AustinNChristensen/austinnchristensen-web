---
name: seo-content-brief
description: Research a target search query and produce a writer-ready content brief (search intent, the angle that can beat current results, outline, questions to answer, entities to cover, internal links, title and meta description) and optionally a first draft. Use when the user says "write an SEO article", "content brief for", "how do we rank for", "blog post about <keyword>", or is planning search content. Does not do technical SEO audits, link building, or keyword research at scale.
license: MIT
metadata:
  title: SEO Content Brief
  summary: Study what ranks for a query, find the angle that can beat it, and hand a writer a brief with intent, outline, and title.
  category: marketing-growth
  tags: [seo, content, writing, search]
  version: "1.0.0"
  author: Austin Christensen
  publisher: Christensen Equity
  related: [landing-page-copy, newsletter-issue, content-repurposer, define-icp]
---

# SEO Content Brief

Ranking content starts from what the searcher wants, not from what the business wants to say. This skill studies the current results for a query, works out the intent and the gap, and turns that into a brief tight enough that a writer, human or agent, produces something genuinely better than what's there.

## When to use

- Planning a new article, guide, comparison, or landing page meant to rank.
- Refreshing a page that slipped in rankings.
- Turning a list of target keywords into assignable work.

## Inputs

- The target query, and the product or site it should support.
- The reader (`define-icp`) and what the business can credibly say from experience.
- Existing pages on the site, for internal links and to avoid two pages competing for one query.
- Optional: keyword volume and difficulty from whatever SEO tool the user has. Don't invent numbers.

## Workflow

1. **Classify intent** from the current top results: informational (how/what/why), commercial (best, vs, review), transactional (buy, pricing, signup), or navigational. The format that dominates the results is the format to beat; a listicle rarely ranks where Google shows product pages.
2. **Read the top five to ten results.** Note their format, length, depth, freshness, and what they all cover. List the questions people search for around the query (related searches, "people also ask", forums).
3. **Find the gap.** What do the current results miss or do poorly? First-hand experience, original data, a worked example, a clearer structure, a more current answer, a specific audience. The angle must be something this business can actually deliver.
4. **Pick the title and promise.** Include the query naturally, state the specific benefit, keep the title under about 60 characters.
5. **Outline.** H2s and H3s that follow the reader's journey, each one answering a real question. Put the direct answer early; search engines and readers both reward it.
6. **Coverage list.** Subtopics, terms, and entities a complete answer must include (not a keyword-stuffing quota).
7. **Evidence plan.** What first-hand detail, screenshots, data, examples, or expert input will make the piece trustworthy, and who supplies it.
8. **Internal links**: which existing pages should link to this one, and which it should link out to. Identify the conversion path: the one CTA that fits this intent.
9. **Meta**: title tag, meta description (about 150 to 160 characters, a reason to click), URL slug.
10. **Draft on request**, following the brief, with placeholders where first-hand evidence is needed.

## Output

```markdown
# Brief: <query>
Intent · Format to beat · Target length (range from results)
Angle / gap:
Title · Slug · Meta description
## Outline (H2/H3 with the question each answers)
## Must cover
## Evidence to include (owner)
## Internal links in / out
## CTA
## Sources reviewed
```

## Guardrails

- Never fabricate statistics, studies, quotes, reviews, or "we tested" claims. Mark where real first-hand evidence must come from the user.
- No keyword stuffing, doorway pages, or mass-produced thin pages. Search engines penalize them, and readers bounce.
- Don't copy competitor structure or text wholesale; the brief exists to make something better and different.
- State that volume and difficulty figures are unknown unless they came from a real tool.

## Handoff

Turn the published piece into a newsletter item (`newsletter-issue`) and social posts (`content-repurposer`). If the page is commercial, check it against `landing-page-copy`.
