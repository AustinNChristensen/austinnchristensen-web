'use client'

import { useContext } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

import { AppContext } from '@/app/providers'
import { Container } from '@/components/Container'
import { Prose } from '@/components/Prose'
import type { Post, PostKind } from '@/lib/articles'
import { formatDate } from '@/lib/formatDate'
import { SITE_NAME, SITE_URL } from '@/lib/metadata'

function ArrowLeftIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path
        d="M7.25 11.25 3.75 8m0 0 3.5-3.25M3.75 8h8.5"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function postJsonLd(post: Post, url: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    url,
    mainEntityOfPage: url,
    author: { '@type': 'Person', name: SITE_NAME, url: SITE_URL },
  }
}

/**
 * Layout for an article or a note. Each page.mdx renders it with its own
 * `post` export and slug, e.g.
 *   export default (props) => <ArticleLayout post={post} kind="article" slug="my-post" {...props} />
 */
export function ArticleLayout({
  post,
  kind = 'article',
  slug,
  children,
}: {
  post: Post
  kind?: PostKind
  slug: string
  children: React.ReactNode
}) {
  let router = useRouter()
  let { previousPathname } = useContext(AppContext)
  let url = `${SITE_URL}/${kind === 'note' ? 'notes' : 'articles'}/${slug}`

  return (
    <Container className="mt-16 lg:mt-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(postJsonLd(post, url)),
        }}
      />
      <div className="xl:relative">
        <div className="mx-auto max-w-2xl">
          {previousPathname ? (
            <button
              type="button"
              onClick={() => router.back()}
              aria-label="Go back"
              className="group mb-8 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md shadow-zinc-800/5 ring-1 ring-zinc-900/5 transition lg:absolute lg:-left-5 lg:-mt-2 lg:mb-0 xl:-top-1.5 xl:left-0 xl:mt-0 dark:border dark:border-zinc-700/50 dark:bg-zinc-800 dark:ring-0 dark:ring-white/10 dark:hover:border-zinc-700 dark:hover:ring-white/20"
            >
              <ArrowLeftIcon className="h-4 w-4 stroke-zinc-500 transition group-hover:stroke-zinc-700 dark:stroke-zinc-500 dark:group-hover:stroke-zinc-400" />
            </button>
          ) : (
            <Link
              href="/writing"
              className="group mb-8 inline-flex items-center gap-2 text-sm font-medium text-zinc-500 transition hover:text-teal-500 dark:text-zinc-400"
            >
              <ArrowLeftIcon className="h-4 w-4 stroke-current" />
              All writing
            </Link>
          )}
          {post.draft && (
            <p className="mb-8 rounded-md bg-amber-50 px-4 py-3 text-sm text-amber-800 ring-1 ring-amber-200 dark:bg-amber-400/10 dark:text-amber-300 dark:ring-amber-400/20">
              Draft: this post is not listed on the site or in the feed yet.
            </p>
          )}
          <article>
            <header className="flex flex-col">
              <h1 className="mt-6 text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">
                {post.title}
              </h1>
              <p className="order-first flex items-center text-base text-zinc-400 dark:text-zinc-500">
                <span className="h-4 w-0.5 rounded-full bg-zinc-200 dark:bg-zinc-500" />
                <span className="ml-3">
                  {kind === 'note' ? 'Note' : 'Article'} ·{' '}
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                </span>
              </p>
            </header>
            <Prose className="mt-8" data-mdx-content>
              {children}
            </Prose>
          </article>
          <footer className="mt-16 border-t border-zinc-100 pt-8 text-sm text-zinc-600 dark:border-zinc-700/40 dark:text-zinc-400">
            {post.xUrl ? (
              <a
                href={post.xUrl}
                target="_blank"
                rel="noopener"
                className="font-medium text-teal-500 hover:text-teal-600"
              >
                Discuss this on X
              </a>
            ) : (
              <a
                href="https://x.com/theAustinNC"
                target="_blank"
                rel="noopener"
                className="font-medium text-teal-500 hover:text-teal-600"
              >
                Follow along on X
              </a>
            )}{' '}
            · <Link href="/writing" className="hover:text-teal-500">More writing</Link>
          </footer>
        </div>
      </div>
    </Container>
  )
}
