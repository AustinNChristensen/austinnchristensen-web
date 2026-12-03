---
name: vendor-evaluation
description: Compare software tools, service providers, or vendors against weighted criteria, total cost of ownership, lock-in, and security, and recommend one with the tradeoffs stated. Use when the user asks "which tool should we use", "compare X vs Y vs Z", "evaluate these vendors", "should we switch from X", "build vs buy", or shares quotes or proposals to choose between. Not for picking a technology inside a codebase's architecture in depth (write a tech-spec), and not for legal review of a vendor contract.
license: MIT
metadata:
  title: Vendor Evaluation
  summary: Compare vendors or tools on weighted criteria, three-year total cost, lock-in, and security, then recommend one with tradeoffs stated.
  category: operations
  tags: [vendors, procurement, software, build-vs-buy, decisions]
  version: "1.0.0"
  author: Austin Christensen
  publisher: Christensen Equity
  related: [decision-memo, tech-spec, sop-writer, due-diligence-checklist]
---

# Vendor Evaluation

Tool and vendor decisions are cheap to make and expensive to undo. The sticker price is rarely the real cost; migration, training, seat creep, and lock-in are. This skill makes the comparison explicit so the choice can be defended later.

## When to use

- Choosing a CRM, field-service tool, accounting system, payroll provider, agency, or any recurring vendor.
- Deciding whether to switch from a current tool.
- Build vs. buy for an internal tool.

## Inputs

- The job to be done and who will use it (roles, number of seats, technical comfort).
- The candidates (or ask the user to name them; offer to research a shortlist if they have none).
- Constraints: budget, must-have integrations, data or compliance requirements, timeline.
- Optional: quotes, proposals, or current tool costs.

## Workflow

1. **Write the job in one sentence** and list the must-haves. Any candidate missing a true must-have is out before scoring.
2. **Set weighted criteria** with the user (weights sum to 100). A useful default:
   - Fit to the core job and workflows: 30
   - Ease of adoption for the actual users: 15
   - Integrations and data portability: 15
   - Total cost of ownership: 15
   - Vendor viability and support: 10
   - Security, privacy, and compliance: 10
   - Lock-in and exit cost: 5
3. **Gather evidence** for each candidate from current sources: pricing pages, documentation, integration directories, status and security pages, and recent user reviews. Prices and plans change often; cite the date and source. Mark anything you could not verify.
4. **Compute three-year total cost of ownership**: subscription at realistic seat growth, required add-ons and higher tiers, implementation and migration, training time, integration or consulting work, and the cost of the user's own time. Note annual vs. monthly pricing and renewal increase terms where published.
5. **Assess lock-in and exit**: can data be exported in a usable format, are there contract minimums or auto-renewals, and how painful is leaving in two years?
6. **Check security basics** appropriate to the data involved: SSO and two-factor support, role-based access, data location, published security certifications, breach history. Scale the depth to the sensitivity.
7. **Score** each candidate 1–5 per criterion, multiply by weights, and show the table. Then sanity-check: if the winner feels wrong, the weights are probably wrong; revisit them openly rather than fudging scores.
8. **Recommend** one option, the runner-up, and the conditions under which the runner-up wins. Include a trial plan: what to test in a pilot and the pass/fail criteria.
9. **For build vs. buy**, compare the buy option against the honest cost to build and maintain, including the ongoing maintenance most estimates leave out.

## Output

```markdown
# Vendor evaluation: <job to be done>

**Recommendation:** <Vendor>. <one-line reason>
**Runner-up:** <Vendor>, wins if <condition>.

## Must-haves
## Scorecard
| Criterion | Weight | A | B | C |
|---|---|---|---|---|
| Weighted total | 100 | | | |

## Three-year cost
| Cost item | A | B | C |

## Lock-in and exit
## Security notes
## Pilot plan and pass/fail criteria
## Sources (with dates)
```

## Guardrails

- Never state a price, feature, or certification you did not see in a current source. Write "unverified" instead.
- Disclose if the analysis relies on vendor marketing alone; recommend a trial or reference call for anything decision-critical.
- Do not sign up, start trials, or contact vendors on the user's behalf without approval.
- Contract terms with real money or data obligations (multi-year commitments, data processing terms, liability caps) deserve a read by the user's attorney.

## Handoff

Record the final choice and reasoning with `decision-memo`. Once adopted, write the usage process with `sop-writer`.
