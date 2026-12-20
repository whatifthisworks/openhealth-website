'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { ArrowLeft, ArrowRight, Check, RotateCcw } from 'lucide-react'
import { tour as physio, psychotherapy } from '@/content/tour'
import { docs } from '@/content/documentation'
import Screen from './screen'

export default function Tour() {
  const [id, setId] = useState(physio[0].id)
  const [answer, setAnswer] = useState<number>()
  const isPrivate = psychotherapy.some(item => item.id === id)
  const tour = isPrivate ? psychotherapy : physio
  const index = Math.max(0, tour.findIndex(item => item.id === id))
  const step = tour[index]
  const choice = step.choice
  const last = index === tour.length - 1
  useEffect(() => {
    function fromHash() {
      setId(location.hash.slice(1))
      setAnswer(undefined)
    }
    fromHash()
    window.addEventListener('hashchange', fromHash)
    return () => window.removeEventListener('hashchange', fromHash)
  }, [])

  function select(next: number) {
    if (next < 0 || next >= tour.length) return
    setId(tour[next].id)
    setAnswer(undefined)
    window.history.replaceState(null, '', '#' + tour[next].id)
  }

  return (
    <>
    <div className="wrap tour-title">
      <nav className="mb-5 flex flex-wrap justify-center gap-2" aria-label="Rundgang auswählen">
        {[[physio[0].id, 'Physiotherapie'], [psychotherapy[0].id, 'Psychotherapie']].map(([key, title], i) => (
          <a key={key} href={'#' + key} aria-current={Number(isPrivate) === i ? 'page' : undefined}
            className="rounded-full border border-blue-200 bg-white px-4 py-2 text-sm font-semibold text-blue-800 aria-[current=page]:bg-blue-700 aria-[current=page]:text-white">{title}</a>
        ))}
      </nav>
      <h1>{isPrivate ? 'Ein Tag in der Privatpraxis' : 'Ein Fall aus der Physiotherapie'}</h1>
      <p>{isPrivate ? 'Sechs Schritte in der Psychotherapie. Die Bilder zeigen verschiedene erfundene Testakten.' : 'Eine Behandlungsserie mit Testdaten in sechs Schritten.'}</p>
    </div>
    <section className="wrap tour" aria-label="Praxisrundgang" onKeyDown={e => {
      if (e.altKey || e.ctrlKey || e.metaKey || document.querySelector('dialog[open]')) return
      if (e.key === 'ArrowLeft') select(index - 1)
      if (e.key === 'ArrowRight') select(index + 1)
    }}>
      <div className="steps" role="group" aria-label="Schritte">
        {tour.map((item, i) => <button key={item.id} aria-label={'Schritt ' + (i + 1) + ' – ' + item.short}
          aria-current={index === i ? 'step' : undefined} onClick={() => select(i)}>
          <span>{i < index ? <Check size={17} /> : i + 1}</span> <b>{item.short}</b>
        </button>)}
      </div>
      <div className="tour-layout">
        <div className="tour-copy">
          <div aria-live="polite" aria-atomic="true">
            <div className="eyebrow">Schritt {index + 1} von {tour.length}</div>
            <h2>{step.title}</h2>
            <p>{step.text}</p>
          </div>
          {choice && <div role="group" aria-label={choice.question} className="mt-4 text-sm">
            <strong>{choice.question}</strong>
            <div className="mt-2 flex flex-wrap gap-2">
              {choice.options.map((option, i) => <button key={option} type="button" aria-pressed={answer === i}
                className="rounded-lg border border-blue-300 px-3 py-2 font-semibold text-blue-800 aria-pressed:bg-blue-700 aria-pressed:text-white"
                onClick={() => setAnswer(i)}>{option}</button>)}
            </div>
            <div role="status" className="mt-2 text-blue-900">
              {answer !== undefined && <><strong>{choice.answer === answer ? 'Richtig. ' : 'Schau noch einmal hin. '}</strong>{choice.why}</>}
            </div>
          </div>}
        </div>
        <div className="frame">
          <Screen key={step.id} name={step.screen ?? step.id} alt={step.alt} focus={step.focus} note={step.note} priority />
        </div>
        <div className="tour-note"><span className="spot" /><p>{step.note}</p></div>
        <div className="tour-nav">
          <button className="btn btn-white" disabled={index === 0} onClick={() => select(index - 1)}
            aria-label="Vorheriger Schritt"><ArrowLeft size={20} /></button>
          {last ?
            isPrivate ? <a href={docs + 'start/practice/'} className="btn btn-blue">Zur Anleitung <ArrowRight size={18} /></a> :
            <Link href="/projekt/#mitmachen" className="btn btn-blue">Mitmachen <ArrowRight size={18} /></Link>
            : <button className="btn btn-blue" onClick={() => select(index + 1)}>Weiter <ArrowRight size={18} /></button>}
          {last && <button className="restart" onClick={() => select(0)} aria-label="Von vorn beginnen" title="Von vorn beginnen"><RotateCcw size={19} /></button>}
        </div>
      </div>
    </section>
    </>
  )
}
