import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'

// Skills live at the repository root in skills/<name>/SKILL.md, so the same
// folder serves the website, the Claude Code plugin marketplace, and anyone
// who clones the repo. Each SKILL.md follows the open Agent Skills format:
// only name, description and license at the top level; everything the
// directory needs sits under `metadata`.

export const SKILLS_DIR = path.join(process.cwd(), 'skills')

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.austinchristensen.tech'

export const PUBLISHER = 'Christensen Equity'
export const AUTHOR = 'Austin Christensen'
export const REPO = 'AustinNChristensen/austinnchristensen-web'
export const MARKETPLACE_NAME = 'christensen-equity'
export const PLUGIN_NAME = 'christensen-equity-skills'

export const CATEGORIES = [
  {
    slug: 'venture-building',
    name: 'Venture Building',
    blurb: 'Take an idea from napkin to a go/no-go decision and a launch plan.',
  },
  {
    slug: 'marketing-growth',
    name: 'Marketing & Growth',
    blurb: 'Ads, outreach, content, and the copy that converts.',
  },
  {
    slug: 'operations',
    name: 'Operations & Deal Flow',
    blurb: 'Run, document, and evaluate businesses like an operator.',
  },
  {
    slug: 'engineering',
    name: 'Engineering',
    blurb: 'Ship reviewable code with agents without losing the plot.',
  },
  {
    slug: 'app-architecture',
    name: 'App Architecture',
    blurb: 'Structure apps so modules stay small, testable, and independent.',
  },
  {
    slug: 'workflows',
    name: 'Workflows',
    blurb: 'Write specs, use them to brief agents, and turn plans into repeatable work.',
  },
  {
    slug: 'agent-ops',
    name: 'AI Agent Ops',
    blurb: 'Design agent workflows and skills that run reliably.',
  },
  {
    slug: 'productivity',
    name: 'Productivity & Knowledge',
    blurb: 'Notes, reviews, research, and personal systems.',
  },
] as const

export type CategorySlug = (typeof CATEGORIES)[number]['slug']

export interface Skill {
  name: string
  title: string
  description: string
  summary: string
  category: CategorySlug
  tags: string[]
  version: string
  license: string
  author: string
  publisher: string
  related: string[]
  featured: boolean
  body: string
  raw: string
  files: string[]
}

export type SkillSummary = Omit<Skill, 'body' | 'raw'>

const NAME_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/
const categorySlugs = new Set<string>(CATEGORIES.map((c) => c.slug))

function listFiles(dir: string, base = dir): string[] {
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .flatMap((entry) => {
      const full = path.join(dir, entry.name)
      return entry.isDirectory()
        ? listFiles(full, base)
        : [path.relative(base, full).split(path.sep).join('/')]
    })
    .sort()
}

function asStringArray(value: unknown): string[] {
  return Array.isArray(value) ? value.map(String) : []
}

export function parseSkill(dirName: string, raw: string, files: string[] = ['SKILL.md']): Skill {
  const { data, content } = matter(raw)
  const meta = (data.metadata ?? {}) as Record<string, unknown>
  const fail = (msg: string) => {
    throw new Error(`skills/${dirName}/SKILL.md: ${msg}`)
  }

  if (data.name !== dirName) fail(`name "${data.name}" must match its folder`)
  if (!NAME_PATTERN.test(dirName) || dirName.length > 64)
    fail('name must be lowercase words joined by hyphens, at most 64 chars')
  if (typeof data.description !== 'string' || !data.description.trim())
    fail('description is required')
  if (data.description.length > 1024) fail('description must be at most 1024 chars')
  if (typeof meta.title !== 'string') fail('metadata.title is required')
  if (typeof meta.summary !== 'string') fail('metadata.summary is required')
  if (typeof meta.category !== 'string' || !categorySlugs.has(meta.category))
    fail(`metadata.category must be one of ${[...categorySlugs].join(', ')}`)

  return {
    name: dirName,
    title: String(meta.title),
    description: String(data.description).trim(),
    summary: String(meta.summary).trim(),
    category: meta.category as CategorySlug,
    tags: asStringArray(meta.tags),
    version: String(meta.version ?? '1.0.0'),
    license: String(data.license ?? 'MIT'),
    author: String(meta.author ?? AUTHOR),
    publisher: String(meta.publisher ?? PUBLISHER),
    related: asStringArray(meta.related),
    featured: meta.featured === true,
    body: content.trim(),
    raw,
    files,
  }
}

let cache: Skill[] | null = null

export function getAllSkills(): Skill[] {
  if (cache) return cache
  const skills = fs
    .readdirSync(SKILLS_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith('_') && !d.name.startsWith('.'))
    .map((d) => {
      const dir = path.join(SKILLS_DIR, d.name)
      const raw = fs.readFileSync(path.join(dir, 'SKILL.md'), 'utf8')
      return parseSkill(d.name, raw, listFiles(dir))
    })
    .sort((a, b) => a.title.localeCompare(b.title))

  const names = new Set(skills.map((s) => s.name))
  for (const skill of skills) {
    for (const rel of skill.related) {
      if (!names.has(rel))
        throw new Error(`skills/${skill.name}: related skill "${rel}" does not exist`)
    }
  }
  cache = skills
  return skills
}

export function getSkill(name: string): Skill | undefined {
  return getAllSkills().find((s) => s.name === name)
}

export function toSummary({ body, raw, ...rest }: Skill): SkillSummary {
  return rest
}

export function categoryName(slug: string): string {
  return CATEGORIES.find((c) => c.slug === slug)?.name ?? slug
}

export function skillUrl(name: string): string {
  return `${SITE_URL}/skills/${name}`
}

export function rawSkillUrl(name: string): string {
  return `${SITE_URL}/skills/${name}/SKILL.md`
}

export function installCommand(name: string): string {
  return `curl -fsSL --create-dirs -o ~/.claude/skills/${name}/SKILL.md ${rawSkillUrl(name)}`
}
