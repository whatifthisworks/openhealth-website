'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { describeSize, PracticeSizeFields, type SizeControls } from './practice-size'
import { type Costs, type Offer, type Practice, noventi, practices, price, softwareOffers, tiExample } from './tariffs'
import styles from './betrieb.module.css'

function PriceRow({ name, url, note, costs }: { name: string, url?: string, note: string, costs: Costs | null }) {
  return (
    <tr>
      <th scope="row">
        {url ? <a href={url}>{name} <ArrowUpRight size={15} aria-hidden /></a> : name}
        <span>{note}</span>
      </th>
      <td><span>Einmalig</span>{costs ? price(costs.once) : '–'}</td>
      <td><span>Monatlich</span>{costs ? price(costs.monthly) : '–'}</td>
      <td><span>Erstes Jahr</span>{costs ? price(costs.once + 12 * costs.monthly) : '–'}</td>
    </tr>
  )
}

type OperatingPlan = SizeControls & { operatingCosts: Costs | null, setup: string }

export function PriceComparison(plan: OperatingPlan) {
  const { operatingCosts, size } = plan
  const [practice, setPractice] = useState<Practice>('physio')
  const [percent, setPercent] = useState(100)
  const [separateLogins, setSeparateLogins] = useState(false)
  const offers = softwareOffers(practice, size.therapists, separateLogins)
  const ti = tiExample(practice, size.therapists)
  const allowance = ti ? ti.allowance * percent / 100 : 0
  return (
    <>
      <div id="preisvergleich" className={styles.comparison}>
        <div className="eyebrow">Deutschland · 17. Dezember 2026</div>
        <h3>Was kostet andere Praxissoftware?</h3>
        <p><a href="#praxisgroesse">{describeSize(size)}</a> an einem Standort. Bei OpenHealth siehst du deine Betriebskosten, bei den Anbietern die Tarife samt Einrichtung. Zusätzliche Computer zählen wir nicht als Personen. Separate Empfangskonten sind nicht eingerechnet.</p>
        <div className={styles.buttons} role="group" aria-label="Praxisart für Preise und TI-Pauschale">
          {(Object.keys(practices) as Practice[]).map(key => (
            <button key={key} type="button" aria-pressed={practice === key} onClick={() => {
              if (practice !== key) setPercent(100)
              setPractice(key)
            }}>{practices[key]}</button>
          ))}
        </div>
        {practice === 'physio' && size.therapists > 1 && (
          <label className={styles.logins}>
            <input type="checkbox" checked={separateLogins} onChange={event => setSeparateLogins(event.target.checked)} />
            Bei thevea für jeden weiteren Therapeuten ein persönliches Konto einrechnen (je 9,90 € netto pro Monat)
          </label>
        )}
        {practice === 'private' && size.therapists > 1 && (
          <p className={styles.hint}>Wir vergleichen separate Einzelverträge für jede Person. Bei einer gemeinsamen Praxislizenz kann der Preis abweichen.</p>
        )}
        <table className={styles.prices}>
          <caption className="sr-only">Preisvergleich für {practices[practice]} ohne TI-Anschluss</caption>
          <thead>
            <tr><th scope="col">Software und Umfang</th><th scope="col">Einmalig</th><th scope="col">Monatlich</th><th scope="col">Erstes Jahr</th></tr>
          </thead>
          <tbody>
            <PriceRow name="OpenHealth Alpha" costs={operatingCosts}
              note="0 € Lizenzgebühr. Betrieb inkl. angesetzter Arbeitszeit. Nur für Testdaten, ohne produktive Kassenabrechnung." />
            {offers.map(({ name, url, note, ...costs }) => (
              <PriceRow key={name} name={name} url={url} note={note} costs={costs} />
            ))}
          </tbody>
        </table>
        <p className={styles.hint}>Bruttopreise, Nettoangaben mit <a href="https://www.gesetze-im-internet.de/ustg_1980/__12.html">19 % Umsatzsteuer</a> umgerechnet. Das erste Jahr umfasst zwölf gerundete Monatsbeträge und die Startkosten. Bei den Anbietern können eigene IT, Schulung und zusätzliche Module dazukommen. Der TI-Anschluss ist separat ausgewiesen.</p>
        {practice === 'psycho' && <p><Link href="/vergleich/">Funktionen von fünf Programmen für Psychotherapie vergleichen</Link></p>}
        <Funding practice={practice} example={ti} allowance={allowance} percent={percent} setPercent={setPercent} />
      </div>
      <Savings {...plan} practice={practice} offers={offers} ti={ti} allowance={allowance} />
    </>
  )
}

