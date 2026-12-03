import { type Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { marked } from 'marked'

import { Container } from '@/components/Container'
import { Prose } from '@/components/Prose'
import { CommandBlock } from '@/components/skills/CopyButton'
import {
  REPO,
  categoryName,
  getAllSkills,
  getSkill,
  installCommand,
} from '@/lib/skills'

export const dynamicParams = false

export function generateStaticParams() {
  return getAllSkills().map((s) => ({ slug: s.name }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const skill = getSkill(params.slug)
  if (!skill) return {}
  return {
    title: `${skill.title} skill`,
    description: skill.summary,
  }
}

export default function SkillPage({ params }: { params: { slug: string } }) {
  const skill = getSkill(params.slug)
  if (!skill) notFound()

  const html = marked.parse(skill.body, { async: false, gfm: true })
  const related = skill.related.map((r) => getSkill(r)!).filter(Boolean)

  return (
    <Container className="mt-16 lg:mt-32">
      <div className="xl:relative">
        <div className="mx-auto max-w-2xl">
          <Link
            href="/skills"
            className="text-sm font-medium text-zinc-500 transition hover:text-teal-500 dark:text-zinc-400"
          >
            ← All skills
          </Link>

          <header className="mt-8">
            <p className="text-sm font-semibold uppercase tracking-wide text-teal-600 dark:text-teal-400">
              {categoryName(skill.category)}
            </p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">
              {skill.title}
            </h1>
            <p className="mt-6 text-lg text-zinc-600 dark:text-zinc-400">{skill.summary}</p>
            <dl className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-zinc-500 dark:text-zinc-400">
              <div className="flex gap-1"><dt>Skill</dt><dd><code>{skill.name}</code></dd></div>
              <div className="flex gap-1"><dt>Version</dt><dd>{skill.version}</dd></div>
              <div className="flex gap-1"><dt>License</dt><dd>{skill.license}</dd></div>
              <div className="flex gap-1">
                <dt>By</dt>
                <dd>{skill.publisher} · {skill.author}</dd>
              </div>
            </dl>
            {skill.tags.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tags">
                {skill.tags.map((t) => (
                  <li key={t} className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
                    {t}
                  </li>
                ))}
              </ul>
            )}
          </header>

          <section aria-labelledby="install" className="mt-10 rounded-2xl border border-zinc-100 p-6 dark:border-zinc-700/40">
            <h2 id="install" className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Use this skill
            </h2>
            <div className="mt-4 space-y-4">
              <CommandBlock label="Claude Code: install for your user" command={installCommand(skill.name)} />
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Or{' '}
                <a href={`/skills/${skill.name}/SKILL.md`} download className="font-medium text-teal-600 hover:text-teal-500 dark:text-teal-400">
                  download SKILL.md
                </a>{' '}
                and drop it in <code>.claude/skills/{skill.name}/</code> in a project, upload it
                in Claude.ai under Settings → Capabilities → Skills, or{' '}
                <a
                  href={`https://github.com/${REPO}/blob/main/skills/${skill.name}/SKILL.md`}
                  className="font-medium text-teal-600 hover:text-teal-500 dark:text-teal-400"
                >
                  view the source
                </a>
                .
              </p>
            </div>
          </section>

          <section className="mt-6">
            <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">When the agent uses it</h2>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{skill.description}</p>
          </section>

          <Prose className="mt-12" data-mdx-content dangerouslySetInnerHTML={{ __html: html }} />

          {related.length > 0 && (
            <section aria-labelledby="related" className="mt-16 border-t border-zinc-100 pt-10 dark:border-zinc-700/40">
              <h2 id="related" className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                Works well with
              </h2>
              <ul role="list" className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {related.map((r) => (
                  <li key={r.name}>
                    <Link
                      href={`/skills/${r.name}`}
                      className="block rounded-xl p-4 ring-1 ring-zinc-900/5 transition hover:bg-zinc-50 hover:ring-teal-500/40 dark:ring-white/10 dark:hover:bg-zinc-800/50"
                    >
                      <span className="text-sm font-semibold text-zinc-800 dark:text-zinc-100">{r.title}</span>
                      <span className="mt-1 block text-sm text-zinc-600 dark:text-zinc-400">{r.summary}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </Container>
  )
}
