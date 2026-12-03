---
name: tech-spec
description: Write the technical spec that turns a green-lit idea into a buildable MVP, covering scope and an explicit cut list, critical user flows, data model, stack, integrations, security and analytics basics, milestones, and a work breakdown of pull-request-sized tasks that a person or coding agent can each land in one session. Use when the user says "tech spec", "spec out the build", "architecture for", "how do we build this", "break this into PRs", or when a venture passes its first go/no-go gate. Not for deploying (use launch-checklist) or reviewing existing code (use review-to-prs).
license: MIT
metadata:
  title: Tech Spec
  summary: Spec the MVP, not the dream. Scope, cut list, data model, flows, stack, and a PR-sized work breakdown ready for agents.
  category: venture-building
  tags: [architecture, mvp, planning, specs]
  version: "1.0.0"
  author: Austin Christensen
  publisher: Christensen Equity
  related: [offer-design, define-icp, coding-agent-handoff, launch-checklist, agent-task-brief]
---

# Tech Spec

Turn an approved idea into a plan that can be built in small, reviewable pieces. The job is to define the smallest product that delivers the offer's core value, and to say clearly what is left out.

## When to use

- A venture has passed its first go/no-go gate and is ready to plan the build.
- The user wants to hand a build to coding agents or contractors and needs tasks they can each finish.
- An existing project needs its next milestone scoped.

## Inputs

- `ventures/<slug>/00-idea.md`, `02-icp.md`, `03-revenue.md`, `04-offer.md` if present.
- Existing code, stack preferences, and hard constraints (budget, compliance, hosting, team skills).

## Workflow

1. **MVP scope.** List the capabilities needed to deliver the offer's core promise. Every item must trace to the offer or a critical flow.
2. **Cut list.** Write down what is deliberately not in v1 and why. This prevents scope creep later.
3. **Critical user flows.** Two to four paths, step by step (for example: sign up → connect data → see first result → pay).
4. **Data model.** Core entities, relationships, key fields, and ownership (which user or organization owns each row).
5. **Stack.** Choose what the team already knows unless there is a reason not to. A common default for small SaaS products is a TypeScript web framework, a managed Postgres database with auth, a serverless host, and a payment processor. Record the choice and the reasoning, plus any deviation.
6. **Integrations.** Payments, email, analytics, error tracking, third-party APIs, and the auth approach.
7. **Non-functional basics.** Authorization model (who can read and write what), input validation, rate limiting, secrets in environment variables only, the analytics events to instrument, and SEO and social metadata for public pages.
8. **Milestones.** For example: M1 skeleton and auth, M2 core flow, M3 payments, M4 polish and launch readiness.
9. **Work breakdown.** A numbered list of pull-request-sized tasks. Each has a title, a one-line definition of done, the files or areas it touches, and dependencies. If a task cannot be landed with passing checks in one working session, split it.
10. **Open questions.** Decisions the user must make before or during the build.

## Output

Write to `ventures/<slug>/07-techspec.md`:

```markdown
# <Venture>: tech spec

## MVP scope
## Cut list (not in v1)
## Critical flows
## Data model
## Stack and rationale
## Integrations
## Security, analytics, SEO basics
## Milestones
## Work breakdown
| # | Task | Done when | Depends on |
|---|---|---|---|
## Open questions
```

## Guardrails

- Ruthless MVP. If a feature does not serve the offer or a critical flow, it goes on the cut list.
- Build security and analytics in from the first milestone; retrofitting them is expensive.
- Never put secrets, keys, or customer data in the spec.
- Present the scope to the user before any build starts; building is the expensive part.
- Mark assumptions about third-party APIs (rate limits, pricing, terms) as things to verify.

## Handoff

Hand each work-breakdown task to a developer or agent using `agent-task-brief`, track them with `coding-agent-handoff`, and feed the integrations list into `launch-checklist`.
