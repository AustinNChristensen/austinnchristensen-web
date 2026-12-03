---
name: trip-planner
description: "Plan a trip end to end: capture the fixed facts (travelers, dates, flights, lodging, events), compare door-to-door transport options with cost ranges and failure modes, shortlist lodging, restaurants, and activities with live-verified details, and produce a trip doc plus a one-page reference sheet for the group. Use when the user says \"plan this trip\", \"make a trip doc\", \"best way to get from the airport\", \"what should we do in <city>\", \"find restaurants\", or \"make a reference sheet for everyone\". It researches and recommends; it does not book, pay, or message hotels and venues without explicit approval."
license: MIT
metadata:
  title: Trip Planner
  summary: Build a trip doc, compare door-to-door transport, verify live details, and give one clear recommendation plus a shareable reference sheet.
  category: productivity
  tags: [travel, itinerary, logistics, planning]
  version: "1.0.0"
  author: Austin Christensen
  publisher: Christensen Equity
  related: [decision-memo, promise-ledger]
---

# Trip Planner

Good trip planning is logistics first, inspiration second. Lock down what is fixed, model the transport between fixed points, verify anything that changes, and give the user one clear call instead of a spreadsheet.

## When to use

- The user is planning a trip, or has one booked and wants it organized.
- The user is deciding between transport, lodging, or activity options.
- The user wants a shareable itinerary or reference sheet for other travelers.

## Workflow

1. **Gather the hard facts first.**
   - Travelers, including kids, pets, mobility needs, or anyone joining partway.
   - Dates and time zones.
   - Flights: airports, arrival and departure times.
   - Lodging: addresses, check-in and check-out times.
   - Fixed events: weddings, meetings, shows, tours, reservations.
   - Friction factors: luggage, formal clothes, car seats, whether anyone at the destination has a car.

   If a missing detail would change the recommendation, ask one concise question. Otherwise state the assumption and continue.
2. **Create or update the trip doc** (see Output). Keep it scannable; it is a working document, not a travel blog.
3. **Model transport door to door.** Compare complete chains, not single legs: airport to lodging, lodging to each fixed event, between cities, and back to the airport. For each option estimate:
   - total cost range, including parking, tolls, fuel, fees, and surge risk
   - number of hand-offs and coordination points
   - failure modes (late flight, tired travelers, heavy bags, late-night returns)
   - comfort
4. **Apply the transport heuristic.**
   - **Rental car** when there are several suburban or rural legs, fixed event times, luggage, or family logistics, and parking is easy. Return it before entering a dense downtown unless there is a reason to keep it.
   - **Rideshare or private car** for one or two simple legs, heavy luggage, or late-night returns.
   - **Transit** when it is direct, bags are light, timing is flexible, and nobody is exhausted.
   - Ask whether anyone at the destination has a car. That single fact can collapse several legs.
5. **Verify live details** for anything the recommendation depends on: rental prices and pickup rules, rideshare estimates, transit fares and schedules, restaurant hours and reservation availability, venue addresses, parking, and weather for outdoor plans. Prefer official sources (airlines, hotels, transit agencies, venues). Note the date you checked.
6. **Recommend one option.** Lead with the call, then why it wins, the cost range, what not to do, the one caveat that could flip it, and the next action (book, reserve, call).
7. **Make shareable artifacts on request**: a one-page itinerary, a reference sheet with addresses and times, a restaurant shortlist, a packing list.

## Output

The trip doc, named like `<Destination> - YYYY-MM-DD to YYYY-MM-DD.md`:

```markdown
# <Destination>: <dates>
**Travelers:** · **Goal / vibe:**

## Confirmed itinerary (day by day, local times)
## Flights
## Lodging
## Fixed events
## Ground transport (recommendation + why)
## Food and reservations
## Things to do
## Open decisions
## To book or confirm (checklist)
## Packing notes
## Verification log (what was checked live, and when)
```

Example recommendation:

> **Best option:** rent a car at the airport for the first three days, return it before heading into the city, then use transit and rideshare.
> **Why:** it covers the airport run, the wedding venue, and the day trip in one move; rideshares for every leg cost about the same with far more coordination.
> **Caveat:** if family at the destination can drive you to the venue, skip the rental.
> **Next:** book the rental by Friday; prices for those dates are climbing.

## Guardrails

- Never book, pay, cancel, or message hotels, airlines, venues, or restaurants without the user's explicit go-ahead. Drafting call scripts and booking notes is fine.
- Do not treat remembered prices, hours, or schedules as current. Verify anything the decision depends on, and say when you could not.
- Keep confirmation numbers, home addresses, and personal details out of anything meant for a wider group unless the user asks.
- Show times in the trip's local time zone and label them; add the user's home time zone where it prevents confusion.
- Optimize for a smooth trip, not the theoretically cheapest one. Name the trade-off when you choose comfort over cost.
