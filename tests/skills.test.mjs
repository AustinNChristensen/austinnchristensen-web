import assert from 'node:assert/strict'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'
import matter from 'gray-matter'

// Validates every skills/<name>/SKILL.md against the Agent Skills format and
// the directory's own rules. Runs without a build: npm run test:skills

const ROOT = 'skills'
const CATEGORIES = [
  'venture-building',
  'marketing-growth',
  'operations',
  'engineering',
  'app-architecture',
  'workflows',
  'agent-ops',
  'productivity',
]
// Anything personal or private that must never ship in a public skill body.
const FORBIDDEN = [
  /\bAustin\b/,
  /\bRachel\b/,
  /\bChris\b/,
  /\bBCH\b/,
  /Backcountry Hunter/i,
  /Points Mafia/i,
  /TrailBooks/i,
  /\bWellth\b/i,
  /Al Dente/i,
  /\bHyatt\b/i,
  /\bCostco\b/i,
  /Better Ops/i,
  /OpenClaw/i,
  /\/Users\//,
  /~\/\.openclaw/,
  /\+?1?[ (-]*\d{3}[) -]*\d{3}-\d{4}\b/, // phone numbers
  /[\w.+-]+@[\w-]+\.[\w.]+/, // email addresses
  // The owner's own identifiers: name, handles, companies, products, past employers.
  /Christensen/i, // publisher/author belong in metadata only, never in skill text
  /AustinNChristensen/i,
  /theAustinNC/i,
  /Smart ?Locker/i,
  /BrandMan/i,
  /HivePlane/i,
  /Discover Financial/i,
  /\bHCSC\b/,
  /Blue Cross/i,
  /Kin \+ Carta/i,
  /\bHarmons\b/i,
  /\bYNAB\b/,
  /QuickBooks/i,
  /\bGH ?101\b/,
  /Salt Lake/i,
  /\bUtah\b/i,
  /\bOmaha\b/i,
  /\bNebraska\b/i,
  /Mountain Time/i,
  /\/home\/\w+/, // absolute home-directory paths
  /~\/(Projects|workspace|Library)\b/,
  /\bmemory\/[\w-]+\.(md|json)\b/, // private agent memory files
  /HEARTBEAT\.md|MEMORY\.md|PROMPT\.md/,
  /iMessage|bluebubbles/i,
  // Anything shaped like a real credential or account identifier.
  /\bsk-[A-Za-z0-9_-]{16,}/, // OpenAI/Anthropic-style keys
  /\b(ghp|gho|ghs|github_pat)_[A-Za-z0-9_]{16,}/, // GitHub tokens
  /\bAKIA[0-9A-Z]{16}\b/, // AWS access keys
  /\bxox[abprs]-[A-Za-z0-9-]{10,}/, // Slack tokens
  /\b(sk|pk|rk)_(live|test)_[A-Za-z0-9]{10,}/, // Stripe keys
  /\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/, // JWTs
  /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
  /\bapp[A-Za-z0-9]{14}\b/, // Airtable base ids
  /\bact_\d{6,}\b/, // Meta ad account ids
  /\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b/, // IP addresses
  /\b[a-z]{20}\.supabase\.co\b/, // Supabase project refs
]

const dirs = readdirSync(ROOT).filter(
  (d) => !d.startsWith('_') && !d.startsWith('.') && statSync(join(ROOT, d)).isDirectory(),
)
const skills = dirs.map((dir) => {
  const raw = readFileSync(join(ROOT, dir, 'SKILL.md'), 'utf8')
  try {
    return { dir, raw, ...matter(raw) }
  } catch (error) {
    return { dir, raw, data: {}, content: '', error }
  }
})
const names = new Set(dirs)
const SKILL_FILES = ['SKILL.md', 'SPEC.md']
// Sections every SPEC.md needs, in this order. SPEC.md is the contract a
// skill is checked against; SKILL.md is the instructions that meet it.
const SPEC_SECTIONS = [
  'Problem',
  'Users and triggers',
  'Inputs',
  'Outputs',
  'Requirements',
  'Non-goals',
  'Guardrails',
  'Acceptance tests',
  'Done when',
  'Changelog',
]

test('the library is large enough to be worth publishing', () => {
  assert.ok(skills.length >= 40, `only ${skills.length} skills`)
})

