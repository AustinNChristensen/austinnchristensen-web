---
name: launch-checklist
description: Run the pre-launch verification and go-live for a web app or product, covering environment variables and secrets, live payment keys and webhooks, domain DNS and SSL, analytics, error tracking, uptime checks, an end-to-end production smoke test, legal pages, SEO and social metadata, and a written rollback plan, then deploy with approval. Use when the user says "launch the app", "go live", "ship it", "ready to deploy", "launch checklist", or "what am I forgetting before launch". Not for planning the build (use tech-spec) or ongoing monitoring (use app-health-check).
license: MIT
metadata:
  title: Launch Checklist
  summary: Going live is a checklist, not a vibe. Verify config, payments, domain, tracking, legal, and rollback before you flip the switch.
  category: venture-building
  tags: [launch, deployment, checklist, devops]
  version: "1.0.0"
  author: Austin Christensen
  publisher: Christensen Equity
  related: [tech-spec, app-health-check, ad-campaign-launch, launch-retro, secrets-hygiene]
---

# Launch Checklist

Every box is either checked or consciously waived with a written reason before launch. Launches rarely fail on the hard parts; they fail on a missing environment variable, test-mode payment keys, or nobody watching errors on day one.

## When to use

- A product is built and the user wants to put it in front of real customers.
- The user asks what they might be forgetting before launch.
- A relaunch, domain move, or major release needs the same discipline.

## Inputs

- The repository and hosting setup.
- `ventures/<slug>/07-techspec.md` for the list of integrations, if present.
- The production URL and domain.

## Workflow

1. **Confirm the gate.** The build is complete, the main branch passes checks, and the user has approved going live. Deploying to production is an external action and needs explicit approval.
2. **Work the checklist** below, recording each result.
3. **Deploy** using the project's normal path, from a green main branch.
4. **Smoke test in production**, not just in preview. Run the critical path end to end with a real account and a real (refundable) payment.
5. **Record** the deploy URL, commit, time, and any waived items.
6. **Turn on monitoring** before announcing anything.

### Config and secrets
- [ ] Every environment variable the integrations need is set in production and preview.
- [ ] Payment provider is on **live** keys, the webhook endpoint and secret are set, and products and prices exist in live mode.
- [ ] No secrets are committed to the repository.

### Domain and delivery
- [ ] Domain points at the host, SSL is valid, and the canonical domain (www or apex) redirects correctly.
- [ ] Transactional email sends from the real domain with SPF, DKIM, and DMARC configured.

### Instrumentation
- [ ] Analytics installed, with key events (sign-up, activation, purchase) verified as firing.
- [ ] Error tracking live, with personal data scrubbed.
- [ ] A health endpoint or uptime check is in place.

### Correctness and safety
- [ ] Critical path smoke-tested in production.
- [ ] Terms of service and privacy policy published; cookie consent where required.
- [ ] Page titles, descriptions, social share images, and favicon present.
- [ ] Database backups enabled and a restore has been tried at least once.
- [ ] **Rollback plan written**: how to revert the deploy, how to disable payments or sign-ups if needed, and what would trigger it.

## Output

Write to `ventures/<slug>/12-launch.md`:

```markdown
# <Venture>: launch record

**Live URL:**  ·  **Commit:**  ·  **Deployed:** <date/time>

## Checklist results
| Item | Status | Notes / waiver reason |
|---|---|---|
## Smoke test log
## Rollback plan
## Monitoring turned on
```

## Guardrails

- No partial launches: unchecked means checked or waived with a reason.
- Verify in production. Differences between preview and production environments are where launches break.
- Do not deploy, announce, post, or switch payments to live without the user's explicit approval.
- Never paste secret values into the launch record; note only that they are set.

## Handoff

Start `app-health-check` immediately. Turn on ads with `ad-campaign-launch` only after the app has been healthy in production. Schedule the first `launch-retro` checkpoint.
