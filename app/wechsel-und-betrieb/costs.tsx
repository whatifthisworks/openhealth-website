'use client'

import { useState } from 'react'
import { ArrowUpRight, ChevronDown, RotateCcw } from 'lucide-react'
import { PriceComparison } from './prices'
import { price as formatPrice, softwareOffers } from './tariffs'
import { PracticeSizeFields, type PracticeSize } from './practice-size'
import styles from './betrieb.module.css'

const ownRate = 3500
const serviceRate = 9520
const inputAmount = (cents: number) => (cents / 100).toFixed(2).replace('.', ',')
const examples = [
  { title: 'Eigener Server, selbst betreut', server: '0', rate: ownRate, selfManaged: true },
  { title: 'Neuer Server mit IT-Service', server: '450', rate: serviceRate, selfManaged: false },
].map(({ title, server, rate, selfManaged }) => ({
  title, selfManaged,
  values: {
    server, setup: inputAmount(4 * rate), service: inputAmount(rate / 2),
    training: inputAmount(2 * ownRate), workstation: inputAmount(rate / 4), backup: '10', power: '5,11',
  },
}))

// Keep subtotals in cents. Empty fields are optional, malformed amounts block the result.
function cents(input: string) {
  let value = input.trim()
  if (!value) return 0
  if (/^\d{1,3}(\.\d{3})+(,\d{1,2})?$/.test(value)) value = value.replaceAll('.', '')
  if (!/^\d{1,8}([,.]\d{1,2})?$/.test(value)) return NaN
  return Math.round(Number(value.replace(',', '.')) * 100)
}

const singlePractice = { therapists: 1, workstations: 1 }

function operatingPlan(size: PracticeSize, values: Record<string, string>) {
  const groups = [
    { title: 'Einmalig', fields: [
      ['server', 'Server und Geräte', 1], ['setup', 'Einrichtung und Datenübernahme', 1],
      ['training', 'Einarbeitung je Therapeut', size.therapists],
      ['workstation', 'Einrichtung je weiterem PC', size.workstations - 1],
    ] },
    { title: 'Pro Monat', fields: [
      ['service', 'IT-Betreuung und Wartung', 1], ['backup', 'Speicher und Sicherung', 1], ['power', 'Strom und weitere Dienste', 1],
    ] },
  ] as const
  const filled = groups.some(group => group.fields.some(([key, , count]) => count > 0 && values[key]?.trim()))
  const [once, monthly] = groups.map(group =>
    group.fields.reduce((sum, [key, , count]) => count ? sum + count * cents(values[key] ?? '') : sum, 0))
  const valid = Number.isFinite(once + monthly)
  return { groups, filled, once, monthly, valid }
}

export function SavingsExample() {
  const { once, monthly } = operatingPlan(singlePractice, examples[0].values)
  const cost = once + 36 * monthly
  const offers = softwareOffers('physio', singlePractice.therapists, false)
  const rows = offers.map(offer => ({ ...offer, saving: offer.once + 36 * offer.monthly - cost }))
  const max = Math.max(...rows.map(row => Math.abs(row.saving)))

  return (
    <figure className={styles.example}>
      <figcaption>Mögliche Ersparnis in 3 Jahren</figcaption>
      <p>Eine Physiotherapeutin betreut den vorhandenen Server ihrer Einzelpraxis selbst.</p>
      {rows.map(({ name, url, saving }) => (
        <div key={name}>
          <div className={styles.amount}>
            <span>Gegenüber <a href={url}>{name}</a></span>
            <strong>{formatPrice(Math.abs(saving))}{saving < 0 && ' Mehrkosten'}</strong>
          </div>
          <div className={styles.track} aria-hidden>
            <div style={{ width: Math.abs(saving) / (max || 1) * 100 + '%' }} />
          </div>
        </div>
      ))}
      <p>OpenHealth kostet hier {formatPrice(cost)} inklusive Einrichtung, Arbeitszeit, Strom und Sicherung. Ohne TI-Anschluss. <a href="#preisvergleich">Tarife und Quellen</a></p>
    </figure>
  )
}

