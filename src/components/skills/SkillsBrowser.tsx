'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import clsx from 'clsx'

export interface BrowserSkill {
  name: string
  title: string
  summary: string
  category: string
  categoryName: string
  tags: string[]
}

export interface BrowserCategory {
  slug: string
  name: string
  count: number
}

export function SkillsBrowser({
  skills,
  categories,
}: {
  skills: BrowserSkill[]
  categories: BrowserCategory[]
}) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<string | null>(null)

  const visible = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean)
    return skills.filter((s) => {
      if (category && s.category !== category) return false
      const haystack = [s.name, s.title, s.summary, s.categoryName, ...s.tags]
        .join(' ')
        .toLowerCase()
      return words.every((w) => haystack.includes(w))
    })
  }, [skills, query, category])

  const chip = (active: boolean) =>
    clsx(
      'rounded-full px-3 py-1 text-sm font-medium ring-1 transition',
      active
        ? 'bg-teal-500 text-white ring-teal-500 dark:bg-teal-400 dark:text-zinc-900 dark:ring-teal-400'
        : 'bg-white text-zinc-700 ring-zinc-900/10 hover:ring-teal-500 dark:bg-zinc-800/50 dark:text-zinc-300 dark:ring-white/10',
    )

  return (
    <div>
      <label htmlFor="skill-search" className="sr-only">
        Search skills
      </label>
      <input
        id="skill-search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={`Search ${skills.length} skills: pricing, outreach, PRs...`}
        className="w-full rounded-md bg-white px-4 py-3 text-sm text-zinc-900 shadow-md shadow-zinc-800/5 ring-1 ring-zinc-900/10 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-teal-500 dark:bg-zinc-700/15 dark:text-zinc-200 dark:ring-zinc-700 dark:placeholder:text-zinc-500 dark:focus:ring-teal-400"
      />
      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        <button type="button" className={chip(category === null)} onClick={() => setCategory(null)} aria-pressed={category === null}>
          All <span className="opacity-60">{skills.length}</span>
        </button>
        {categories.map((c) => (
          <button
            key={c.slug}
            type="button"
            className={chip(category === c.slug)}
            onClick={() => setCategory(category === c.slug ? null : c.slug)}
            aria-pressed={category === c.slug}
          >
            {c.name} <span className="opacity-60">{c.count}</span>
          </button>
        ))}
      </div>

      <p className="mt-8 text-sm text-zinc-500 dark:text-zinc-400" aria-live="polite">
        {visible.length === skills.length
          ? `Showing all ${skills.length} skills`
          : `${visible.length} of ${skills.length} skills`}
      </p>

      <ul role="list" className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((s) => (
          <li key={s.name}>
            <Link
              href={`/skills/${s.name}`}
              className="group flex h-full flex-col rounded-2xl p-6 ring-1 ring-zinc-900/5 transition hover:bg-zinc-50 hover:ring-teal-500/40 dark:ring-white/10 dark:hover:bg-zinc-800/50"
            >
              <span className="text-xs font-medium uppercase tracking-wide text-teal-600 dark:text-teal-400">
                {s.categoryName}
              </span>
              <span className="mt-2 text-base font-semibold text-zinc-800 dark:text-zinc-100">
                {s.title}
              </span>
              <code className="mt-1 text-xs text-zinc-400 dark:text-zinc-500">{s.name}</code>
              <span className="mt-3 flex-auto text-sm text-zinc-600 dark:text-zinc-400">
                {s.summary}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {visible.length === 0 && (
        <p className="mt-10 text-sm text-zinc-600 dark:text-zinc-400">
          No skills match that search.{' '}
          <button type="button" className="font-medium text-teal-600 dark:text-teal-400" onClick={() => { setQuery(''); setCategory(null) }}>
            Clear filters
          </button>
        </p>
      )}
    </div>
  )
}
