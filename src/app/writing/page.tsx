import { type Metadata } from 'next'

import { Card } from '@/components/Card'
import { SimpleLayout } from '@/components/SimpleLayout'
import { type PostWithSlug, getAllArticles, getAllNotes } from '@/lib/articles'
import { formatDate } from '@/lib/formatDate'
import { pageMetadata } from '@/lib/metadata'

const DESCRIPTION =
  'Articles and short notes on building, buying, and running small software businesses with AI agents, plus the playbooks behind them.'

function PostRow({ post }: { post: PostWithSlug }) {
  return (
    <article className="md:grid md:grid-cols-4 md:items-baseline">
      <Card className="md:col-span-3">
        <Card.Title href={post.href}>{post.title}</Card.Title>
        <Card.Eyebrow
          as="time"
          dateTime={post.date}
          className="md:hidden"
          decorate
        >
          {formatDate(post.date)}
        </Card.Eyebrow>
        <Card.Description>{post.description}</Card.Description>
        <Card.Cta>{post.kind === 'note' ? 'Read note' : 'Read article'}</Card.Cta>
      </Card>
      <Card.Eyebrow
        as="time"
        dateTime={post.date}
        className="mt-1 hidden md:block"
      >
        {formatDate(post.date)}
      </Card.Eyebrow>
    </article>
  )
}

function PostSection({
  id,
  title,
  intro,
  posts,
}: {
  id: string
  title: string
  intro: string
  posts: PostWithSlug[]
}) {
  if (posts.length === 0) return null
  return (
    <section aria-labelledby={id} className="mt-16 first:mt-0 sm:mt-20">
      <div className="max-w-2xl">
        <h2
          id={id}
          className="text-sm font-semibold uppercase tracking-wide text-zinc-800 dark:text-zinc-100"
        >
          {title}
        </h2>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{intro}</p>
      </div>
      <div className="mt-10 md:border-l md:border-zinc-100 md:pl-6 md:dark:border-zinc-700/40">
        <div className="flex max-w-3xl flex-col space-y-16">
          {posts.map((post) => (
            <PostRow key={post.href} post={post} />
          ))}
        </div>
      </div>
    </section>
  )
}

export async function generateMetadata(): Promise<Metadata> {
  // Keep the index out of search results until there is something on it.
  const [articles, notes] = await Promise.all([getAllArticles(), getAllNotes()])
  return pageMetadata({
    title: 'Writing',
    description: DESCRIPTION,
    path: '/writing',
    noindex: articles.length + notes.length === 0,
  })
}

export default async function WritingIndex() {
  const [articles, notes] = await Promise.all([getAllArticles(), getAllNotes()])
  const empty = articles.length + notes.length === 0

  return (
    <SimpleLayout
      title="Writing on building, buying, and running small software businesses."
      intro="Long-form articles when an idea needs room, and short notes for everything in between. Most of it starts as a post on X; this is where it lives for good."
    >
      {empty ? (
        <p className="text-base text-zinc-600 dark:text-zinc-400">
          The first posts are on the way.
        </p>
      ) : (
        <>
          <PostSection
            id="articles"
            title="Articles"
            intro="Long-form playbooks and lessons."
            posts={articles}
          />
          <PostSection
            id="notes"
            title="Notes"
            intro="Short takes, usually the home for an X post or thread."
            posts={notes}
          />
        </>
      )}
    </SimpleLayout>
  )
}
