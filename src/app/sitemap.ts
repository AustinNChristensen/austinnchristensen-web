import { type MetadataRoute } from 'next'

import { getAllArticles } from '@/lib/articles'
import { SITE_URL } from '@/lib/metadata'
import { getAllSkills } from '@/lib/skills'

const STATIC_PATHS = ['/', '/about', '/projects', '/skills', '/uses', '/contact']

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getAllArticles()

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
    ...(articles.length > 0
      ? [
          { url: `${SITE_URL}/articles`, priority: 0.7 },
          ...articles.map((article) => ({
            url: `${SITE_URL}/articles/${article.slug}`,
            lastModified: new Date(article.date),
            priority: 0.7,
          })),
        ]
      : []),
  ]
}
