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
]

const dirs = readdirSync(ROOT).filter(
  (d) => !d.startsWith('_') && !d.startsWith('.') && statSync(join(ROOT, d)).isDirectory(),
)
const skills = dirs.map((dir) => {
  const raw = readFileSync(join(ROOT, dir, 'SKILL.md'), 'utf8')
  return { dir, raw, ...matter(raw) }
})
const names = new Set(dirs)

test('the library is large enough to be worth publishing', () => {
  assert.ok(skills.length >= 40, `only ${skills.length} skills`)
})

for (const { dir, data, content, raw } of skills) {
  test(`skills/${dir}/SKILL.md is valid`, () => {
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

    assert.deepEqual(readdirSync(join(ROOT, dir)), ['SKILL.md'], 'skills must be single-file so one curl installs them')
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
