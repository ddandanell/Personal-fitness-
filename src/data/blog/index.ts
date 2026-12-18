import type { BlogPost, BlogPostRecord } from './types'
import records from './posts.json' with { type: 'json' }
import { isNoindexPath } from '../publicOffer'

const bodies = import.meta.glob('./bodies/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

function loadBody(file: string) {
  const body = bodies['./bodies/' + file]
  if (!body) throw new Error('Missing blog body ' + file)
  return body
}

export const blogPosts: BlogPost[] = (records as BlogPostRecord[]).map((record) => ({
  ...record,
  lang: record.lang ?? 'en',
  body: loadBody(record.bodyFile),
}))

export const indexableBlogPosts: BlogPost[] = blogPosts.filter((post) => !isNoindexPath('/resources/' + post.slug))

export function getBlogPost(slug: string) {
  return blogPosts.find((item) => item.slug === slug)
}

export function relatedPosts(slug: string) {
  const current = getBlogPost(slug)
  if (!current) return indexableBlogPosts.slice(0, 3)
  return indexableBlogPosts.filter((item) => item.slug !== slug && (item.service === current.service || item.city === current.city || item.service === 'Booking')).slice(0, 4)
}
