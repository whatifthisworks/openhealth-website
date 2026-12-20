import Link from 'next/link'
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronDown, FileArchive, Handshake, Server } from 'lucide-react'
import { pageMetadata } from '@/content/social'
import { docs } from '@/content/documentation'
import { edition } from '@/content/release'
import { Calculator, SavingsExample } from './costs'
import { Checklist } from './tools'
import styles from './betrieb.module.css'

export const metadata = pageMetadata('wechsel-und-betrieb', {
  title: 'Lizenzkosten sparen und unabhängig bleiben',
  description: 'OpenHealth kostet 0 € an Lizenzgebühren. Vergleiche die Betriebskosten für deine Praxis und erfahre, wie du die IT-Betreuung wechselst und deine Daten mitnimmst.',
})

export default function Betrieb() {
  return (
    <div className={styles.page}>
      <div className="intro">
        <div className={'wrap ' + styles.hero}>
          <div>
            <div className="eyebrow">Wechsel und Betrieb · {edition}</div>
            <h1>Lizenzkosten sparen.<br /><span>Ohne Lock-in.</span></h1>
            <p className="lead">Mit OpenHealth zahlst du <strong>0 € Lizenzgebühren</strong>, auch wenn dein Team wächst.
              Du wählst deine IT-Betreuung selbst und kannst deine Daten jederzeit mitnehmen.</p>
            <div className={styles.actions}>
              <a className="btn btn-blue" href="#kosten">Ersparnis berechnen <ArrowDown size={18} aria-hidden /></a>
              <a className="text-link" href="#unabhaengig">So bleibst du unabhängig <ArrowDown aria-hidden /></a>
            </div>
          </div>
          <SavingsExample />
        </div>
      </div>
      <div className="wrap">
        <section id="unabhaengig">
          <h2>Deine Praxis entscheidet</h2>
          <div className={styles.columns}>
            <article>
              <Server aria-hidden />
              <h3>Ohne Pflichtabo arbeiten</h3>
              <p>OpenHealth ist <a href="/lizenz.txt">Open Source</a> und läuft auf deinem eigenen Server. Für die Arbeit im Praxisnetz brauchst du kein Cloud-Abo.</p>
            </article>
            <article>
              <Handshake aria-hidden />
              <h3>IT-Dienstleister wechseln</h3>
              <p>Du betreust den Server selbst oder beauftragst eine IT-Firma. Bei einem Wechsel kann das neue Team die Installation übernehmen.</p>
            </article>
            <article>
              <FileArchive aria-hidden />
              <h3>Daten mitnehmen</h3>
              <p>Das exportierte Archiv lässt sich offline ohne OpenHealth lesen. Welche Daten eine andere Praxissoftware übernehmen kann, prüfst du mit einem Testimport.</p>
            </article>
          </div>
        </section>

        <section id="kosten" className={styles.costs}>
          <h2>Wie viel kann deine Praxis sparen?</h2>
          <p>Vergleiche Einrichtung und laufenden Betrieb mit zwei Softwaretarifen. Je nach Ausstattung und IT-Service kann OpenHealth auch mehr kosten.</p>
          <noscript><p>Das Beispiel zeigt eine Einzelpraxis mit eigenem Server über drei Jahre. Aktiviere JavaScript, um die Berechnung anzupassen.</p></noscript>
          <Calculator />
        </section>

        <section className={styles.guide}>
          <h2>Den Wechsel testen</h2>
          <p>OpenHealth ist eine Alpha. Verwende ausschließlich erfundene Daten.</p>
          <details className={styles.panel}>
            <summary>Wie starte ich eine Testpraxis? <ChevronDown aria-hidden /></summary>
            <p id="installation">In der <Link href="/funktionen/#umfang">Lesedemo</Link> kannst du Kalender und Akten direkt im Browser ansehen.
              Um selbst Fälle zu bearbeiten, richte die <Link href="/entwickler/#installation">lokale Demo</Link> ein.</p>
            <p>Teste mit deiner IT in einer getrennten Umgebung, ob Anmeldung und Zugriff von zwei Arbeitsplätzen funktionieren.</p>
          </details>
          <details className={styles.panel}>
            <summary>Welche Daten kann ich übernehmen und mitnehmen? <ChevronDown aria-hidden /></summary>
            <p id="migration">Stammdaten und Termine wurden mit erfundenen Beispielen für lemniscus getestet. Die Bestätigung im Fremdsystem und die vollständige Übernahme von Verordnungen, Verlauf und Anhängen stehen aus.</p>
            <h3 id="stichtag">Umzug zum Stichtag</h3>
            <p>Ordne die Spalten einer offenen Testtabelle zu und prüfe die Vorschau. Sind von zwölf bewilligten Sitzungen nach zwei Terminen noch zehn offen?
              Spiele Änderungen bis zum Stichtag nach und vergleiche Termine, Rechnungen und Dokumente. Kläre Lücken im Verlustbericht.</p>
            <a className="text-link" href={docs + 'start/migration/'} hrefLang="en">CSV-Beispiel und Nachimport (EN) <ArrowUpRight aria-hidden /></a>
            <h3>Export und Rückweg</h3>
            <p>Öffne das ZIP-Archiv mit dem unabhängigen Leser und teste den Import im Zielsystem. Das Archiv ist unverschlüsselt und enthält auch interne Entwürfe. Bewahre es auf einem verschlüsselten Datenträger auf.</p>
            <Link className="text-link" href="/funktionen/#praxiswechsel">Einzelne Unterlagen mitnehmen <ArrowRight aria-hidden /></Link>
          </details>
          <details className={styles.panel}>
            <summary>Wer kümmert sich um Sicherheit und Support? <ChevronDown aria-hidden /></summary>
            <p id="sicherheit">Die Praxisleitung legt Zugriffsrechte fest und prüft, ob ehemalige Vertretungen gesperrt sind. Vereinbart mit eurer IT, wer Updates testet und bei Ausfällen hilft.</p>
            <p>Die IT sichert beide Datenbanken und die Konfiguration verschlüsselt, verwahrt Schlüssel getrennt und testet die Wiederherstellung auf einem Ersatzgerät.</p>
            <p>Bei der lokalen Monatsprobe blieben neun Sitzungen und drei Rechnungen erhalten. Die unabhängige Prüfung vor Ort steht noch aus.</p>
            <div className={styles.actions}>
              <a className="text-link" href={docs + 'start/operations/'} hrefLang="en">Betriebsprobe (EN) <ArrowUpRight aria-hidden /></a>
              <Link className="text-link" href="/roadmap/#v4-0">Übergabe an ein IT-Team <ArrowRight aria-hidden /></Link>
            </div>
          </details>
          <details className={styles.panel}>
            <summary>Checkliste für Praxis und IT <ChevronDown aria-hidden /></summary>
            <Checklist />
          </details>
        </section>
      </div>
    </div>
  )
}
