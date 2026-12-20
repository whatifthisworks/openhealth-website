'use client'

import Link from 'next/link'
import { useRef } from 'react'
import { ArrowRight, CirclePlay, Cloud, KeyRound, Search, SearchX, X } from 'lucide-react'
import { useCatalogFilters } from './filters'
import Icon from './module-icon'
import { categories, demoLink, entryRights, modules, type Module } from './modules'
import access from './access.module.css'
import styles from './modules.module.css'

const filters = ['Alle', ...categories, 'Mit Demo'] as const

function normalize(text: string) {
  return text.toLowerCase().replaceAll('ß', 'ss').replace(/([aou])e/g, '$1')
    .normalize('NFD').replace(/\p{M}/gu, '')
}

function Card({ item, demoUrl }: { item: Module; demoUrl: string }) {
  const { name, area, forms, slug } = item
  const demo = demoLink(item, demoUrl)
  const display = item.id === 'paperlesspaper'
  const AccessIcon = display ? Cloud : KeyRound
  const count = !forms.length ? 'Praxisanzeige' : forms.length === 1 ? '1 Formular' : forms.length + ' Formulare'

  return (
    <article className={styles.card}>
      <div className={styles.identity}>
        <Icon item={item} />
        <div>
          <h2>{name}</h2>
          <span>{area === name ? item.category : area} · {count}</span>
        </div>
      </div>
      <img className={styles.preview} src={'/screens/module/' + item.id + '/1.png'}
        alt={'Vorschau von ' + name} width={1440} height={900} loading="lazy" decoding="async" />
      <p>{item.summary}</p>
      <Link className={access.shortcut} href={'/module/' + slug + '/#zugriffsrechte'}>
        <AccessIcon size={16} aria-hidden />
        <span className="sr-only">Zugriffsrechte für {name} · </span>
        {display ? 'Praxisdaten, Kalender und Cloud' : 'Einträge · ' + entryRights(item)}
      </Link>
      <div className={styles.actions}>
        <Link className={styles.details} href={'/module/' + slug + '/'} aria-label={'Details zu ' + name}>
          Details <ArrowRight size={17} aria-hidden />
        </Link>
        {demo && <a className={styles.demo} href={demo} aria-label={'Demo ansehen für ' + name}>
          <CirclePlay size={16} aria-hidden /> Demo ansehen
        </a>}
      </div>
    </article>
  )
}

export default function Catalog({ demoUrl }: { demoUrl: string }) {
  const { filter, setFilter, query, setQuery } = useCatalogFilters()
  const search = useRef<HTMLInputElement>(null)
  const terms = normalize(query.trim()).split(/\s+/)
  const matches = modules.filter(item => {
    if (filter === 'Mit Demo' ? !item.demo : filter !== 'Alle' && item.category !== filter) return false
    const text = normalize([item.id, item.name, item.category, item.area, item.kind, item.keywords, item.summary, item.description,
      ...item.forms.flatMap(form => [form.name, ...form.fields])].join(' '))
    return terms.every(term => text.includes(term))
  })

  return (
    <>
      <header className={styles.hero}>
        <div className={'wrap ' + styles.heroInner}>
          <h1>Module entdecken</h1>
          <p>Finde passende Erweiterungen für deine Praxis.</p>
          <div className={styles.search}>
            <Search size={21} aria-hidden />
            <input ref={search} type="search" aria-label="Module und Formulare durchsuchen"
              placeholder="Module oder Formulare suchen" value={query} onChange={event => setQuery(event.target.value)} />
            {query && <button type="button" aria-label="Suche leeren" onClick={() => { setQuery(''); search.current?.focus() }}>
              <X size={18} aria-hidden />
            </button>}
          </div>
          <div className={styles.art} aria-hidden>
            {modules.slice(0, 3).map(item => <Icon key={item.id} item={item} />)}
          </div>
        </div>
      </header>
      <div className="wrap">
        <div className={styles.toolbar}>
          <div className={styles.filters} role="group" aria-label="Module filtern">
            {filters.map(label => <button key={label} type="button" aria-pressed={filter === label}
              onClick={() => setFilter(label)}>
              {label === 'Mit Demo' && <CirclePlay size={16} aria-hidden />}{label}
            </button>)}
          </div>
          <div role="status">{matches.length === 1 ? '1 Modul' : matches.length + ' Module'}</div>
        </div>
        {matches.length > 0 ? (
          <div className={styles.grid}>
            {matches.map(item => <Card key={item.id} item={item} demoUrl={demoUrl} />)}
          </div>
        ) : (
          <div className={styles.empty}>
            <SearchX size={32} aria-hidden />
            <h2>Keine passenden Module gefunden</h2>
            <button type="button" className="text-link" onClick={() => {
              setFilter('Alle'); setQuery(''); search.current?.focus()
            }}>Suche und Filter zurücksetzen</button>
          </div>
        )}
      </div>
    </>
  )
}
