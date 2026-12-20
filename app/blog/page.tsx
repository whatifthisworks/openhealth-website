import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Play, Rss } from 'lucide-react'
import { blogTitle, feed, posts } from '@/content/blog'
import { blogMetadata, Byline } from './shared'
import styles from './blog.module.css'

export const metadata = blogMetadata()

export default function Blog() {
  return (
    <div className={'wrap ' + styles.blog}>
      <div className={styles.masthead}>
        <h1>{blogTitle}</h1>
        <a href={feed}><Rss size={17} aria-hidden /> RSS-Feed</a>
      </div>
      <div className={styles.archive}>
        {posts.map((post, index) => (
          <article key={post.slug}>
            <div className={styles.visual}>
              <Image src={post.cover} alt={post.alt} width={1200} height={630} preload={index === 0} />
              {post.video && <span><Play size={14} fill="currentColor" aria-hidden /> Mit Video</span>}
            </div>
            <div className={styles.copy}>
              <Byline post={post} />
              <h2><Link href={post.path}>{post.title}</Link></h2>
              <p>{post.summary}</p>
              <span className="text-link" aria-hidden>Beitrag lesen <ArrowRight /></span>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
