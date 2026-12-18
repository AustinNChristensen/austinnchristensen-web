---
name: pure-module-boundaries
description: Design and enforce pure, independent modules with one-way import boundaries. Use when creating or extracting a module, adding an import between modules, or fixing a failing boundary test.
license: MIT
metadata:
  title: Pure Module Boundaries
  summary: Keep domain logic in pure, versioned modules with one-way imports, and enforce the boundaries with tests instead of code review.
  category: app-architecture
  tags: [architecture, modules, testing, typescript, boundaries]
  version: "1.0.0"
  author: Austin Christensen
  publisher: Christensen Equity
  related: [tech-spec, review-to-prs, pr-description]
---

# Pure Module Boundaries

Split domain logic into small **pure modules**: plain data in, plain data out, a versioned contract, and no knowledge of the app around them. Each one is testable from JSON fixtures, reusable, and liftable behind HTTP later. The app depends on modules; modules never depend on the app.

Before changing a module, find the project's own record of this design (an architecture doc, a module registry, the module's owning spec) and follow it where it is more specific than this skill.

## 1. Where code goes

| The code... | Put it in |
| --- | --- |
| A calculation, evaluator, classifier, vocabulary or transform with no I/O | a pure module, e.g. `src/<module>/` |
| Loads a module's inputs, persists its outputs, or is a shared use case with DB/network I/O | a server command or adapter layer |
| Parses a request, checks auth, rate limits, validates input | the route/controller |
| Runs in the background | a job, which calls the same server commands |
| Caches server state for the UI | the client data layer (hooks, stores) |

A module never fetches its own facts. An adapter loads them and passes them in. A server command may call a module; a module may not call a server command.

## 2. Import rules

Dependencies point one way: **app (routes, pages, hooks, jobs, server code, lib) → pure modules → lower pure modules → a pinned package or two (e.g. a schema library).** Never back up the chain.

Inside a module (test files excepted):

- Import only: its own folder, other modules on its explicit allow list, a small shared errors file, and pinned packages.
- Never import app code: lib/server/shared/UI/hooks/services/jobs, the module registry, the logger, the database client, the error tracker, the module runtime.
- No ambient inputs: no environment variables, network calls, clock reads (`Date.now()`, `new Date()` with no argument), randomness, console output, or module-level mutable state. Take "now", time zones and config as parameters.
- Type-only imports count. They still couple the contract, so the boundary walker follows them.
- Module-to-module imports go only through an explicit, sorted allow list, and only to modules that have their own boundary test. Adding an entry is a reviewed architecture change with its reason stated. No cycles. If two modules need the same piece, move it down into a shared leaf module; never import sideways to get it.

From app code into a module:

- Import the module by its folder (`@/money`), never its internals. `index.ts` is the only public surface: explicit named exports, no `export *`, a contract/version comment at the top.
- If you need something that isn't exported, export it from `index.ts`. The one exception is an impure adapter helper the folder hosts outside its pure graph, deliberately not exported from `index.ts` (e.g. a clock adapter that only routes and jobs use).
- When a module is a service-like engine, give app code one adapter file that talks to it, so swapping in-process for HTTP touches one place.

## 3. Enforce it with tests, not review

Give every module a `__tests__/boundary.test.ts` built on one shared walker:

- Start from every top-level module file and walk imports transitively, type-only included.
- Fail on: a reached file outside the module, its allowed modules and pinned shared files; a package not on the allow list; an unresolved import; `export *` in `index.ts`; and any forbidden text (`process.env`, `fetch(`, `Date.now(`, `new Date()`, `console.`, top-level `let`).
- Stop the walk at an allowed module's edge; that module's own boundary test covers its inside.

```ts
describePureModuleBoundary({
  module: "goal-progress",
  allowedModules: ["money"],   // sorted, unique, each has index.ts
  allowedPackages: ["zod"],
  allowedFiles: [],            // pinned pure shared files
});
```

