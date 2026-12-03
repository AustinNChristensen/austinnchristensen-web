---
name: newsletter-issue
description: Plan and draft a single email newsletter issue from the user's notes, links, or a theme, with a subject line, preview text, a strong lead, scannable sections, and one primary call to action, in the publication's established voice. Use when the user says "write this week's newsletter", "draft an issue", "turn these links into a newsletter", or "subject lines for my newsletter". Drafts for review only; it never schedules or sends, and it does not build long-term content strategy.
license: MIT
metadata:
  title: Newsletter Issue
  summary: Turn notes and links into a finished newsletter issue with tested subject lines, a strong lead, and one clear call to action.
  category: marketing-growth
  tags: [newsletter, email, content, writing]
  version: "1.0.0"
  author: Austin Christensen
  publisher: Christensen Equity
  related: [content-repurposer, brand-spec, seo-content-brief, podcast-processor]
---

# Newsletter Issue

A good issue earns the next open. Readers decide in the subject line and the first two sentences whether this publication is worth their attention, so most of the effort goes there. This skill turns raw material into an issue that sounds like the publication, not like an AI.

## When to use

- A recurring issue is due and the user has notes, links, or a topic.
- The user wants subject-line options for an issue they wrote.
- Long-form content needs adapting into an issue (see also `content-repurposer`).

## Inputs

- Raw material: notes, links, drafts, transcripts, data.
- The publication's voice. Best source: two or three past issues the user considers good. Otherwise the brand persona from `brand-spec`.
- The reader: who subscribes and why.
- The issue's goal: inform, drive clicks, promote a product, grow referrals. Pick one primary CTA.
- Format conventions: length, recurring sections, sign-off.

## Workflow

1. **Find the one big idea.** Of everything in the raw material, what is the single most useful or surprising thing for this reader? That leads. Everything else is supporting or gets cut.
2. **Outline** to the publication's usual structure. A dependable default:
   - Lead story (the big idea, with why it matters to the reader).
   - Two to four short items (a sentence of context, a sentence of takeaway, a link).
   - One recurring element (a tip, a number, a quote, a reader question).
   - CTA and sign-off.
3. **Write the lead.** Open with the payoff or a concrete hook, not "This week I've been thinking...". Tell the reader what they get and why now.
4. **Write the items** with the same discipline: what happened, why it matters, what to do. Paraphrase sources and link to them; quote sparingly and attribute.
5. **Place the CTA.** One primary action, stated plainly, once near the top if it's the point of the issue and again at the end.
6. **Subject lines.** Write five, each a different approach: the specific payoff, curiosity, a number, a question, a direct benefit. Under about 50 characters so they don't truncate on phones. Avoid spam triggers (all caps, "FREE!!!", misleading "Re:").
7. **Preview text** that complements the subject instead of repeating it.
8. **Edit pass.** Cut 20%. Check every link, name, date, and number against the source. Read the first lines as a busy subscriber would.

## Output

```markdown
**Subject options:** 1–5, with the recommended one marked
**Preview text:**

# <Issue title>
<Lead>
## <Item>
...
<CTA>
<Sign-off>

---
Fact-check list: <claims and their sources>
```

## Guardrails

- Never invent facts, quotes, numbers, or events. Every claim traces to the user's material or a cited source; flag anything you could not verify.
- Don't copy other publications' text. Summarize, link, and credit.
- Sponsored or affiliate content must be labeled as such.
- Draft only. The user reviews, schedules, and sends.

## Handoff

Feed the finished issue to `content-repurposer` for social posts, or to `seo-content-brief` if the lead deserves a full article.