function Funding({ practice, example, allowance, percent, setPercent }: {
  practice: Practice, example: ReturnType<typeof tiExample>, allowance: number, percent: number, setPercent: (value: number) => void
}) {
  if (!example) {
    return (
      <div className={styles.funding} id="ti-pauschale">
        <h3>Was zahlen die Krankenkassen?</h3>
        <p>Für eine reine Privatpraxis kalkulieren wir mit <strong>0 € TI-Pauschale</strong>. Die hier gezeigte Finanzierung durch die gesetzlichen Krankenkassen setzt eine Teilnahme an der gesetzlichen Versorgung voraus.</p>
      </div>
    )
  }
  const year = example.once + 12 * example.monthly
  const balance = year - 12 * allowance
  return (
    <div className={styles.funding} id="ti-pauschale">
      <div>
        <h3>Was zahlen die Krankenkassen?</h3>
        <p>Die gesetzlichen Krankenkassen beteiligen sich an Anschluss und Betrieb der Telematikinfrastruktur (TI). Die Pauschale ist kein Zuschuss zur Softwarelizenz. <strong>Für die OpenHealth-Alpha rechnen wir mit 0 €</strong>, weil der produktive TI-Anschluss fehlt.</p>
        <p>Bei voller Förderung erhält eine angeschlossene Praxis 2026 <strong>{price(example.allowance)} im Monat</strong> oder {price(example.allowance * 12)} für zwölf Monate.</p>
        {practice === 'physio' ? (
          <p>Für Physiotherapie mit Kassenzulassung rechnen wir mit <a href={noventi}>213,75 € pro Praxis und 7,99 € je förderfähigem Heilberufsausweis</a>. Wir nehmen einen hier gemeldeten Ausweis pro Therapeut an. Weise Anschluss, Ausweise und den Nachrichtendienst KIM im <a href="https://antraege.gkv-spitzenverband.de/home">GKV-Antragsportal</a> nach. Der GKV-Spitzenverband zahlt <a href="https://www.gkv-spitzenverband.de/media/dokumente/krankenversicherung/digitalisierung/telematik/20240409-ti-vereinbarung-physiotherapeuten-gkv-sv.pdf">quartalsweise (Vereinbarung, PDF)</a>.</p>
        ) : (
          <p>Für Psychotherapie mit Kassensitz zählt die <a href="https://www.kvhh.net/de/praxis-it-telematik/finanzierung-der-ti.html">Zahl der Behandelnden am Quartalsende</a>. Teilzeitkräfte zählen voll. Die <a href="https://www.kvwl.de/mitglieder/it-digital-health/telematikinfrastruktur-ti-refinanzierung">Pauschale</a> steigt ab vier, sieben und zehn Behandelnden und danach je angefangener Dreiergruppe. Die <a href="https://www.kbv.de/praxis/digitalisierung/telematikinfrastruktur">geforderten Anwendungen, Dienste und Komponenten</a> musst du gegenüber deiner Kassenärztlichen Vereinigung nachweisen.</p>
        )}
        <p>Fehlt eine erforderliche Anwendung, halbiert sich die Pauschale. Ohne TI-Anschluss oder bei mindestens zwei fehlenden Anwendungen entfällt sie.</p>
      </div>
      <div className={styles.total}>
        <h4>TI-Beispiel für {practices[practice]}</h4>
        <p><a href={example.url}>{example.name} <ArrowUpRight size={15} aria-hidden /></a> · {example.detail}</p>
        <label>Förderung für zwölf Monate
          <select value={percent} onChange={event => setPercent(Number(event.target.value))}>
            <option value={100}>Volle Pauschale · 100 %</option>
            <option value={50}>Halbe Pauschale · 50 %</option>
            <option value={0}>Keine Pauschale · 0 %</option>
          </select>
        </label>
        <dl role="status" aria-atomic="true">
          <div><dt>Einmalig</dt><dd>{price(example.once)}</dd></div>
          <div><dt>12 × {price(example.monthly)}</dt><dd>{price(example.monthly * 12)}</dd></div>
          <div><dt>Abzüglich TI-Pauschale</dt><dd>{allowance > 0 && '− '}{price(12 * allowance)}</dd></div>
          <div><dt>{balance < 0 ? 'Pauschale über TI-Kosten im ersten Jahr' : 'Eigenanteil im ersten Jahr'}</dt><dd>{price(Math.abs(balance))}</dd></div>
        </dl>
        {practice === 'physio' && <p>Die Ausweise zahlst du im Beispiel im Voraus. Verteilst du ihren Preis auf 60 Monate, kostet die TI beim heutigen Tarif rechnerisch {price(example.monthly + Math.round(example.once / 60))} pro Monat vor Förderung.</p>}
      </div>
    </div>
  )
}

function difference(cents: number) {
  if (cents === 0) return 'gleich viel'
  return price(Math.abs(cents)) + (cents > 0 ? ' weniger' : ' mehr')
}

// The same TI costs and allowance apply to every option. Count complete months
// and skip a tie before reporting the first month with a strict advantage.
function crossover(start: number, monthly: number) {
  if (start * monthly >= 0) return null
  const month = Math.floor(Math.abs(start) / Math.abs(monthly)) + 1
  if (month > 60) return null
  return 'Ab Monat ' + month + (monthly > 0 ? ' günstiger' : ' teurer')
}