for (const { dir, data, content, raw, error } of skills) {
  test(`skills/${dir}/SKILL.md is valid`, () => {
    assert.ifError(error)
    assert.equal(data.name, dir, 'name must match folder')
    assert.match(dir, /^[a-z0-9]+(-[a-z0-9]+)*$/)
    assert.ok(dir.length <= 64)
    assert.deepEqual(
      Object.keys(data).sort(),
      ['description', 'license', 'metadata', 'name'],
      'top-level frontmatter keys must stay spec-compliant',
    )
    assert.equal(typeof data.description, 'string')
    assert.ok(data.description.length >= 80 && data.description.length <= 1024, 'description length')
    assert.equal(data.license, 'MIT')

    const m = data.metadata
    assert.equal(typeof m.title, 'string')
    assert.equal(typeof m.summary, 'string')
    assert.ok(m.summary.length <= 170, `summary is ${m.summary.length} chars`)
    assert.ok(CATEGORIES.includes(m.category), `unknown category ${m.category}`)
    assert.ok(Array.isArray(m.tags) && m.tags.length > 0)
    assert.equal(typeof m.version, 'string')
    assert.equal(m.author, 'Austin Christensen')
    assert.equal(m.publisher, 'Christensen Equity')
    for (const rel of m.related ?? []) {
      assert.ok(names.has(rel), `related skill "${rel}" does not exist`)
      assert.notEqual(rel, dir)
    }

    const files = readdirSync(join(ROOT, dir)).sort()
    assert.ok(
      files.every((f) => SKILL_FILES.includes(f)) && files.includes('SKILL.md'),
      `skills hold only SKILL.md plus an optional SPEC.md, so one curl installs them (found ${files.join(', ')})`,
    )
    assert.match(content.trim(), /^# /, 'body starts with an H1')
    assert.match(content, /^## Workflow/m)
    assert.match(content, /^## Guardrails/m)

    const lines = content.split('\n').length
    assert.ok(lines >= 35 && lines <= 220, `body is ${lines} lines`)

    const body = raw.replace(/^---[\s\S]*?\n---\n/, '') + '\n' + data.description + '\n' + m.summary
    for (const pattern of FORBIDDEN) {
      assert.doesNotMatch(body, pattern, `contains private or personal reference ${pattern}`)
    }
  })
}

test('skill names referenced in prose exist', () => {
  // Catches "use `some-skill`" pointing at a skill that is not in the library.
  const ref = /\b(?:use|run|runs|with|via|then|see|into|from|pair|pairs)\s+`([a-z0-9]+(?:-[a-z0-9]+)+)`/gi
  for (const { dir, content } of skills) {
    for (const [, name] of content.matchAll(ref)) {
      assert.ok(names.has(name), `skills/${dir} mentions unknown skill \`${name}\``)
    }
  }
})

for (const dir of dirs.filter((d) => readdirSync(join(ROOT, d)).includes('SPEC.md'))) {
  test(`skills/${dir}/SPEC.md is valid`, () => {
    const raw = readFileSync(join(ROOT, dir, 'SPEC.md'), 'utf8')
    const { data, content } = matter(raw)
    const skill = matter(readFileSync(join(ROOT, dir, 'SKILL.md'), 'utf8')).data
    assert.deepEqual(Object.keys(data).sort(), ['skill', 'skill_version', 'spec_version', 'status'])
    assert.equal(data.skill, dir, 'skill must match folder')
    assert.equal(data.skill_version, skill.metadata.version, 'skill_version must match SKILL.md metadata.version')
    assert.ok(Number.isInteger(data.spec_version) && data.spec_version >= 1)
    assert.ok(['draft', 'stable', 'deprecated'].includes(data.status), `unknown status ${data.status}`)
    assert.match(content.trim(), /^# .+: spec$/m, 'body starts with "# <Title>: spec"')

    const headings = [...content.matchAll(/^## (.+)$/gm)].map((h) => h[1].trim())
    assert.deepEqual(headings, SPEC_SECTIONS, 'SPEC.md sections must match the format, in order')

    const reqs = [...content.matchAll(/^- \*\*(R\d+)\*\*/gm)].map((r) => r[1])
    assert.ok(reqs.length >= 3, 'at least three numbered requirements (R1, R2, ...)')
    const tests = content.split(/^## Acceptance tests$/m)[1].split(/^## /m)[0]
    const rows = tests.split('\n').filter((l) => /^\| T\d+ \|/.test(l))
    assert.ok(rows.length >= 3, 'at least three acceptance tests (T1, T2, ...)')
    for (const r of reqs) {
      const n = Number(r.slice(1))
      const covered = rows.some((row) =>
        [...row.matchAll(/R(\d+)(?:[–-]R(\d+))?/g)].some(([, a, b]) => n >= +a && n <= +(b ?? a)),
      )
      assert.ok(covered, `${r} is not covered by any acceptance test`)
    }

    for (const pattern of FORBIDDEN) {
      assert.doesNotMatch(content, pattern, `contains private or personal reference ${pattern}`)
    }
  })
}
