import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import Markdown from 'react-markdown'
import { posts } from '@/content/blog'
import { blogMetadata, Byline } from '../shared'
import styles from '../blog.module.css'

export const dynamicParams = false
export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }))
}

type Props = { params: Promise<{ slug: string }> }

async function getPost({ params }: Props) {
  const { slug } = await params
  return posts.find(post => post.slug === slug) ?? notFound()
}

export async function generateMetadata(props: Props) {
  return blogMetadata(await getPost(props))
}

export default async function Article(props: Props) {
  const post = await getPost(props)
  const next = posts[posts.indexOf(post) + 1] ?? posts[0]
  return (
    <article className={'wrap ' + styles.article}>
      <header>
        <Link className={styles.back} href="/blog/"><ArrowLeft size={18} aria-hidden /> Alle Beiträge</Link>
        <Byline post={post} />
        <h1>{post.title}</h1>
        <p>{post.summary}</p>
      </header>
      <figure>
        {post.video ? (
          <>
            <video controls playsInline preload="metadata" width="1280" height="720"
              poster={post.videoPoster ?? post.cover} aria-describedby="video-info" src={'/blog/' + post.slug + '.mp4'}>
              <track kind="captions" label="Deutsch" srcLang="de" src={'/blog/' + post.slug + '.vtt'} />
            </video>
            <figcaption id="video-info">{post.video} <a href={'/blog/' + post.slug + '.mp4'}>MP4 öffnen</a></figcaption>
          </>
        ) : <Image src={post.cover} alt={post.alt} width={1200} height={630} preload />}
      </figure>
      <div className={styles.text}>
        <Markdown>{post.body.join('\n\n')}</Markdown>
      </div>
      {next !== post && (
        <nav className={styles.more} aria-label="Weiterlesen">
          <span>Weiterlesen</span>
          <Link href={next.path}>{next.title} <ArrowRight size={22} aria-hidden /></Link>
        </nav>
      )}
    </article>
  )
}