Add a repo-wide quality test that, for every registered module, checks: the boundary test exists; contract modules have a contract test and golden JSON fixtures; module tests run in the server/node test project; error codes are declared; versions in code match the registry; and module source never touches the logger, error tracker, DB client, runtime or env.

Add a **ratchet** for app code: an adapter that imports a runtime value from a registered module without going through the module runner is a "direct call site". Keep an allowlist of today's sites that may only shrink.

Fix the code, not the guard. Never widen an allow list, allowlist or baseline just to get green. If a widening is right, it is its own reviewed change with the reason written down.

## 4. Registry, errors and observability

Pure modules cannot log, so the adapter side reports for them:

- **Registry.** One file lists every module: stable kebab-case name, folder, kind (`pure` or `adapter`), integer contract version, engine version stamp, owning spec. Import the version constants from the module so the registry cannot drift. The registry imports modules; modules never import the registry.
- **Error codes.** Each module declares its codes once (`defineModuleErrors("foo", [...])`) and throws coded errors. Codes are SCREAMING_SNAKE and permanent: retire a code, never rename or reuse it. A schema failure is a common `CONTRACT_INVALID`. Messages never interpolate input. `details` holds only ids, counts, field paths and enum values, never personal data or free text.
- **Versions.** Bump the contract version on a breaking request/response change. Change the engine version whenever outputs may change, and stamp it on any stored decision so rows can be matched to the code that made them.
- **Runner.** Adapters call modules through one runner (`invokeModule`) that times the call, logs one line with module, operation, outcome, error code, duration and an input *digest* (never the input), and sends failures to the error tracker grouped by module and code. In `blocking` mode it rethrows the original error unchanged. In `advisory` mode it never throws and returns `{ ok, outcome, value | code }`. Use advisory for checks that should guide rather than block. Module calls are synchronous.

## Workflow

Creating or extracting a module:

1. Create the folder with `index.ts` (named exports, contract comment) and logic files. Validate inputs at the edge with a schema; return plain objects.
2. Add the boundary test with the smallest possible allow lists.
3. Make sure the module's tests run in the node/server test environment, not the browser one.
4. Unit tests need no mocks: plain inputs in, assertions on outputs. Add a determinism check (run on deep-frozen input; a write throws, and the output is the same twice). JSON contracts get golden request/response pairs with a documented regenerate flag, and the diff gets reviewed.
5. When moving code out of a shared folder, leave the old path as a one-line re-export ("moved to @/<module>; import from there"), pin it with a parity test, switch callers, and delete the shim once no open branch needs it.
6. If the module produces both a database filter and an in-memory predicate for the same rule, add an integration test against a real database proving they select the same rows.
7. Record the module (responsibility, allowed dependencies, where it moved from) in the architecture doc in the same change.

### Validate

Run the module's tests, its boundary test, the repo-wide module quality test, any parity tests for moved code, then typecheck and lint.

## Guardrails

- Fix the code, not the guard. Never widen an allow list, allowlist or baseline just to get a green build; a justified widening is its own reviewed change with the reason written down.
- Modules never import app code, the registry, the logger, the database client or the error tracker, and never read env, the clock, randomness or the network.
- Error messages never interpolate input, and error `details` never carry personal data or free text.
- Retire error codes; never rename or reuse them.
- Do not delete a re-export shim while an open branch still imports the old path.

## Common failures

- **Boundary walk reaches a file outside the module:** the module imported app code or an unlisted module. Pass the value in as a parameter, or move the shared piece down into a leaf.
- **Forbidden clock/env use:** take the value as an input; the adapter reads the clock or config.
- **Module tests run in the browser environment:** add the folder to the server test project and exclude it from the browser one.
- **Direct-call ratchet fails:** a route or job imported a registered module without the runner. Wrap the call instead of allowlisting it.
- **Another module's boundary test breaks after your change:** it pins every file it reaches, and you added an import to shared code it walks. Prefer not adding it; otherwise update that pin on purpose.