export function Calculator() {
  const [size, setSize] = useState(singlePractice)
  const [values, setValues] = useState<Record<string, string>>(examples[0].values)
  const active = examples.find(example => example.values === values)
  const { groups, filled, once, monthly, valid } = operatingPlan(size, values)
  const year = once + monthly * 12
  const ownTime = active ? size.therapists * cents(active.values.training) + (active.selfManaged
    ? cents(active.values.setup) + 12 * cents(active.values.service) + (size.workstations - 1) * cents(active.values.workstation)
    : 0) : 0
  const price = (amount: number) => valid && filled ? formatPrice(amount) : '–'

  return (
    <PriceComparison operatingCosts={filled && valid ? { once, monthly } : null} setup={active?.title ?? 'Eigene Eingaben'}
      size={size}>
      <div id="praxisgroesse">
        <PracticeSizeFields size={size} onSizeChange={setSize} />
      </div>
      <div className={styles.buttons} role="group" aria-label="Beispiel für den Eigenbetrieb">
        {examples.map(example => (
          <button key={example.title} type="button" onClick={() => setValues(example.values)}
            aria-pressed={active === example}>{example.title}</button>
        ))}
      </div>
      <details className={styles.panel}>
        <summary>Betriebskosten anpassen <ChevronDown aria-hidden /></summary>
        <div className={styles.calculator}>
          <div>
            <div className={styles.fields}>
              {groups.map(({ title, fields }) => (
                <fieldset key={title}>
                  <legend>{title}</legend>
                  {fields.map(([key, label, count]) => {
                    if (!count) return null
                    const value = values[key] ?? ''
                    const invalid = !Number.isFinite(cents(value))
                    return (
                      <label key={key}>
                        {label}{count > 1 && <small> × {count}</small>}
                        <span>
                          <input type="text" inputMode="decimal" autoComplete="off" placeholder="0,00"
                            aria-label={label + ' in Euro'}
                            aria-invalid={invalid} aria-describedby={invalid ? 'betragsfehler' : undefined}
                            value={value} onChange={event => setValues({ ...values, [key]: event.target.value })} />
                          <span aria-hidden>€</span>
                        </span>
                      </label>
                    )
                  })}
                </fieldset>
              ))}
            </div>
            {!valid && <p role="alert" id="betragsfehler">Bitte je Feld einen Betrag ab 0 mit bis zu acht Ziffern vor dem Komma und höchstens zwei Nachkommastellen eingeben, etwa 1250,50.</p>}
            <div className={styles.buttons}>
              <button type="button" disabled={!filled} onClick={() => setValues({})}><RotateCcw size={15} aria-hidden /> Felder leeren</button>
            </div>
            <p className={styles.hint}>Ändere die Bruttobeträge nach Bedarf. Leere Felder zählen als null. Deine Eingaben bleiben im Browser.</p>
            <details className={styles.assumptions}>
              <summary>Wie kommen die Beispielbeträge zustande?</summary>
              <p>Die Praxis nutzt einen gemeinsamen Server und vorhandene PCs. Für einen neuen Server setzen wir 450 € an, für Sicherungen 10 € im Monat. Prüfe bei größeren Teams, ob Leistung, Speicher und Betreuung ausreichen.</p>
              <p>Vier Stunden Einrichtung schließen den ersten Arbeitsplatz ein. Je weiterem PC rechnen wir 15 Minuten für Zugang und Funktionstest. Für Updates und Sicherungskontrollen planen wir eine halbe Stunde pro Monat ein. Der externe Stundensatz von 95,20 € orientiert sich am <a href="https://pct-it-service.de/preise/">Preisbeispiel von PCT IT-Service <ArrowUpRight aria-hidden size={14} /></a>.</p>
              <p>Eigene Arbeitszeit bewerten wir mit 35 € pro Stunde. Dazu zählen zwei Stunden Einarbeitung pro Therapeut. Eine aufwendige Datenübernahme, Ausfälle und Ersatzgeräte musst du zusätzlich einplanen.</p>
              <p>Für Strom ergeben 20 Watt im Dauerbetrieb bei 730 Stunden und 0,35 €/kWh rund 5,11 € im Monat. Der Strompreis orientiert sich an <a href="https://genesis.destatis.de/datenbank/online/table/61243-0005">Destatis <ArrowUpRight aria-hidden size={14} /></a> für Betriebe unter 20 MWh im ersten Halbjahr 2026.</p>
            </details>
          </div>
          <div className={styles.total} role="status" aria-atomic="true">
            <h3>Kosten im ersten Jahr</h3>
            <strong>{price(year)}</strong>
            {active && <p className={styles.breakdown}>Davon sind {price(year - ownTime)} Ausgaben und {price(ownTime)} eigene Arbeitszeit.</p>}
            <dl>
              <div><dt>Einmalig</dt><dd>{price(once)}</dd></div>
              <div><dt>Monatlich</dt><dd>{price(monthly)}</dd></div>
              <div><dt>Je Folgejahr</dt><dd>{price(monthly * 12)}</dd></div>
              <div><dt>Ø pro Monat über 3 Jahre</dt><dd>{price(monthly + Math.round(once / 36))}</dd></div>
              {size.therapists > 1 && <div><dt>Davon je Therapeut</dt><dd>{price(Math.round((once + monthly * 36) / (36 * size.therapists)))}</dd></div>}
            </dl>
            <p>Der Durchschnitt verteilt die einmaligen Kosten auf 36 Monate. Die laufenden Kosten bleiben gleich.</p>
          </div>
        </div>
      </details>
    </PriceComparison>
  )
}
