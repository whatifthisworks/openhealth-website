import Link from 'next/link'
import { ArrowDown, ArrowRight, ArrowUpRight, Info, KeyRound, HardDrive, LifeBuoy } from 'lucide-react'
import { Intro } from '@/components/shared'
import { pageMetadata } from '@/content/social'
import { docs } from '@/content/documentation'
import { edition } from '@/content/release'
import { Calculator } from './costs'
import { Checklist } from './tools'
import styles from './betrieb.module.css'

export const metadata = pageMetadata('wechsel-und-betrieb', {
  title: 'Wechsel und Betrieb',
  description: 'Berechne den Eigenbetrieb von OpenHealth, vergleiche Preise für Praxissoftware und prüfe die TI-Pauschale. Mit Checkliste für Installation, Datenmigration und Sicherheit.',
})

const chapters = [
  ['kosten', 'Kosten'], ['preisvergleich', 'Preisvergleich'], ['ti-pauschale', 'TI-Pauschale'], ['ersparnis', 'Ersparnis'],
  ['installation', 'Installation'], ['migration', 'Datenmigration'],
  ['sicherheit', 'Sicherheit'], ['checkliste', 'Checkliste'],
]

export default function Betrieb() {
  return (
    <div className={styles.page}>
      <Intro kicker={`Für Praxis und IT · ${edition}`} title="Wechsel und Betrieb" actions={
        <nav className={styles.chapters} aria-label="Wechsel und Betrieb">
          {chapters.map(([id, name]) => <a key={id} href={'#' + id}>{name} <ArrowDown size={16} aria-hidden /></a>)}
        </nav>
      }>
        Was kostet ein eigener Server? Welche Daten kommen beim Umstieg mit?
        Plane mit deinem Team eine Wechselprobe. Nutze in der Alpha ausschließlich erfundene Daten.
      </Intro>
      <div className="wrap">
        <section id="kosten" className={styles.costs}>
          <div className="eyebrow">01 · Kosten</div>
          <h2>Was kostet der Eigenbetrieb?</h2>
          <p>Für OpenHealth zahlst du dank der <a href="/lizenz.txt">AGPL-3.0</a> keine Lizenzgebühr.
            Wie viel der Betrieb kostet, hängt vor allem davon ab, ob du schon einen Server hast und wer ihn betreut.</p>
          <noscript><p>Das Beispiel zeigt eine Einzelpraxis mit neuem Server und IT-Service. Aktiviere JavaScript, um Beträge und Praxisart zu ändern.</p></noscript>
          <Calculator />
        </section>

        <section id="installation" className={styles.split}>
          <div>
            <div className="eyebrow">02 · Installation</div>
            <h2>Vom ersten Blick zur Testpraxis</h2>
            <p>Die Kernfunktionen laufen nach der Einrichtung im eigenen Netz. Die Arbeitsplätze greifen im Browser auf den lokalen Server zu.</p>
            <Link href="/entwickler/#installation" className="text-link">Lokale Demo einrichten <ArrowRight aria-hidden /></Link>
          </div>
          <ol>
            <li>
              <h3>Ohne Installation ansehen</h3>
              <p>In der <Link href="/funktionen/#umfang">Lesedemo für vier Fachrichtungen</Link> kannst du Kalender und Akten ansehen. Änderungen lassen sich dort nicht speichern.</p>
            </li>
            <li>
              <h3>Selbst einen Fall bearbeiten</h3>
              <p>Für die lokale Demo brauchst du den Quellcode, Node.js 24, Docker mit Compose v2, OpenSSL und eine POSIX-Shell.
                Starte im Projektordner <code>npm run demo</code>. Die vereinfachte Anmeldung ist nur für lokale Tests gedacht.</p>
            </li>
            <li>
              <h3>Den Betrieb getrennt erproben</h3>
              <p>Richte mit deiner IT eine separate Testumgebung mit HTTPS ein. Keycloak übernimmt die Anmeldung. Praxisdaten und Konten liegen in getrennten PostgreSQL-Datenbanken. Prüft das Zusammenspiel mit zwei Arbeitsplätzen.</p>
            </li>
          </ol>
        </section>

        <section id="migration" className={styles.migration}>
          <div className="eyebrow">03 · Datenmigration</div>
          <h2>Was kommt beim Wechsel mit?</h2>
          <p>Eine lokale Probe mit synthetischen Beispielen für lemniscus zeigt, wo Fehler auffallen können.
            Die Bestätigung mit Originalformaten und einem Testkonto steht aus. Die Kompatibilität mit Fremdsoftware ist offen.</p>
          <dl>
            <div>
              <dt>Stammdaten</dt>
              <dd>Im ersten Versuch legte OpenHealth zwei von vier Testakten an und stellte zwei zur Klärung zurück. Beim erneuten Import entstanden keine Dubletten.</dd>
            </div>
            <div>
              <dt>Kalender</dt>
              <dd>Verlegungen und Absagen ließen sich lokal nachspielen. Nach einem Abbruch erschienen sechs Serientermine jeweils einmal. Änderungen an derselben Buchung in beiden Systemen sind noch offen.</dd>
            </div>
            <div>
              <dt>Verlauf und Dateien</dt>
              <dd>Die vollständige Übernahme laufender Verordnungen, Behandlungsnachweise und Anhänge steht aus. Plane mit dem bisherigen Anbieter eine Feldliste und einen Testexport mit erfundenen Fällen.</dd>
            </div>
            <div>
              <dt>Export und Rückweg</dt>
              <dd>Das vollständige Archiv lässt sich mit einem separaten Leser ohne OpenHealth prüfen. Es enthält auch interne Entwürfe und ist unverschlüsselt. Schütze die Datei gesondert. Ob das Zielsystem die Daten einlesen kann, muss ein eigener Test zeigen.</dd>
            </div>
          </dl>
          <h3 id="stichtag" className="mt-8">Eine Privatpraxis zieht um</h3>
          <p>Robin hat zwölf bewilligte Einheiten, zwei sind verbraucht. Importiert eine offene Testtabelle, ordnet die Spalten zu und prüft die Vorschau. Bleiben zehn Einheiten übrig? Der Verlustbericht zeigt, was ihr von Hand klären müsst.</p>
          <p>Wiederholt die Probe mit einem Nachtrag zum Stichtag. Prüft den Saldo der Altrechnungen, die offenen Termine und die Originaldokumente. Die Profile für Elefant, psyprax, EPIKUR und RED medical benötigen offene Tabellen. Geschlossene Herstellersicherungen lassen sich damit nicht einlesen.</p>
          <a className="text-link" href={docs + 'start/migration/'} hrefLang="en">CSV-Beispiel und Nachimport (EN) <ArrowUpRight aria-hidden /></a>
          <p>Vergleicht vor und nach jedem Test Anzahl, Zuordnung und Inhalt. Stoppt bei Abweichungen, haltet die Lücken fest und erprobt die Rückkehr zum Ausgangsstand.</p>
          <Link className="text-link" href="/funktionen/#praxiswechsel">So nimmt eine Patientin einzelne Unterlagen mit <ArrowRight aria-hidden /></Link>
        </section>

        <section id="sicherheit" className={styles.security}>
          <div className="eyebrow">04 · Sicherheit und Support</div>
          <h2>Wer kümmert sich im Alltag?</h2>
          <p>In der lokalen Monatsprobe blieben nach der Wiederherstellung neun Sitzungen, drei Rechnungen und 402,75 Euro offene Forderungen erhalten. Das Team prüfte auch, dass entzogene Rechte gesperrt blieben. Die Probe an einem unabhängigen Standort steht aus.</p>
          <a className="text-link" href={docs + 'start/operations/'} hrefLang="en">Betriebsprobe wiederholen (EN) <ArrowUpRight aria-hidden /></a>
          <div className={styles.columns}>
            <article>
              <KeyRound aria-hidden />
              <h3>Zugänge und Rechte</h3>
              <p>Die Praxisleitung legt fest, was Empfang, Behandlung und Vertretung sehen und ändern dürfen. Testet persönliche Konten mit zweitem Faktor und prüft, ob nach einer Vertretung der Zugriff endet.</p>
              <p>OpenHealth verschlüsselt ausgewählte Inhalte. Metadaten und heruntergeladene Dokumente brauchen eigenen Schutz.</p>
            </article>
            <article>
              <HardDrive aria-hidden />
              <h3>Sicherung und Wiederanlauf</h3>
              <p>Die IT sichert beide Datenbanken und die Konfiguration verschlüsselt. Verwahrt die Schlüssel getrennt und prüft regelmäßig auf einem Ersatzgerät, ob sich die letzte Sitzung und ihre Dokumente wieder öffnen lassen.</p>
              <a className="text-link" href="https://www.bsi.bund.de/SharedDocs/Downloads/DE/BSI/Grundschutz/IT-GS-Kompendium_Einzel_PDFs_2023/03_CON_Konzepte_und_Vorgehensweisen/CON_3_Datensicherungskonzept_Edition_2023.pdf?__blob=publicationFile&v=3">BSI zur Datensicherung (PDF) <ArrowUpRight aria-hidden /></a>
            </article>
            <article>
              <LifeBuoy aria-hidden />
              <h3>Wartung und Hilfe</h3>
              <p>Vereinbart mit der IT, wer Updates testet, bei Ausfällen erreichbar ist und den alten Stand wiederherstellt. Verbindliche Reaktionszeiten sind im Projekt bisher offen.</p>
              <Link className="text-link" href="/roadmap/#v4-0">Übergabe an ein IT-Team <ArrowRight aria-hidden /></Link>
            </article>
          </div>
          <p className={styles.notice}><Info size={20} aria-hidden /> Vor dem Praxiseinsatz stehen die Erprobung vor Ort und unabhängige Prüfungen aus.</p>
        </section>
        <Checklist />
      </div>
    </div>
  )
}
