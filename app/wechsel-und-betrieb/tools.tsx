'use client'

import { useState } from 'react'
import { Printer, RotateCcw } from 'lucide-react'
import styles from './betrieb.module.css'

const checks = [
  ['Praxisleitung', 'Einmalige und laufende Kosten samt Teamzeit durchgerechnet'],
  ['Praxis und IT', 'Testumgebung mit erfundenen Daten eingerichtet und von der Praxis getrennt'],
  ['Empfang', 'Stammdaten, Dubletten, Absagen und Terminserien im Testbestand verglichen'],
  ['Behandlung', 'Verordnungen, Verlauf und Dokumente geprüft und Lücken festgehalten'],
  ['Praxis und IT', 'Export unabhängig gelesen und Rückweg ins bisherige System erprobt'],
  ['Praxisleitung', 'Zugriffsrechte, Vertretungen und Sperren mit Testkonten geprüft'],
  ['IT', 'Sicherung auf einem Ersatzgerät eingespielt und Ausfallzeit gemessen'],
  ['Praxis und IT', 'Support, Updates, Eskalationsweg und Abbruch der Probe vereinbart'],
]

export function Checklist() {
  const [done, setDone] = useState<boolean[]>(checks.map(() => false))
  return (
    <section className={styles.checklist} id="checkliste" aria-labelledby="check-title">
      <div className="eyebrow">OpenHealth · Wechselprobe</div>
      <h2 id="check-title">Checkliste für Praxis und IT</h2>
      <p><span className={styles.screenOnly}>Hake die Punkte gemeinsam mit deinem Team ab. Die Auswahl gilt bis zum Verlassen der Seite. </span>
        Nutzt ausschließlich erfundene Daten. Auch eine vollständige Checkliste ist keine Freigabe für echte Patientendaten.</p>
      <ul>
        {checks.map(([owner, text], i) => (
          <li key={text}>
            <label>
              <input type="checkbox" checked={done[i]} onChange={event => {
                const next = [...done]
                next[i] = event.target.checked
                setDone(next)
              }} />
              <strong>{owner}</strong><span>{text}</span>
            </label>
          </li>
        ))}
      </ul>
      <div className={styles.checkActions}>
        <span role="status">{done.filter(Boolean).length} von {checks.length} erledigt</span>
        <button type="button" className="btn btn-ink" onClick={() => window.print()}>
          <Printer size={18} aria-hidden /> Checkliste drucken
        </button>
      </div>
      <div className={styles.notes}>Offene Fragen und nächste Schritte</div>
    </section>
  )
}
