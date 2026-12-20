import Link from 'next/link'
import { ArrowRight, CodeXml, GitPullRequest, Monitor, Puzzle, Server } from 'lucide-react'
import Preview from '@/components/preview'
import HeroLandscape from '@/components/hero-landscape'
import { Invitation } from '@/components/shared'
import DemoPicker from '@/components/demo-picker'
import { demoUrl } from '@/content/demo'
import { edition } from '@/content/release'
import { pageMetadata } from '@/content/social'

export const metadata = pageMetadata('openhealth', {
  title: 'OpenHealth – Offene Praxissoftware',
  description: 'OpenHealth ist ein Open-Source-Experiment für lokal betriebene Praxissoftware. Erkunde den Praxisalltag mit Testdaten und entwickle das Projekt mit.',
})

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <HeroLandscape />
          <h1>Offene Praxissoftware.<br /><span>Gemeinsam entwickelt.</span></h1>
          <p>OpenHealth verbindet Terminplanung, Patientenakten und Dokumentation. Lokal betrieben und von der Community gestaltet.</p>
          <div className="actions">
            <DemoPicker url={demoUrl} primary />
            <Link href="/entwickler/" className="btn btn-white"><CodeXml size={21} /> Für Entwickler</Link>
          </div>
        </div>
        <Preview />
      </section>
      <section className="wrap principles">
        <div>
          <Server />
          <h3>Lokal betreiben</h3>
          <p>Die Kernfunktionen laufen nach der Installation im eigenen Praxisnetz, auch ohne Internetverbindung.</p>
        </div>
        <div>
          <Puzzle />
          <h3>Fachlich erweitern</h3>
          <p>Ein gemeinsamer Kalender, unterschiedliche Formulare. Wähle die <Link href="/module/" className="text-link">Module</Link> aus, die du mit deinem Team erproben möchtest.</p>
        </div>
        <div>
          <GitPullRequest />
          <h3>Offen entwickeln</h3>
          <p>Der Code steht unter der AGPL-3.0. Praxisteams und Entwickler können gemeinsam Abläufe prüfen und verbessern.</p>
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
