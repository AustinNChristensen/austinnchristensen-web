---
name: acquisition-screen
description: Run a fast, skeptical first-pass screen of a small business for sale from a listing, broker teaser, CIM, or seller-provided financials, ending in a pass or dig-deeper call. Use when the user shares a business-for-sale listing or offering memorandum and asks "is this worth looking at", "screen this deal", "what's this business worth", "red flags?", or wants to compare several listings. Covers SDE/EBITDA sanity, add-back skepticism, customer concentration, owner dependence, red flags, and a rough valuation band with stated assumptions. Not investment, legal, or tax advice, and not full diligence (use due-diligence-checklist once the deal moves forward).
license: MIT
metadata:
  title: Acquisition Screen
  summary: First-pass screen of a small business for sale, with earnings sanity checks, red flags, a rough valuation band, and a pass or dig-deeper call.
  category: operations
  tags: [acquisitions, deals, valuation, sde, small-business]
  version: "1.0.0"
  author: Austin Christensen
  publisher: Christensen Equity
  related: [due-diligence-checklist, ops-leak-audit, decision-memo, revenue-model]
---

# Acquisition Screen

Listings are marketing documents. The seller and broker want the highest price, so the numbers are presented in their best light. This skill reads a deal the way a buyer should: assume the earnings are overstated until shown otherwise, find the reasons to walk away early, and spend diligence money only on deals that survive.

Most deals should be passed on at this stage. That is the point.

## When to use

- The user shares a listing, teaser, CIM, or a P&L from a seller.
- The user wants to compare several opportunities quickly or decide whether to sign an NDA, call the broker, or request more information.

## Inputs

- The listing or document (asking price, revenue, SDE or EBITDA, industry, location, years in business, reason for sale, staff, real estate, inventory).
- Optional: the user's buy box (industry, size, geography, how hands-on they want to be, financing plan such as an SBA loan, seller note, or cash).

## Workflow

1. **Extract the facts** into a table: asking price, revenue, stated earnings (and whether it is SDE or EBITDA), multiple implied by the ask, years of history provided, employees, what is included (inventory, real estate, equipment, AR), reason for selling.
2. **Check the earnings definition.** SDE includes one owner's salary and benefits; EBITDA assumes a paid manager. A buyer who must hire a manager should value on EBITDA, which is SDE minus a market salary for that role. State which you used.
3. **Interrogate the add-backs.** For each one, label it *credible* (a true one-time expense, the owner's own compensation), *questionable* (recurring "one-time" items, family on payroll who do real work, deferred maintenance), or *not acceptable* (cash income "not on the books", personal expenses with no evidence). Recompute earnings with only credible add-backs. Unreported cash income cannot be financed or verified; treat it as zero.
4. **Look at the trend.** Three years of revenue and earnings if available. Declining earnings plus a high multiple is the classic trap. A sudden jump in the sale year deserves a question.
5. **Score the risk factors**, each low / medium / high with a one-line reason:
   - Customer concentration (does any customer exceed roughly 10–15% of revenue?)
   - Owner dependence (relationships, licenses, technical skill, or sales sitting with the owner)
   - Key-employee dependence
   - Revenue quality (recurring or contracted vs. one-off project work)
   - Industry headwinds, regulation, licensing that may not transfer
   - Capital needs (equipment age, deferred capex, working capital swings)
   - Lease, location, and landlord risk
   - Supplier or platform dependence (one distributor, one marketplace, one ad channel)
6. **List the red flags** found and the questions to ask the broker to resolve each.
7. **Build a rough valuation band.** Apply a low / mid / high multiple to the *adjusted* earnings, and state why the business sits where it does in the band given the risk factors. Present multiples only as rough rules of thumb that vary widely by industry, size, market conditions, and deal structure; tell the user to check them against current comparable sales and a broker, banker, or valuation professional. Compare the band to the ask.
8. **Sanity-check affordability** if financing is involved: estimate annual debt service at the asking price under the user's assumptions and compare it to adjusted earnings. Note the cushion left for the buyer's own salary and surprises. State every assumption (rate, term, down payment).
9. **Make the call**: *Pass*, *Dig deeper* (with the three questions that would change the answer), or *Strong interest* (rare at this stage).

## Output

```markdown
# Screen: <Business> (<industry>, <location>)

**Call:** Pass | Dig deeper | Strong interest. <one-line reason>
**Ask:** $X · **Stated earnings:** $Y (SDE|EBITDA) · **Implied multiple:** Z×
**Adjusted earnings:** $A · **Rough value band:** $L to $H (assumptions below)

## Snapshot
## Earnings adjustments
| Add-back | Amount | Verdict | Why |
## Risk factors
| Factor | Rating | Note |
## Red flags and questions for the broker
## Valuation band and assumptions
## Debt service check (if financed)
## What would change the call
```

> This is a screening opinion based on seller-provided information, not investment, legal, tax, or valuation advice.

## Guardrails

- Never present a multiple or market statistic as fact. Label ranges as rules of thumb and say what to verify.
- Treat every seller number as unverified until diligence. Say "stated" and "adjusted", never "actual".
- Do not reward vague reasons for sale ("retiring" is fine; "pursuing other interests" with declining numbers is a question).
- Do not do the user's thinking on fit: if their buy box was not given, note where fit matters instead of assuming.
- Recommend that a CPA, attorney, and lender review before any LOI. Say it once, plainly.

## Handoff

On "dig deeper", draft the broker questions, then use `due-diligence-checklist` after an LOI. Use `ops-leak-audit` to find upside the current owner is leaving on the table, and `decision-memo` to document the final go or no-go.
