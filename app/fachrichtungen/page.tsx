import Link from 'next/link'
import { ArrowRight, Plus } from 'lucide-react'
import { Intro, TourLink } from '@/components/shared'
import Screen from '@/components/screen'
import { pageMetadata } from '@/content/social'

export const metadata = pageMetadata('fachrichtungen', {
  title: 'Fachrichtungen',
  description: 'Fachmodule für Physiotherapie, Psychotherapie und weitere Bereiche mit erfundenen Testfällen kennenlernen.',
})

const modules = [
  ['Ergotherapie', 'Vom Alltagsbefund zum gemeinsam vereinbarten Ziel. Wenn Material fehlt, lässt sich eine Zieländerung mit dem ursprünglichen Befund verknüpfen.'],
  ['Logopädie', 'Übungspläne, Verlauf und Berichtsentwürfe gehören zusammen. Eine Auskunftsanfrage kann das Team gesondert dokumentieren.'],
  ['Hausarztpraxis', 'Das Team erfasst Änderungen an der Medikation mit Quellenangabe und hält Rückfragen zu einem Befund bis zur Klärung fest.'],
  ['Zahnarztpraxis', 'Im Zahnschema dokumentiert das Team Befunde und Behandlungen. Es gleicht die Prophylaxe mit dem Kalender ab und vergleicht parodontale Messwerte. Beim Heil- und Kostenplan bleiben Eigenanteil, Entscheidung und Laborauftrag je Fassung nachvollziehbar. Mit Testdaten lassen sich Bilder einem Zahn zuordnen, BEMA- und GOZ-Positionen nachrechnen sowie Anträge und Laboraufträge an einer Teststelle erproben.'],
  ['Augenheilkunde', 'Messwerte für das rechte und linke Auge werden getrennt erfasst. Verworfene Werte bleiben mit einem Qualitätsvermerk lesbar.'],
  ['Heilpraktiker', 'Vom Erstgespräch bis zur dokumentierten Leistung lassen sich Umfang und Vereinbarungen prüfen. Ein ausgefallener Termin wird mit Grund erfasst.'],
]

export default function Fachrichtungen() {
  return (
    <>
      <Intro kicker="Fachrichtungen" title="Was braucht eure Praxis?" actions={
        <Link className="btn btn-blue mt-6" href="/module/">Alle Module entdecken <ArrowRight size={18} aria-hidden /></Link>
      }>
        Jede Fachrichtung bringt eigene Formulare und Abläufe mit. Alle hier gezeigten Module sind im Test und für erfundene Fälle gedacht.
      </Intro>
      <div className="wrap subjects">
        <section className="split">
          <div>
            <h2>Physiotherapie</h2>
            <p>Eine Verordnung, sechs Termine und eine Absage. Der Empfang plant die Serie. Das Behandlungsteam dokumentiert Sitzungen, Nachträge und den Abschluss.</p>
            <TourLink />
          </div>
          <div className="frame"><Screen name="fertig" alt="Abgeschlossene Physiotherapie-Serie mit Ersatztermin und Bericht" priority /></div>
        </section>
        <section className="split reverse">
          <div>
            <h2>Psychotherapie</h2>
            <p>Vom ersten freien Platz bis zur Teilzahlung. Der Empfang reserviert Termine, die Behandlung bestätigt Einheiten und wählt Passagen für den Bericht aus. Die Abrechnung sieht die Leistung. Die Gesprächsnotizen bleiben beim Behandlungsteam.</p>
            <Link className="text-link" href="/rundgang/#psychotherapie">Privatpraxis im Rundgang <ArrowRight /></Link>
          </div>
          <div className="frame"><Screen name="psychotherapie" alt="Testfall aus der Psychotherapie mit einem Formular für die Sitzungsdokumentation" /></div>
        </section>
        <section className="split">
          <div>
            <h2>Radiologie</h2>
            <p>Ein MRT-Auftrag fürs rechte Knie steht auf der Arbeitsliste. Ein offener Punkt in der Vorbereitung stoppt die Durchführung. Nach der Klärung ordnet das Team die Testserie zu, prüft den Befund und gibt eine Fassung intern frei.</p>
            <p>Mit Orthanc und OHIF lassen sich synthetische Schnittbilder neben dem Befund ansehen. Geräteansteuerung und diagnostische Nutzung sind ausgeschlossen.</p>
            <Link className="text-link" href="/funktionen/#bild-module/radiology/3">Vom Auftrag zur Freigabe <ArrowRight /></Link>
          </div>
          <div className="frame"><Screen name="module/radiology/1" alt="MRT-Auftrag mit Überweisung und Termin in einer Testakte" /></div>
        </section>
        <section className="more-subjects">
          <div>
            <h2>Weitere Fachmodule</h2>
            <p>Für jedes dieser Module gibt es drei Beispielfälle im Projekt. Welche Situation aus deiner Fachrichtung fehlt?</p>
            <Link className="text-link" href="/entwickler/#module">Ein eigenes Modul entwerfen <ArrowRight /></Link>
          </div>
          <div>{modules.map(([name, text]) => <details key={name}>
            <summary>{name} <Plus size={21} /></summary>
            <p>{text}</p>
          </details>)}</div>
        </section>
      </div>
    </>
  )
}
