import Link from 'next/link'
import { ArrowRight, Calculator, CodeXml, FileArchive, Handshake, Monitor, PiggyBank } from 'lucide-react'
import Preview from '@/components/preview'
import HeroLandscape from '@/components/hero-landscape'
import { Invitation } from '@/components/shared'
import DemoPicker from '@/components/demo-picker'
import { demoUrl } from '@/content/demo'
import { edition } from '@/content/release'
import { pageMetadata } from '@/content/social'

export const metadata = pageMetadata('openhealth', {
  title: 'OpenHealth – Praxissoftware ohne Lizenzgebühren und Lock-in',
  description: 'Mit OpenHealth sparst du Lizenzgebühren, wählst deine IT-Betreuung frei und kannst deine Daten mitnehmen. Berechne die Kosten für deine Praxis und teste die Open-Source-Software mit erfundenen Daten.',
})

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <HeroLandscape />
          <h1>Praxissoftware ohne Lock-in.<br /><span>0 € Lizenzgebühren.</span></h1>
          <p>Mit OpenHealth verwaltest du Termine und Akten im eigenen Praxisnetz. Du wählst deine IT-Betreuung selbst und kannst deine Daten mitnehmen.</p>
          <div className="actions">
            <DemoPicker url={demoUrl} primary />
            <Link href="/wechsel-und-betrieb/#kosten" className="btn btn-white"><Calculator size={21} aria-hidden /> Ersparnis berechnen</Link>
          </div>
        </div>
        <Preview />
      </section>
      <section className="wrap principles">
        <div>
          <PiggyBank aria-hidden />
          <h3>Lizenzkosten sparen</h3>
          <p>Auch für neue Teammitglieder und weitere Arbeitsplätze fallen keine Lizenzgebühren an. Wie viel du insgesamt sparst, hängt von Einrichtung, Server und Wartung ab.</p>
          <Link href="/wechsel-und-betrieb/" className="text-link">Rechenbeispiel ansehen <ArrowRight aria-hidden /></Link>
        </div>
        <div>
          <Handshake aria-hidden />
          <h3>IT-Dienstleister frei wählen</h3>
          <p>OpenHealth ist Open Source und läuft auf deinem eigenen Server. Wechselst du die IT-Firma, kann das neue Team die bestehende Installation übernehmen.</p>
          <Link href="/wechsel-und-betrieb/#unabhaengig" className="text-link">Mehr zum Eigenbetrieb <ArrowRight aria-hidden /></Link>
        </div>
        <div>
          <FileArchive aria-hidden />
          <h3>Daten mitnehmen</h3>
          <p>Dein exportiertes Archiv bleibt auch ohne OpenHealth offline lesbar. Ein Testimport zeigt, welche Inhalte eine andere Praxissoftware übernehmen kann.</p>
          <a href="/wechsel-und-betrieb/#migration" className="text-link">Datenwechsel testen <ArrowRight aria-hidden /></a>
        </div>
      </section>
      <section className="paths">
        <div className="wrap">
          <div className="eyebrow">Das Projekt kennenlernen</div>
          <h2>Zwei Wege zu OpenHealth</h2>
          <div className="grid gap-6 md:grid-cols-2">
            <article>
              <Monitor className="mb-6" />
              <h3>Für Praxisteams</h3>
              <p>Wie geht die Physiotherapie nach einer Absage weiter? Was sieht die Abrechnung von einer vertraulichen Sitzung? Spiele beide Fälle mit Testdaten durch.</p>
              <div className="flex flex-wrap gap-x-5 gap-y-2">
              <Link href="/rundgang/" className="text-link">Physiotherapie <ArrowRight /></Link>
              <Link href="/rundgang/#psychotherapie" className="text-link">Psychotherapie <ArrowRight /></Link>
              </div>
            </article>
            <article>
              <CodeXml className="mb-6" />
              <h3>Für Entwickler</h3>
              <p>Erkunde die Praxis-API, teste sieben Schnittstellenpakete oder binde ein lokales Bildarchiv an. Für die ersten Beispiele reicht Node.js.</p>
              <Link href="/entwickler/#schnittstellen" className="text-link">Schnittstellen erkunden <ArrowRight /></Link>
            </article>
          </div>
          <div className="paths-roadmap">
            <div>
              <h3>Was steckt in {edition}?</h3>
              <p>Zwei Teams planen für Nora dieselben sechs Termine. Was ändert sich auf dem Beleg, wenn die Praxis auf der erfundenen Insel Auen liegt?</p>
            </div>
            <Link href="/roadmap/" className="text-link">Roadmap ansehen <ArrowRight /></Link>
          </div>
        </div>
      </section>
      <Invitation />
    </>
  )
}
