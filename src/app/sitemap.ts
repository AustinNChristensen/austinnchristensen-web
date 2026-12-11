import { type MetadataRoute } from 'next'

import { getAllPosts } from '@/lib/articles'
import { SITE_URL } from '@/lib/metadata'
import { getAllSkills } from '@/lib/skills'

const STATIC_PATHS = [
  '/',
  '/about',
  '/projects',
  '/skills',
  '/newsletter',
  '/uses',
  '/contact',
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPosts()

  return [
    ...STATIC_PATHS.map((path) => ({
      url: `${SITE_URL}${path === '/' ? '' : path}`,
      changeFrequency: 'monthly' as const,
      priority: path === '/' ? 1 : 0.8,
    })),
    ...getAllSkills().map((skill) => ({
      url: `${SITE_URL}/skills/${skill.name}`,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    ...(posts.length > 0
      ? [
          {
            url: `${SITE_URL}/writing`,
            lastModified: new Date(posts[0].date),
            changeFrequency: 'weekly' as const,
            priority: 0.8,
          },
          ...posts.map((post) => ({
            url: `${SITE_URL}${post.href}`,
            lastModified: new Date(post.date),
            priority: post.kind === 'article' ? 0.7 : 0.5,
          })),
        ]
      : []),
  ]
}
