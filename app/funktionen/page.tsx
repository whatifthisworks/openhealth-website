import { existsSync } from 'node:fs'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Screen from '@/components/screen'
import { Intro, TourLink } from '@/components/shared'
import { groups } from '@/content/features'
import { catalog, examples } from '@/content/catalog'
import Catalog from './catalog'
import { edition } from '@/content/release'
import { pageMetadata } from '@/content/social'
import FeatureNav, { FeatureSummary } from './navigation'
import './features.css'

export const metadata = pageMetadata('funktionen', {
  title: 'Funktionen',
  description: `Durchsuche die Funktionen von OpenHealth ${edition} vom ersten Termin bis zur Abrechnung. Was zeigt die Demo, was läuft im Labor und was ist geplant?`,
})

export default function Funktionen() {
  return (
    <>
      <div className="feature-intro">
        <Intro kicker={`Funktionen · ${edition}`} title="OpenHealth im Praxisalltag" actions={
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a className="btn btn-blue" href="#beispiele">Beispiele mit Bildern</a>
            <Link className="text-link mb-auto" href="/rundgang/#psychotherapie">Privatpraxis im Rundgang <ArrowRight aria-hidden /></Link>
            <Link className="text-link mb-auto" href="/wechsel-und-betrieb/">Wechsel und Betrieb <ArrowRight aria-hidden /></Link>
          </div>
        }>
          Vom ersten Termin bis zur Rechnung. Entdecke die Lesedemo, probiere Abläufe im lokalen Labor mit erfundenen Daten aus oder sieh dir die nächsten Entwicklungsziele an.
        </Intro>
      </div>
      <Catalog sections={catalog} examples={examples} />
      <div className="wrap" id="beispiele">
        <div className="eyebrow">Im Labor · Nur mit Testdaten</div>
        <h2>Einblicke in die Testpraxis</h2>
      </div>
      <FeatureNav>
        {groups.map(({ id, label, icon: Icon }) => (
          <a key={id} href={'#' + id}><Icon size={18} aria-hidden />{label}</a>
        ))}
      </FeatureNav>
      <div className="wrap feature-groups">
        {groups.map(({ id, heading, items }) => (
          <section className="feature-group" id={id} key={id} aria-labelledby={id + '-title'}>
            <h2 id={id + '-title'}>{heading}</h2>
            {items.map(({ title, text, screen, companion, steps, more, example }, index) => (
              <div className="feature-item" key={screen.name}>
                <details id={'bild-' + screen.name} name={id} open={index === 0}>
                  <FeatureSummary title={title} />
                  <p>{text}</p>
                  {(steps || more) && <div className="feature-links">
                    {steps?.map(step => (
                      <Link key={step} href={'/roadmap/#v' + step.replace('.', '-')}>Roadmap {step}<ArrowRight size={15} aria-hidden /></Link>
                    ))}
                    {more && <Link href={more.href}>{more.label}<ArrowRight size={15} aria-hidden /></Link>}
                  </div>}
                </details>
                <div className={companion ? 'feature-image phones' : 'feature-image'}>
                  {example && !existsSync('public/screens/' + screen.name + '.png') ? (
                    <figure className="feature-example">
                      <figcaption>{example.heading}</figcaption>
                      <dl>
                        {example.rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
                      </dl>
                    </figure>
                  ) : <div className="frame"><Screen {...screen} priority={id === 'planung' && index === 0} /></div>}
                  {companion && <div className="frame"><Screen {...companion} /></div>}
                </div>
              </div>
            ))}
          </section>
        ))}
      </div>
      <section className="strip">
        <div className="wrap flex flex-wrap items-center justify-between gap-6">
          <div><h2>Wie greift das ineinander?</h2><p>Physiotherapie und Psychotherapie in jeweils sechs Schritten.</p></div>
          <TourLink />
        </div>
      </section>
    </>
  )
}
