import { type Metadata } from 'next'

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.austinchristensen.tech'

export const SITE_NAME = 'Austin Christensen'

// Served by src/app/opengraph-image.tsx. Listed explicitly because a page
// that sets its own `openGraph` drops the file-based image it would inherit.
const SHARE_IMAGE = {
  url: '/opengraph-image',
  width: 1200,
  height: 630,
  alt: 'Austin Christensen - I build, buy, and run small software businesses with AI agents',
}

/**
 * Per-page metadata with a canonical URL and Open Graph tags.
 *
 * Next.js replaces the whole `openGraph` object of a parent layout when a
 * page sets its own, so every field the page needs is set here rather than
 * inherited from the root layout.
 */
export function pageMetadata({
  title,
  description,
  path,
  noindex = false,
}: {
  title?: string
  description: string
  path: string
  noindex?: boolean
}): Metadata {
  const ogTitle = title ? `${title} - ${SITE_NAME}` : undefined
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: 'en_US',
      url: path,
      ...(ogTitle ? { title: ogTitle } : {}),
      description,
      images: [SHARE_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      ...(ogTitle ? { title: ogTitle } : {}),
      description,
      images: [SHARE_IMAGE],
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  }
}

/**
 * Metadata for an article or note page. Drafts are kept out of search.
 */
export function postMetadata(
  post: { title: string; description: string; date: string; draft?: boolean },
  path: string,
): Metadata {
  const base = pageMetadata({
    title: post.title,
    description: post.description,
    path,
    noindex: post.draft,
  })
  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      type: 'article',
      publishedTime: post.date,
      authors: [SITE_NAME],
    },
  }
}
