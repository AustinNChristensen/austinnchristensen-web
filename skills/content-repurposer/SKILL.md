---
name: content-repurposer
description: Turn one long-form source (article, podcast or video transcript, talk, newsletter, report) into a set of platform-native pieces such as LinkedIn and X posts, a thread, short-video scripts, newsletter blurbs, and quote cards, each built around a distinct idea from the source and traceable to it. Use when the user says "repurpose this", "turn this into posts", "make a thread from this", "social posts from my podcast", or "content calendar from this article". Drafts only; it does not post or schedule.
license: MIT
metadata:
  title: Content Repurposer
  summary: Mine one article, talk, or episode for its best ideas and turn each into a platform-native post, thread, or short script.
  category: marketing-growth
  tags: [content, social-media, writing, distribution]
  version: "1.0.0"
  author: Austin Christensen
  publisher: Christensen Equity
  related: [podcast-processor, newsletter-issue, seo-content-brief, brand-spec]
---

# Content Repurposer

One good piece of long-form content holds five to fifteen ideas worth posting. Repurposing badly means pasting the same summary everywhere. Repurposing well means finding the distinct ideas, then writing each one natively for the platform where it will live.

## When to use

- After publishing an article, newsletter, podcast episode, talk, or report.
- When the user wants a week or month of social content from existing material.

## Inputs

- The source: text, a transcript (use `podcast-processor` for audio), or a link.
- Target platforms and how often the user posts on each.
- Voice: past posts that performed well, or the brand persona.
- The goal: followers, clicks back to the source, signups, or authority.

## Workflow

1. **Mine the source.** List every distinct, postable idea with its location (timestamp or section): contrarian takes, frameworks and step lists, specific stories, surprising numbers, mistakes and lessons, strong quotes, practical how-tos. Aim for 8 to 15.
2. **Rank them** by how much standalone value each has without the source. Keep the strongest.
3. **Match idea to format.** A framework becomes a thread or carousel; a story becomes a LinkedIn post; a sharp line becomes a single X post or quote card; a demo becomes a short video.
4. **Write natively** for each platform:
   - **LinkedIn**: a hook line that earns the "see more" click, short paragraphs, a concrete takeaway, a question or soft CTA. Links often reduce reach; consider putting the link in a comment if the user wants clicks.
   - **X**: single posts under 280 characters that stand alone; threads where the first post makes a promise and each post delivers one step.
   - **Short video (Reels, Shorts, TikTok)**: a script with a hook in the first two seconds, three beats, on-screen text, and an ending line. Under 60 seconds.
   - **Newsletter blurb**: two or three sentences and a link.
   - **Quote card**: one line, attributed, under about 20 words.
5. **Vary the hooks.** No two pieces should open the same way.
6. **Attach a source reference** to every piece so the user can verify it.
7. **Sequence a calendar**: spread pieces over days or weeks, strongest first, alternating formats.

## Output

```markdown
# Repurposing plan: <source title>
## Ideas mined
| # | Idea | Source location | Format |

## Pieces
### 1. LinkedIn: <idea>
<post>
Source: <section or timestamp>

## Calendar
| Day | Platform | Piece |
```

## Guardrails

- Every claim, number, and quote must come from the source. Don't sharpen a statement into something the source didn't say.
- Quote guests and other people accurately and with attribution; get the user's permission before turning a guest's words into promotional posts.
- Don't strip credit from co-authors, guests, or sources.
- Drafts only. The user posts or schedules.
- Write for humans, not engagement bait: no fake controversy, no "Comment YES for the link" unless the user explicitly wants it.

## Handoff

Long-form gaps worth their own article go to `seo-content-brief`; the best two or three items can anchor the next `newsletter-issue`.
