---
name: meeting-to-actions
description: "Turn a meeting transcript, recording summary, or rough notes into decisions made, action items with an owner and due date, open questions, and a ready-to-send follow-up email. Use when the user pastes meeting notes or a transcript and asks \"what came out of this\", \"pull the action items\", \"write the recap\", or \"draft the follow-up\". Works for sales calls, team syncs, client meetings, and interviews. It drafts the follow-up but does not send it, and it does not invent owners or dates that were not agreed."
license: MIT
metadata:
  title: Meeting to Actions
  summary: Turn a transcript or messy notes into decisions, owned action items with dates, open questions, and a follow-up email draft.
  category: productivity
  tags: [meetings, action-items, notes, follow-up]
  version: "1.0.0"
  author: Austin Christensen
  publisher: Christensen Equity
  related: [promise-ledger, decision-memo, weekly-review, podcast-processor]
---

# Meeting to Actions

A meeting is only as useful as what happens after it. This skill extracts the commitments from the noise and writes the follow-up while the context is fresh.

## When to use

- The user pastes a transcript, an auto-generated meeting summary, or their own notes.
- The user asks for action items, a recap, meeting minutes, or a follow-up email.

## Inputs

- The transcript or notes.
- Optional: attendee names and roles, the meeting's purpose, and who the user is in the meeting (so "I'll send it over" maps to the right owner).

## Workflow

1. **Identify the meeting.** Purpose, date, attendees. If the transcript has unlabeled speakers, infer names from context and mark inferred ones.
2. **Extract decisions.** Anything the group agreed on, chose, or ruled out. A decision needs a clear "we will" or "we won't". Discussion without agreement is not a decision.
3. **Extract action items.** For each: the task as a verb phrase, the owner, the due date, and the line in the transcript it came from.
   - Owner: whoever said "I'll" or was assigned. If nobody took it, the owner is **Unassigned**, not a guess.
   - Due date: only what was said. Turn relative dates ("by Friday") into absolute ones using the meeting date. If none was given, write **No date set**.
4. **Extract open questions and risks.** Things raised but not resolved, information someone needs to go get, and concerns nobody addressed.
5. **Note the user's own commitments separately.** These are the ones most likely to be forgotten. Offer to log them with `promise-ledger`.
6. **Draft the follow-up email** to attendees: thanks in one line, the decisions, the action items with owners and dates, the open questions, and the next meeting if one was set. Under about 200 words.
7. **Flag gaps** to the user: unassigned actions, missing dates, decisions that seemed contested.

## Output

```markdown
# <Meeting purpose>: <date>
Attendees: <names>

## Decisions
- <decision>

## Action items
| Action | Owner | Due | Source |
|---|---|---|---|
| Send revised pricing | Jordan | 2026-03-14 | "I'll get you new numbers by Friday" |

## Open questions
- <question> (who is finding out, if anyone)

## Your commitments
- <what the user promised>

## Follow-up email (draft)
Subject: <meeting> recap and next steps
<body>

## Gaps to resolve
- <unassigned action, missing date, contested decision>
```

## Guardrails

- Never invent an owner, a date, or a decision. Unassigned and undated items are labeled as such; that is useful information.
- Keep the source line for every action item so anyone can check it against the transcript.
- The follow-up email is a draft. Do not send it, post it, or create tasks in other systems without the user's approval.
- Leave out off-topic personal remarks, sensitive asides, and anything said "off the record" from the recap and email.
- If the transcript is poor quality or partial, say which parts were unclear rather than smoothing them over.
