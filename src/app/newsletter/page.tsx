import { type Metadata } from 'next'
import Link from 'next/link'

import {
  NewsletterSignup,
  newsletterEnabled,
} from '@/components/NewsletterSignup/NewsletterSignup'
import { SimpleLayout } from '@/components/SimpleLayout'
import { getAllPosts } from '@/lib/articles'
import { formatDate } from '@/lib/formatDate'
import { pageMetadata } from '@/lib/metadata'

const DESCRIPTION =
  'Operator Notes: how Austin Christensen builds, buys, and runs small software businesses with AI agents, with the playbooks and the numbers. One email every week or two.'

export const metadata: Metadata = pageMetadata({
  title: 'Newsletter',
  description: DESCRIPTION,
  path: '/newsletter',
})

const WHAT_YOU_GET = [
  {
    title: 'The playbooks',
    body: 'The agent skills and workflows I actually run my businesses on, with what changed and why.',
  },
  {
    title: 'The numbers',
    body: 'What shipped, what it cost, and what the metrics did, including the experiments that failed.',
  },
  {
    title: 'The deals',
    body: 'How I screen small software businesses to buy, and what I learned building and selling one.',
  },
]

export default async function Newsletter() {
  const recent = (await getAllPosts()).slice(0, 5)

  return (
    <SimpleLayout
      title="Operator Notes"
      intro="How I build, buy, and run small software businesses with AI agents, with the playbooks and the numbers. One email every week or two. No fluff, unsubscribe any time."
    >
      <div className="grid max-w-5xl grid-cols-1 gap-16 lg:grid-cols-2">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-800 dark:text-zinc-100">
            What you get
          </h2>
          <ul className="mt-6 space-y-6">
            {WHAT_YOU_GET.map((item) => (
              <li key={item.title}>
                <p className="text-base font-semibold text-zinc-800 dark:text-zinc-100">
                  {item.title}
                </p>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                  {item.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-10">
          {newsletterEnabled ? (
            <NewsletterSignup />
          ) : (
            <div className="rounded-2xl border border-zinc-100 p-6 text-sm text-zinc-600 dark:border-zinc-700/40 dark:text-zinc-400">
              <p className="font-semibold text-zinc-900 dark:text-zinc-100">
                Signups open soon.
              </p>
              <p className="mt-2">
                In the meantime, follow along on{' '}
                <a
                  href="https://x.com/theAustinNC"
                  target="_blank"
                  rel="noopener"
                  className="font-medium text-teal-500 hover:text-teal-600"
                >
                  X
                </a>{' '}
                or subscribe to the{' '}
                <a
                  href="/feed.xml"
                  className="font-medium text-teal-500 hover:text-teal-600"
                >
                  RSS feed
                </a>
                .
              </p>
            </div>
          )}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-800 dark:text-zinc-100">
              Recent writing
            </h2>
            {recent.length > 0 ? (
              <ul className="mt-6 space-y-4">
                {recent.map((post) => (
                  <li key={post.href} className="text-sm">
                    <Link
                      href={post.href}
                      className="font-medium text-zinc-800 hover:text-teal-500 dark:text-zinc-100"
                    >
                      {post.title}
                    </Link>
                    <span className="block text-zinc-500 dark:text-zinc-400">
                      <time dateTime={post.date}>{formatDate(post.date)}</time>
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-6 text-sm text-zinc-600 dark:text-zinc-400">
                Past issues will be archived here.
              </p>
            )}
            <Link
              href="/writing"
              className="mt-6 inline-block text-sm font-medium text-teal-500 hover:text-teal-600"
            >
              All writing →
            </Link>
          </div>
        </div>
      </div>
    </SimpleLayout>
  )
}
