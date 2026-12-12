import nextMDX from '@next/mdx'

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'mdx'],
  async redirects() {
    return [
      // The old speaking page now lives on the contact page. A permanent
      // redirect passes any link equity along instead of a temporary 307.
      { source: '/speaking', destination: '/contact', permanent: true },
      // Articles and notes share one index at /writing.
      { source: '/articles', destination: '/writing', permanent: true },
      { source: '/notes', destination: '/writing', permanent: true },
    ]
  },
}

const withMDX = nextMDX({
  extension: /\.mdx?$/,
  options: {
    // Turbopack (the default bundler since Next 16) needs plugins named as
    // strings so they can be passed to the Rust compiler.
    remarkPlugins: ['remark-gfm'],
    rehypePlugins: ['@mapbox/rehype-prism'],
  },
})

export default withMDX(nextConfig)
