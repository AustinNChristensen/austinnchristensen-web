import glob from 'fast-glob'

// Writing on the site comes in two kinds, both written as MDX:
//
// - Articles: long-form posts at src/app/articles/<slug>/page.mdx
// - Notes: short posts (often the home for an X thread) at
//   src/app/notes/<slug>/page.mdx
//
// Each page.mdx exports a `post` object with the fields below. A post with
// `draft: true` still builds at its URL (so it can be previewed), but it is
// left out of every list, the RSS feed and the sitemap, and is marked noindex.

export type PostKind = 'article' | 'note'

export interface Post {
  title: string
  description: string
  author: string
  /** Publish date as YYYY-MM-DD. */
  date: string
  draft?: boolean
  /** Optional link to the matching X post or thread. */
  xUrl?: string
}

export interface PostWithSlug extends Post {
  kind: PostKind
  slug: string
  /** Site-relative URL, e.g. /articles/my-post */
  href: string
}

// Kept for existing imports.
export type ArticleWithSlug = PostWithSlug

const KIND_DIRS: Record<PostKind, string> = {
  article: 'articles',
  note: 'notes',
}

export function postHref(kind: PostKind, slug: string) {
  return `/${KIND_DIRS[kind]}/${slug}`
}

async function importPost(
  kind: PostKind,
  filename: string,
): Promise<PostWithSlug> {
  // Two literal import paths so the bundler can resolve each folder.
  let mod = (
    kind === 'article'
      ? await import(`../app/articles/${filename}`)
      : await import(`../app/notes/${filename}`)
  ) as { post: Post }
  let slug = filename.replace(/\/page\.mdx$/, '')

  return {
    ...mod.post,
    kind,
    slug,
    href: postHref(kind, slug),
  }
}

async function getPosts(kind: PostKind, includeDrafts = false) {
  let filenames = await glob('*/page.mdx', {
    cwd: `./src/app/${KIND_DIRS[kind]}`,
  })
  let posts = await Promise.all(filenames.map((f) => importPost(kind, f)))

  return posts
    .filter((post) => includeDrafts || !post.draft)
    .sort((a, z) => +new Date(z.date) - +new Date(a.date))
}

/** Published long-form articles, newest first. */
export function getAllArticles() {
  return getPosts('article')
}

/** Published notes, newest first. */
export function getAllNotes() {
  return getPosts('note')
}

/** Every published article and note, newest first. */
export async function getAllPosts() {
  let [articles, notes] = await Promise.all([getAllArticles(), getAllNotes()])
  return [...articles, ...notes].sort(
    (a, z) => +new Date(z.date) - +new Date(a.date),
  )
}
