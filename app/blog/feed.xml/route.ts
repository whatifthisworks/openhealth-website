import { blogTitle, description, feed, posts } from '@/content/blog'

export const dynamic = 'force-static'

const origin = process.env.OPENHEALTH_SITE_URL?.trim() || 'https://openhealth.whatifthis.works'
const escapeXml = (text: string) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const url = (path: string) => escapeXml(new URL(path, origin).href)

export function GET() {
  const items = posts.slice(0, 30).map(post => `
    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${url(post.path)}</link>
      <guid>${url(post.path)}</guid>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <category>${escapeXml(post.topic)}</category>
      <description>${escapeXml(post.summary)}</description>
    </item>`).join('')
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(blogTitle)}</title>
    <link>${url('/blog/')}</link>
    <atom:link href="${url(feed)}" rel="self" type="application/rss+xml" />
    <description>${escapeXml(description)}</description>
    <language>de-DE</language>${items}
  </channel>
</rss>`, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } })
}