function Savings({ practice, operatingCosts, setup, ti, allowance, offers, size, onSizeChange }: OperatingPlan & {
  practice: Practice, ti: Costs | null, allowance: number, offers: Offer[]
}) {
  const [years, setYears] = useState(1)
  const months = years * 12
  const tiCosts = ti ? ti.once + months * ti.monthly : 0
  const funding = months * allowance
  const total = (costs: Costs) => costs.once + months * costs.monthly + tiCosts - funding
  const competitors = offers.map(offer => ({ ...offer, once: offer.regularOnce ?? offer.once }))
  const hasSurplus = competitors.some(offer => total(offer) < 0) || (operatingCosts && total(operatingCosts) < 0)

  return (
    <div id="ersparnis" className={styles.comparison}>
      <div className="eyebrow">Modellrechnung · {practices[practice]}</div>
      <h3>Wie viel könntest du mit OpenHealth sparen?</h3>
      {ti ? (
        <p>Angenommen, OpenHealth ist für den Praxisbetrieb mit TI freigegeben.
          Bei gleichen Anschlusskosten und gleicher Kassenpauschale hängt deine Ersparnis vom Eigenbetrieb und dem jeweiligen Softwaretarif ab.</p>
      ) : (
        <p>Für eine reine Privatpraxis vergleichen wir die Betriebskosten und Tarife ohne TI-Anschluss und ohne Kassenpauschale.</p>
      )}
      <p className={styles.adjust}><a href="#kosten">Betriebskosten ändern</a><a href="#preisvergleich">Praxisart ändern</a>{ti && <a href="#ti-pauschale">Förderung ändern</a>}</p>
      <PracticeSizeFields size={size} onSizeChange={onSizeChange} />
      <div className={styles.buttons + ' ' + styles.duration} role="group" aria-label="Vergleichszeitraum">
        {[1, 3, 5].map(duration => (
          <button key={duration} type="button" aria-pressed={years === duration} onClick={() => setYears(duration)}>
            {duration === 1 ? '1 Jahr' : duration + ' Jahre'}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        {ti && <dl className={styles.calculation}>
          <div><dt>TI-Kosten für {months} Monate</dt><dd>{price(tiCosts)}</dd></div>
          <div><dt>Kassenpauschale</dt><dd>{price(funding)}</dd></div>
          <div><dt>{funding > tiCosts ? 'Pauschale über TI-Kosten' : 'TI-Eigenanteil'}</dt><dd>{price(Math.abs(tiCosts - funding))}</dd></div>
        </dl>}
        {operatingCosts ? (
          <table className={styles.prices + ' ' + styles.savings}>
            <caption className="sr-only">Kosten und Ersparnis mit OpenHealth über {months} Monate</caption>
            <thead>
              <tr><th scope="col">Software</th><th scope="col">Gesamt für {months} Monate</th><th scope="col">Mit OpenHealth zahlst du</th><th scope="col">Laufend pro Monat</th></tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">OpenHealth<span>{setup}</span><span>{describeSize(size)}</span></th>
                <td><span>Gesamt für {months} Monate</span>{price(total(operatingCosts))}</td>
                <td colSpan={2}>Deine Vergleichsbasis</td>
              </tr>
              {competitors.map(offer => {
                const saving = total(offer) - total(operatingCosts)
                const monthly = offer.monthly - operatingCosts.monthly
                const change = crossover(offer.once - operatingCosts.once, monthly)
                return (
                  <tr key={offer.name}>
                    <th scope="row">{offer.name}</th>
                    <td><span>Gesamt für {months} Monate</span>{price(total(offer))}</td>
                    <td><span>Mit OpenHealth zahlst du</span>
                      <b className={saving > 0 ? styles.saving : undefined}>{difference(saving)}</b>
                      {change && <small>{change}</small>}
                    </td>
                    <td><span>Laufend pro Monat</span>{difference(monthly)}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        ) : <p>Für den Vergleich bitte <a href="#kosten">gültige Betriebskosten eingeben oder ein Beispiel wählen</a>.</p>}
        {hasSurplus && <p className={styles.hint}>Ein negativer Gesamtbetrag bedeutet, dass die Pauschale die hier erfassten Kosten übersteigt. Weitere Kosten können hinzukommen.</p>}
      </div>
      <p className={styles.hint}>Die Gesamtsumme enthält die Startkosten{ti && ' und den TI-Anschluss abzüglich der Kassenpauschale'}. Der Monatsvergleich berücksichtigt nur laufende Kosten.
        Wir rechnen mit gleichbleibenden Preisen{ti && ' und Pauschalen'} von 2026.
        {size.therapists > 1 && practice === 'private' && ' Der Vergleich setzt für die Anbieter getrennte Einzelverträge voraus.'}
        {size.therapists > 1 && practice === 'physio' && ' Bei Optica Viva sind alle zusätzlichen Therapeuten als Vollzeitkräfte angesetzt.'}
        {practice === 'psycho' && ' Für RED medical gilt hier der reguläre Preis ohne den befristeten Rabatt. Heilberufs- und Praxisausweis sind nicht eingerechnet.'}
        {ti && ' Der spätere TI-Tarif für OpenHealth steht noch nicht fest. Das TI-Beispiel dient nur als Rechengrundlage.'}</p>
    </div>
  )
}
