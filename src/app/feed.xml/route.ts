import assert from 'assert'
import * as cheerio from 'cheerio'
import { Feed } from 'feed'

import { getAllPosts } from '@/lib/articles'

export async function GET(req: Request) {
  let siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || 'https://www.austinchristensen.tech'

  let author = {
    name: 'Austin Christensen',
    email: 'austin@christensen.onl',
  }

  let feed = new Feed({
    title: author.name,
    description:
      'Articles and notes by Austin Christensen on building, buying, and running small software businesses with AI agents.',
    author,
    id: siteUrl,
    link: siteUrl,
    image: `${siteUrl}/favicon.ico`,
    favicon: `${siteUrl}/favicon.ico`,
    copyright: `All rights reserved ${new Date().getFullYear()}`,
    feedLinks: {
      rss2: `${siteUrl}/feed.xml`,
    },
  })

  // Drafts are left out by getAllPosts.
  for (let post of await getAllPosts()) {
    let url = String(new URL(post.href, req.url))
    let html = await (await fetch(url)).text()
    let $ = cheerio.load(html)

    let publicUrl = `${siteUrl}${post.href}`
    let content = $('article').first().find('[data-mdx-content]').first().html()

    assert(typeof content === 'string')

    feed.addItem({
      title: post.title,
      id: publicUrl,
      link: publicUrl,
      description: post.description,
      content,
      author: [author],
      contributor: [author],
      date: new Date(post.date),
    })
  }

  return new Response(feed.rss2(), {
    status: 200,
    headers: {
      'content-type': 'application/xml',
      'cache-control': 's-maxage=31556952',
    },
  })
}
