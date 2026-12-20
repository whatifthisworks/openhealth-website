import type { Metadata } from 'next'
import { cards, moduleCard } from './cards.mjs'

type Page = { title: string; description: string }

export function pageMetadata(key: keyof typeof cards, page: Page) {
  return metadata(key, page, cards[key])
}

export function moduleMetadata(slug: string, page: Page) {
  return metadata('module/' + slug, page, moduleCard(page.title))
}

function metadata(key: string, { title, description }: Page, { headline, scene }: typeof cards.module): Metadata {
  const path = key === 'openhealth' ? '/' : `/${key}/`
  const image = {
    url: `/og/${key}.jpg`,
    width: 1200,
    height: 630,
    type: 'image/jpeg',
    alt: `„${headline.join(' ')}“ – ${scene}`,
  }
  const share = {
    title: path === '/' ? title : `${title} · OpenHealth`,
    description,
    images: [image],
  }
  return {
    title: share.title,
    description,
    alternates: { canonical: path },
    openGraph: { ...share, type: 'website', siteName: 'OpenHealth', locale: 'de_DE', url: path },
    twitter: { ...share, card: 'summary_large_image' },
  }
}
