import assert from 'node:assert/strict'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'
import { load } from 'cheerio'

// Run npm run build first: checks the generated pages and downloads.
const OUT = '.next/server/app/skills'
const names = readdirSync('skills').filter((d) => statSync(join('skills', d)).isDirectory())

test('the directory page lists every skill', () => {
  const $ = load(readFileSync(`${OUT}.html`, 'utf8'))
  const hrefs = $('main ul[role="list"] a')
    .map((_, a) => $(a).attr('href'))
    .get()
  assert.deepEqual(new Set(hrefs), new Set(names.map((n) => `/skills/${n}`)))
  assert.match($('main').text(), /Christensen Equity · Skills Library/)
  assert.match($('main').text(), /\/plugin marketplace add AustinNChristensen\/austinnchristensen-web/)
})

test('each skill page renders its content and install command', () => {
  for (const name of names) {
    const $ = load(readFileSync(join(OUT, `${name}.html`), 'utf8'))
    assert.ok($('main h1').first().text().length > 0, name)
    assert.ok($('[data-mdx-content] h2').length >= 2, `${name} body rendered`)
    assert.match($('main').text(), new RegExp(`~/.claude/skills/${name}/SKILL.md`))
  }
})

test('raw SKILL.md downloads are byte-identical to the reviewed source', () => {
  for (const name of names) {
    const served = readFileSync(join(OUT, name, 'SKILL.md.body'), 'utf8')
    assert.equal(served, readFileSync(join('skills', name, 'SKILL.md'), 'utf8'), name)
  }
})

test('index.json catalogs every skill with fetchable links', () => {
  const catalog = JSON.parse(readFileSync(join(OUT, 'index.json.body'), 'utf8'))
  assert.equal(catalog.count, names.length)
  assert.equal(catalog.publisher, 'Christensen Equity')
  for (const s of catalog.skills) {
    assert.ok(names.includes(s.name))
    assert.match(s.skill_md, new RegExp(`/skills/${s.name}/SKILL.md$`))
  }
})
