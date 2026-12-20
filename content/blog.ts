import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { z } from 'zod'

const postSchema = z.strictObject({
  date: z.iso.date(),
  topic: z.enum(['Praxisalltag', 'Technik', 'Community']),
  title: z.string().trim().min(1),
  summary: z.string().trim().min(1),
  alt: z.string().trim().min(1),
  video: z.string().trim().min(1).optional(),
  videoPoster: z.string().regex(/^\/blog\/[a-z0-9-]+\.poster\.jpg$/).optional(),
  body: z.array(z.string().trim().min(1)).min(1),
})

const folder = join(process.cwd(), 'content/blog')
export const posts = readdirSync(folder)
  .filter(file => file.endsWith('.json'))
  .map(file => {
    const slug = file.slice(0, -5)
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) throw new Error('Ungültiger Blog-Dateiname ' + file)
    const post = postSchema.parse(JSON.parse(readFileSync(join(folder, file), 'utf8')))
    return { ...post, slug, path: '/blog/' + slug + '/', cover: '/og/blog/' + slug + '.jpg' }
  })
  .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug))

export type Post = (typeof posts)[number]

export const blogTitle = 'OpenHealth Blog'
export const description = 'Praxisbeispiele, technische Einblicke und Neuigkeiten aus der OpenHealth-Community.'
export const feed = '/blog/feed.xml'
