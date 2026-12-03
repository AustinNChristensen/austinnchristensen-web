---
name: company-namer
description: Generate company, brand, and product name candidates from a concept, drawing on Greek and Latin roots, mythology, the periodic table, Romance languages, and sound symbolism, and present them in tiers with etymology, a sound note, and domain angles. Use when the user says "name this", "naming ideas", "company name", "brand name", "product name", "what should I call it", or when a venture reaches its naming stage. Gives availability signals only; it is not a trademark search or legal clearance.
license: MIT
metadata:
  title: Company Namer
  summary: Tiered name ideas with etymology and sound notes, drawn from classical roots, myth, elements, and Romance languages.
  category: venture-building
  tags: [naming, branding, domains, etymology]
  version: "1.0.0"
  author: Austin Christensen
  publisher: Christensen Equity
  related: [brand-spec, define-icp, offer-design]
---

# Company Namer

Turn a description of a business into a short list of strong name candidates, each with a story behind it. Fifteen great names beat forty forgettable ones.

## When to use

- The user describes a concept, product, or vibe and wants names.
- A venture is at its naming stage after the offer is set.
- The user has a working name and wants alternatives or a gut check.

## Inputs

- What the business does, for whom, and the feeling it should give (from `02-icp.md` and `04-offer.md` if present).
- Constraints: length, languages to avoid, must-have domain extension, names already rejected.

## Sound profiles

Pick one before generating, and state it. Sounds carry meaning across languages (the "bouba/kiki" effect: rounded sounds feel soft, spiky sounds feel sharp).

| Profile | Lean on | Feel |
|---|---|---|
| Fast / technical | K, T, X, Z, short "i" and "e" | precise, quick, modern |
| Warm / approachable | M, B, L, W, open "o" and "u" | friendly, safe, human |
| Premium / luxury | L, S, V, long vowels, soft endings | elegant, calm, expensive |
| Power / authority | hard G, D, R, strong stressed first syllable | solid, dependable, bold |
| Trust / clarity | N, D, clean two-syllable rhythm | neutral, reliable, clear |

Short names (one or two syllables) with a stressed first syllable are easiest to say, spell, and remember.

## Workflow

1. **Read the concept.** Industry, audience, what it does, and the emotional promise.
2. **Choose and state the sound profile** from the table above.
3. **Mine sources** for the two or three most relevant themes (speed, growth, light, protection, craft):
   - Greek and Latin roots, prefixes, and suffixes.
   - Greek and Roman gods, heroes, creatures, and places (watch for overused ones).
   - Elements of the periodic table and the stories behind their names.
   - Spanish, French, Italian, Portuguese, and Romanian words for the theme.
4. **Search the web** for fresh angles: "<concept> etymology", "<concept> Greek root", "<concept> in Italian", "<concept> mythology figure".
5. **Generate 20 to 30 raw candidates**, then cut to the best 15 to 20. Drop anything that fights the sound profile.
6. **Check obvious conflicts.** Note names that are already major brands, and say plainly that this is not a trademark search.
7. **Note domain angles** for finalists (.com, .co, .app, .io, or a short prefix such as "get" or "use"). If you can check availability, label results as signals, not proof.
8. **Present in tiers**, best first.

## Output

State the sound profile and why, then:

- **Tier 1: punchy and short.** One or two syllables, usable today. For each: name, origin, literal meaning, why it fits, sound note.
- **Tier 2: evocative.** More personality, two or three syllables. Same fields.
- **Tier 3: compounds and coinages.** Blends, portmanteaus, modified roots. Name, construction (e.g. "lumen + ara"), why it fits.
- **Deep cuts.** Three to five surprising options from an unexpected source.
- **Top 3 recommendation** with domain notes.

Write to `ventures/<slug>/05-name.md` if the user keeps a ventures folder.

## Guardrails

- Every name needs its origin, literal meaning, and a one-line sound note.
- No filler suffixes ("-ly", "-ify", "Co", "AI", "App", "Tech") unless the user asks.
- Check for negative meanings or slang in major languages before recommending a finalist.
- Availability checks are signals only. Tell the user to run a real trademark search and check the relevant registries before committing.
- Do not register domains or handles on the user's behalf without explicit approval.

## Handoff

The chosen name goes into `brand-spec`, which builds the positioning, voice, and visual identity around it.
