import { compareDesc, format, parseISO } from 'date-fns'
import readingTime from 'reading-time'

import { allBlogPosts, BlogPost as ContentlayerBlogPost } from '#/.contentlayer/generated'

export type BlogPost = ContentlayerBlogPost & {
  timeToRead: number
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return getAllBlogPosts().find((p) => p.slug === slug)
}

/**
 * Returns all blog posts sorted by date.
 */
export function getAllBlogPosts(): BlogPost[] {
  const posts = allBlogPosts.toSorted((a, b) =>
    compareDesc(new Date(a.publishedAt), new Date(b.publishedAt)),
  )

  return posts.map((post) => {
    const timeToRead = Math.round(readingTime(post.body.code).minutes)

    return {
      ...post,
      timeToRead,
    }
  })
}

function formatDate(dateString: string): string {
  return format(parseISO(dateString), 'MMMM dd, yyyy')
}

export function formatBlogMetadata(post: BlogPost): string {
  return `${formatDate(post.publishedAt)}\u00A0\u00A0·\u00A0\u00A0${post.timeToRead} minute read`
}
