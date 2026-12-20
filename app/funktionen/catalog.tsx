'use client'

import { useState } from 'react'
import { ArrowRight, ArrowUpRight, ChevronDown, Search } from 'lucide-react'
import type { Section, Stage, examples as allExamples } from '@/content/catalog'
import styles from './catalog.module.css'

const filters = ['Alle', 'In der Demo', 'Im Labor', 'Geplant'] as const
const colors: Record<Stage, string> = {
  'In der Demo': styles.demo, 'Im Labor': styles.lab, Geplant: styles.planned,
}

export default function Catalog({ sections, examples }: { sections: Section[]; examples: typeof allExamples }) {
  const [stage, setStage] = useState<(typeof filters)[number]>('Alle')
  const [query, setQuery] = useState('')
  const term = query.trim().toLowerCase()
  const filtered = stage !== 'Alle' || !!term
  const matches = sections.map(({ title, entries }) => ({
    title,
    entries: entries.filter(item => (stage === 'Alle' || item.stage === stage)
      && [title, item.title, item.description].some(text => text.toLowerCase().includes(term))),
  })).filter(section => section.entries.length)
  const pictures = term && (stage === 'Alle' || stage === 'Im Labor')
    ? examples.filter(example => example.title.toLowerCase().includes(term)) : []
  const count = matches.reduce((sum, group) => sum + group.entries.length, 0)

  return (
    <section className={'wrap ' + styles.catalog} aria-labelledby="umfang">
      <div className={styles.heading}>
        <h2 id="umfang">Alle Funktionen</h2>
        <a className="text-link" href="/vergleich/">Praxissoftware vergleichen <ArrowRight aria-hidden /></a>
      </div>
      <noscript><style>{'.' + styles.tools + ' { display: none }'}</style></noscript>
      <div className={styles.tools}>
        <div role="group" aria-label="Entwicklungsstand">
          {filters.map(filter => (
            <button type="button" key={filter} aria-pressed={stage === filter} onClick={() => setStage(filter)}>
              {filter !== 'Alle' && <span className={colors[filter]} aria-hidden />}{filter}
            </button>
          ))}
        </div>
        <label>
          <Search size={18} aria-hidden />
          <input type="search" aria-label="Funktionen durchsuchen" placeholder="z. B. Kalender, KIM, Abrechnung"
            value={query} onChange={event => setQuery(event.target.value)} />
        </label>
      </div>
      <div role="status" className={filtered ? styles.result : 'sr-only'}>
        {filtered && <>
          <span>{!count && !pictures.length ? 'Keine Treffer' : count + pictures.length === 1 ? '1 Treffer' : (count + pictures.length) + ' Treffer'}</span>
          <button type="button" onClick={() => { setStage('Alle'); setQuery('') }}>Filter zurücksetzen</button>
        </>}
      </div>
      {pictures.length > 0 && <div className={styles.pictures}>
        Bildbeispiele
        {pictures.map(example => <a key={example.id} href={'#' + example.id} onClick={() => {
          document.getElementById(example.id)?.setAttribute('open', '')
        }}>{example.title}</a>)}
      </div>}
      <div key={stage + ':' + term}>
        {matches.map(({ title, entries }, i) => (
          <details key={title} open={filtered || i === 0}>
            <summary>{title}<span>{entries.length}</span><ChevronDown size={20} aria-hidden /></summary>
            <ul>
              {entries.map(item => (
                <li key={item.title}>
                  <span className={colors[item.stage]}>{item.stage}</span>
                  <div><h3>{item.title}</h3><p>{item.description}</p></div>
                  <a href={item.href} aria-label={item.link + ' · ' + item.title}>
                    {item.link} {item.href.startsWith('http') ? <ArrowUpRight size={16} aria-hidden /> : <ArrowRight size={16} aria-hidden />}
                  </a>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
      <p className={styles.note}>
        Die Online-Demo ist schreibgeschützt. Für eigene Eingaben brauchst du eine <a href="/entwickler/#installation">lokale Testinstallation</a> oder eine Offline-Übung.
        Die <a href="/roadmap/">Roadmap</a> nennt Prüfziele. Für den Einsatz mit echten Daten fehlt die Freigabe.
      </p>
    </section>
  )
}
