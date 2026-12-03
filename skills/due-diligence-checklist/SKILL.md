---
name: due-diligence-checklist
description: Build a tailored, prioritized due diligence request list and tracker for buying a small or lower-middle-market business, covering financial, tax, legal, operations, customers, people, and technology, with what each item proves. Use when the user has an accepted LOI or is about to, and says "diligence list", "what should I ask for", "DD checklist", "track diligence", or shares a seller's data room to review against. Not for the first-pass decision on whether a deal is worth pursuing (use acquisition-screen), and not a substitute for a CPA, attorney, or quality-of-earnings provider.
license: MIT
metadata:
  title: Due Diligence Checklist
  summary: A prioritized diligence request list and tracker tailored to the deal, with what each document proves and which risks it retires.
  category: operations
  tags: [due-diligence, acquisitions, deals, checklist, risk]
  version: "1.0.0"
  author: Austin Christensen
  publisher: Christensen Equity
  related: [acquisition-screen, decision-memo, vendor-evaluation, sop-writer]
---

# Due Diligence Checklist

Diligence exists to confirm the earnings are real, the risks are known and priced, and nothing will surprise you after closing. A generic 300-item list wastes the seller's goodwill and buries the questions that matter. This skill builds a list tailored to this deal, ranked by what could kill or reprice it, and tracks it to done.

## When to use

- A deal has moved past screening and the user needs to request documents.
- The user has received a data room and wants to know what is missing or concerning.
- The user wants a status view of diligence ahead of closing.

## Inputs

- Deal basics: industry, size, deal structure (asset or stock purchase), financing (lender requirements add items), closing timeline.
- The output of `acquisition-screen` if it exists: its red flags become the top priorities.
- Optional: documents already received.

## Workflow

1. **Start from the risks.** List the 3–7 things that would kill or reprice this deal (earnings quality, customer concentration, owner dependence, licensing, lease, key staff). Every P1 item must retire one of these.
2. **Build the list by workstream**, tailored to the business. Drop items that do not apply; add industry-specific ones (licenses for trades, payer mix for healthcare, chargeback rates for ecommerce, churn cohorts for subscription businesses).
   - **Financial:** three years of P&L, balance sheets, and tax returns; monthly P&L for the trailing year; bank statements to tie deposits to reported revenue; AR and AP aging; add-back support; revenue by customer, product, and month; payroll registers; capex history; inventory counts and method.
   - **Tax:** filed returns; sales tax, payroll tax, and other filings and nexus; any notices or audits. Asset vs. stock structure changes what liabilities transfer.
   - **Legal:** entity documents and ownership; material contracts and their change-of-control or assignment clauses; leases; litigation, claims, and threatened claims; permits and licenses and whether they transfer; IP ownership; insurance policies and claims history.
   - **Customers and revenue:** top customer list with revenue and tenure; contracts or terms; churn and retention; pipeline and backlog; reviews and complaints.
   - **Operations:** process documentation; supplier list and terms; equipment list with age and condition; capacity; key metrics the owner tracks.
   - **People:** org chart; roles, tenure, and pay; who holds key relationships or knowledge; employment agreements, non-competes where enforceable, contractor classification; benefits.
   - **Technology and data:** systems and who owns the accounts; domain, website, and software licenses; customer data handling and any breaches.
3. **Write what each item proves.** One line per item ("Bank deposits: confirms reported revenue was actually received"). Items that prove nothing relevant get cut.
4. **Prioritize.** P1: deal-killers and anything the lender needs, request first. P2: affects price or terms. P3: needed for a clean transition.
5. **Pair documents with verification.** Documents can be curated. Note where a call, a site visit, a customer reference (after the seller agrees), or a third-party check (lien search, license lookup, quality-of-earnings review) is the real test.
6. **Track it.** Maintain the tracker as items arrive: status, findings, and whether each finding is a deal-killer, a price adjustment, a reps-and-warranties item, or fine.
7. **Summarize findings** at each checkpoint: what is confirmed, what changed, open items blocking close, and recommended responses (proceed, renegotiate, add protections, walk).

## Output

```markdown
# Diligence: <Business>

**Top risks to retire:** 1) ... 2) ... 3) ...
**Status:** 18/52 received · 3 open P1s · Target close <date>

| # | Pri | Workstream | Request | What it proves | Risk retired | Status | Finding | Impact |
|---|-----|-----------|---------|----------------|--------------|--------|---------|--------|
| 1 | P1 | Financial | 36 months bank statements | Revenue is real cash | Earnings quality | Received | Deposits within 2% of P&L | Fine |

## Findings so far
## Open items blocking close
## Recommended next steps
```

Send the seller the request list grouped by workstream and priority, without the internal "risk retired" and "impact" columns.

## Guardrails

- This organizes diligence; it does not replace a CPA, attorney, lender, or quality-of-earnings provider. Recommend them for items with legal or tax weight.
- Do not contact customers, employees, suppliers, or landlords without the seller's agreement; it can breach the NDA and spook the business.
- Record findings as facts with their source document. Do not soften a finding because the user likes the deal.
- Keep confidential deal documents out of shared or public locations.

## Handoff

Feed material findings into `decision-memo` for the final go, renegotiate, or walk decision. After closing, use `sop-writer` to capture the seller's knowledge during the transition period.
