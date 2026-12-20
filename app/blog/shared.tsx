import type { Metadata } from 'next'
import { blogTitle, description, feed, type Post } from '@/content/blog'
import styles from './blog.module.css'

export function blogMetadata(post?: Post): Metadata {
  const path = post?.path ?? '/blog/'
  const share = {
    title: post ? post.title + ' · OpenHealth' : blogTitle,
    description: post?.summary ?? description,
    images: [{
      url: post?.cover ?? '/og/blog.jpg', width: 1200, height: 630, type: 'image/jpeg',
      alt: post?.alt ?? 'OpenHealth Blog vor einer Alpenlandschaft',
    }],
  }
  return {
    title: share.title,
    description: share.description,
    alternates: { canonical: path, types: { 'application/rss+xml': feed } },
    openGraph: {
      ...share, url: path, siteName: 'OpenHealth', locale: 'de_DE',
      ...(post ? { type: 'article', publishedTime: post.date, section: post.topic } : { type: 'website' }),
    },
    twitter: { ...share, card: 'summary_large_image' },
  }
}

const date = new Intl.DateTimeFormat('de-DE', { dateStyle: 'long', timeZone: 'UTC' })

export function Byline({ post }: { post: Post }) {
  return (
    <div className={styles.byline}>
      <span>{post.topic}</span>
      <time dateTime={post.date}>{date.format(new Date(post.date))}</time>
    </div>
  )
}
