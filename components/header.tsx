'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight, BookOpen, CalendarDays, ChevronDown, Columns2, Files, Github,
  HardDrive, Layers3, LayoutGrid, Menu, Server, UsersRound, X,
} from 'lucide-react'
import { comparison, features, headerPages, operations } from '@/content/navigation'

const featurePages = [
  [features[0], 'Alle Funktionen', 'Vom ersten Termin bis zur Abrechnung', LayoutGrid],
  [...comparison, 'Praxissoftware für Psychotherapie vergleichen', Columns2],
  [...operations, 'Kosten berechnen und den Umstieg planen', HardDrive],
] as const

const examples = [
  ['planung', 'Terminplanung', CalendarDays],
  ['patientenkontakt', 'Patientenkontakt', UsersRound],
  ['akte', 'Akte & Berichte', Files],
  ['home', 'Tagebuch', BookOpen],
  ['module', 'Fachmodule', Layers3],
  ['betrieb', 'Praxisbetrieb', Server],
] as const

export function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" className="brand" onClick={onClick} aria-label="OpenHealth – Startseite">
      <Image src="/openhealth.svg" width={36} height={36} alt="" />
      OpenHealth
    </Link>
  )
}

export default function Header({ githubUrl }: { githubUrl: string }) {
  const [open, setOpen] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const featureToggle = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)
  const path = usePathname()
  const current = (href: string) => path === href || path + '/' === href ? 'page' : path.startsWith(href) ? 'location' : undefined
  function close() {
    setOpen(false)
    setExpanded(false)
  }

  useEffect(() => {
    if (!open && !expanded) return
    function dismiss(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) close()
    }
    document.addEventListener('pointerdown', dismiss)
    return () => document.removeEventListener('pointerdown', dismiss)
  }, [open, expanded])

  return (
    <header className="header" ref={header} onKeyDown={e => {
      if (e.key !== 'Escape') return
      if (expanded) {
        setExpanded(false)
        featureToggle.current?.focus()
      } else if (open) {
        close()
        toggle.current?.focus()
      }
    }} onBlur={e => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close() }}>
      <div className="wrap header-inner">
        <Brand onClick={close} />
        <nav id="hauptmenue" className={open ? 'navigation visible-menu' : 'navigation'} aria-label="Hauptnavigation">
          <div className="feature-menu" onBlur={e => {
            if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setExpanded(false)
          }}>
            <button type="button" ref={featureToggle} aria-expanded={expanded} aria-controls="funktionsmenue"
              onClick={() => setExpanded(!expanded)}>
              {features[1]} <ChevronDown size={16} aria-hidden />
            </button>
            <div className="feature-panel" id="funktionsmenue" hidden={!expanded}>
              <div className="feature-pages">
                {featurePages.map(([href, label, description, Icon]) => (
                  <Link key={href} href={href} onClick={close} aria-current={current(href)} aria-label={label}>
                    <Icon size={22} aria-hidden />
                    <span>{label}<small>{description}</small></span>
                    <ArrowRight size={17} aria-hidden />
                  </Link>
                ))}
              </div>
              <div className="feature-examples">
                <strong>Beispiele aus dem Praxisalltag</strong>
                {examples.map(([id, label, Icon]) => (
                  <Link key={id} href={features[0] + '#' + id} onClick={close}>
                    <Icon size={19} aria-hidden /> {label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          {headerPages.map(([href, label]) => (
            <Link href={href} key={href} onClick={close} aria-current={current(href)}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <a className="github-link" href={githubUrl} onClick={close}
            aria-label="OpenHealth auf GitHub" title="OpenHealth auf GitHub">
            <Github size={20} aria-hidden /> <span>GitHub</span>
          </a>
          <Link className="btn btn-ink join" href="/projekt/#mitmachen" onClick={close}>
            <UsersRound size={17} /> Mitmachen
          </Link>
          <button type="button" className="menu-toggle" ref={toggle} aria-controls="hauptmenue" aria-expanded={open}
            aria-label={open ? 'Menü schließen' : 'Menü öffnen'} onClick={event => {
              if (open) return close()
              setOpen(true)
              if (event.detail === 0) requestAnimationFrame(() => featureToggle.current?.focus())
            }}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}
