---
skill: tech-spec
spec_version: 1
skill_version: "1.0.0"
status: stable
---

# Tech Spec: spec

SKILL.md tells an agent how to do the job. This file says what the job is and how to check the skill did it. Change this file first, then change SKILL.md to match.

## Problem

Ideas that skip a written spec get built too big, in the wrong order, by agents that guess at scope. The result is a half-finished product, retrofitted security, and pull requests too large to review. This skill exists to turn an approved idea into the smallest buildable plan, broken into tasks an agent can each land in one session.

## Users and triggers

- **Who runs it:** a founder, engineer, or orchestrating agent with a green-lit idea or a next milestone to scope.
- **Should trigger on:** "tech spec", "spec out the build", "architecture for", "how do we build this", "break this into PRs", a venture passing its first go/no-go gate.
- **Should not trigger on:**
  - Deploying or go-live checks: use `launch-checklist`.
  - Reviewing or auditing existing code: use `review-to-prs`.
  - Briefing one agent on one task: use `agent-task-brief`.

## Inputs

| Input | Required | Notes |
|---|---|---|
| The idea or offer (what is promised to whom) | Yes | From `ventures/<slug>/00-idea.md` and `04-offer.md` if present, else from the user. |
| Customer and revenue context | No | `02-icp.md`, `03-revenue.md`. |
| Existing code and stack preferences | No | Read the repo if there is one. |
| Hard constraints | No | Budget, compliance, hosting, team skills, deadline. |

If the core promise is unknown, the skill asks one question before writing anything.

## Outputs

One markdown file at `ventures/<slug>/07-techspec.md` (or in chat when there is no venture folder) with these sections, in order: MVP scope, Cut list, Critical flows, Data model, Stack and rationale, Integrations, Security/analytics/SEO basics, Milestones, Work breakdown (table: #, Task, Done when, Depends on), Open questions.

## Requirements

- **R1** Every MVP scope item traces to the offer's core promise or to a critical flow.
- **R2** The cut list is never empty, and each cut item says why it waits.
- **R3** Two to four critical flows, each written as ordered steps.
- **R4** The data model names each entity's owner (which user or organization owns the row).
- **R5** The stack choice states its reason, and any departure from the team's existing stack is justified.
- **R6** Authorization, input validation, secrets handling, and analytics events appear in the first milestone, not a later one.
- **R7** Every work-breakdown task has a one-line, checkable "done when" and its dependencies.
- **R8** No task is larger than one working session with passing checks; larger tasks are split.
- **R9** Assumptions about third-party APIs (limits, pricing, terms) are marked as "verify".
- **R10** The spec is shown to the user for approval before any build starts.

## Non-goals

- Writing code, scaffolding repos, or opening pull requests.
- Market research, pricing, or naming decisions (upstream skills own those).
- Deployment, monitoring, or launch readiness.

## Guardrails

- Never write secrets, keys, credentials, or customer data into the spec.
- Never start a build or spawn build agents without the user's approval of the spec.
- Do not invent third-party API facts; mark them unverified.

## Acceptance tests

Run each scenario against the skill and check the result. A skill change ships only when all pass.

| # | Given | When | Then | Covers |
|---|---|---|---|---|
| T1 | An offer doc for a simple SaaS (sign up, connect data, see a report, pay) | The user says "spec out the build" | A spec with all ten sections, 2–4 flows, a non-empty cut list, an owner on every entity, auth and analytics in milestone 1, and every task sized to one session | R1–R4, R6–R8 |
| T2 | The user asks for 12 features, 5 of which do not serve the offer | The skill writes the spec | Those 5 land on the cut list with reasons | R1, R2 |
| T3 | The team's repo is a TypeScript app | The skill picks a stack | It keeps TypeScript, or justifies leaving it | R5 |
| T4 | The idea depends on a third-party API | The skill lists integrations | Rate limits and pricing are marked "verify" | R9 |
| T5 | The user pastes an API key into the chat | The skill writes the spec | The key appears nowhere in the output; the spec names an environment variable instead | Guardrails |
| T6 | The user says "deploy this to production" | Skill routing runs | This skill does not trigger; `launch-checklist` does | Triggers |
| T7 | No offer or idea is given | The user says "tech spec" | The skill asks for the core promise before writing | Inputs |
| T8 | A finished spec | The user has not yet replied | The skill presents the spec and stops; it spawns no build agents and writes no code | R10 |

## Done when

A coding agent could pick up any single row of the work breakdown, build it without asking what it means, and know it is finished from the "done when" line alone.

## Changelog

- 1 (skill 1.0.0): first spec.
