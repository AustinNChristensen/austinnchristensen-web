import { type Metadata } from 'next'
import Link from 'next/link'

import { Container } from '@/components/Container'
import { CommandBlock } from '@/components/skills/CopyButton'
import { SkillsBrowser } from '@/components/skills/SkillsBrowser'
import {
  AUTHOR,
  CATEGORIES,
  MARKETPLACE_NAME,
  PLUGIN_NAME,
  PUBLISHER,
  REPO,
  categoryName,
  getAllSkills,
} from '@/lib/skills'
import { pageMetadata } from '@/lib/metadata'

const baseMetadata = pageMetadata({
  title: 'Skills Library',
  description:
    'A free, open library of AI agent skills from Christensen Equity, built by Austin Christensen: playbooks for launching, marketing, and operating software businesses with agents.',
  path: '/skills',
})

export const metadata: Metadata = {
  ...baseMetadata,
  alternates: {
    ...baseMetadata.alternates,
    types: { 'application/json': '/skills/index.json' },
  },
}

export default function SkillsPage() {
  const skills = getAllSkills()
  const categories = CATEGORIES.map((c) => ({
    slug: c.slug,
    name: c.name,
    count: skills.filter((s) => s.category === c.slug).length,
  })).filter((c) => c.count > 0)

  return (
    <Container className="mt-16 sm:mt-32">
      <header className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-teal-600 dark:text-teal-400">
          {PUBLISHER} · Skills Library
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">
          Agent skills for people who build and run businesses.
        </h1>
        <p className="mt-6 text-base text-zinc-600 dark:text-zinc-400">
          {skills.length} free, open-source playbooks from {PUBLISHER} for
          validating ideas, launching products, running outbound, shipping code
          with agents, and operating the business afterward. Each one is a
          single <code>SKILL.md</code> that works in Claude Code, Claude.ai,
          and any agent that reads the open Agent Skills format.
        </p>
        <p className="mt-4 text-sm text-zinc-500 dark:text-zinc-400">
          Built and maintained by{' '}
          <Link href="/about" className="font-medium text-teal-600 hover:text-teal-500 dark:text-teal-400">
            {AUTHOR}
          </Link>
          , a builder and operator who uses these every week. MIT licensed:
          copy, fork, and adapt them.
        </p>
      </header>

      <section aria-labelledby="install-all" className="mt-12 max-w-2xl rounded-2xl border border-zinc-100 p-6 dark:border-zinc-700/40">
        <h2 id="install-all" className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
          Install the whole library in Claude Code
        </h2>
        <div className="mt-4 space-y-4">
          <CommandBlock label="1. Add the marketplace" command={`/plugin marketplace add ${REPO}`} />
          <CommandBlock label="2. Install the skills" command={`/plugin install ${PLUGIN_NAME}@${MARKETPLACE_NAME}`} />
        </div>
        <p className="mt-4 text-xs text-zinc-500 dark:text-zinc-400">
          Want just one? Each skill page has a one-line install and a raw{' '}
          <code>SKILL.md</code> download. Agents can read the full catalog at{' '}
          <a href="/skills/index.json" className="text-teal-600 dark:text-teal-400">/skills/index.json</a>.
        </p>
      </section>

      <div className="mt-16 sm:mt-20">
        <SkillsBrowser
          categories={categories}
          skills={skills.map((s) => ({
            name: s.name,
            title: s.title,
            summary: s.summary,
            category: s.category,
            categoryName: categoryName(s.category),
            tags: s.tags,
          }))}
        />
      </div>
    </Container>
  )
}
