import assert from 'node:assert/strict'
import { readFileSync, statSync } from 'node:fs'
import { test } from 'node:test'
import { posts } from '../content/blog.ts'

const html = path => readFileSync('.next/server/app/' + path, 'utf8')

test('Blogübersicht und Feed enthalten die aktuellen Beiträge in derselben Reihenfolge', () => {
  const overview = html('blog.html')
  const feed = html('blog/feed.xml.body')
  assert.ok(posts.length > 0)
  assert.deepEqual([...overview.matchAll(/<h2><a href="([^"]+)"/g)].map(match => match[1]),
    posts.map(post => post.path))
  assert.deepEqual([...feed.matchAll(/<guid>([^<]+)<\/guid>/g)].map(match => new URL(match[1]).pathname),
    posts.slice(0, 30).map(post => post.path))
})

for (const post of posts) {
  test(post.slug + ' · Datum, Bilder und lokale Videodateien', () => {
    const page = html('blog/' + post.slug + '.html').split('</article>')[0]
    assert.ok(page.includes('datetime="' + post.date + '"') || page.includes('dateTime="' + post.date + '"'))
    assert.ok(page.includes(post.cover))
    for (const [, path] of page.matchAll(/<img [^>]*src="([^"]+)"/g)) {
      assert.match(path, /^\/(?!\/)/)
      assert.ok(statSync('public' + path).size > 0)
    }
    if (!post.video) return
    const poster = post.videoPoster ?? post.cover
    assert.ok(page.includes('poster="' + poster + '"'))
    assert.ok(statSync('public' + poster).size > 0)
    const base = '/blog/' + post.slug
    assert.ok(page.includes('src="' + base + '.mp4"'))
    assert.ok(page.includes('src="' + base + '.vtt"'))
    assert.equal(readFileSync('public' + base + '.mp4').toString('ascii', 4, 8), 'ftyp')
    assert.match(readFileSync('public' + base + '.vtt', 'utf8'), /^WEBVTT[\s\S]+-->/)
  })
}
