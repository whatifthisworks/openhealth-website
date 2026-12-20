import { CalendarDays, ChevronDown, Cloud, FileText, Info, Settings2, UsersRound, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { entryRights, type Module, type ModuleId } from '../modules'
import styles from '../access.module.css'

// Bundled server actions are separate from the manifest's form permissions.
const workflows: Partial<Record<ModuleId, string>> = {
  physiotherapy: 'Der Empfang darf Verordnungen aufnehmen und Serien im Kalender planen. Das gibt ihm keinen Zugriff auf die Behandlungsnotizen.',
  remedies: 'Die Prüfung liest auch Termine und die zugehörigen Verordnungen, Sitzungen, Nachweise, Berichte und Abschlüsse aus der Physiotherapie. Dafür gelten eigene Leserechte.',
  'therapy-group': 'Mit Buchungsrechten und Zugriff auf die Stammdaten kann der Empfang Plätze und Wartelisten ohne Aktenzugriff verwalten. Persönliche Rückmeldungen brauchen zusätzlich Aktenrechte.',
  'patient-intake': 'Für Anfragen und Platzangebote braucht das Team Zugriff auf Stammdaten und Kalender. Erst mit zusätzlichen Akten- und Formularrechten kann es vertrauliche Antworten prüfen und übernehmen.',
  'private-therapy': 'Je nach Arbeitsschritt prüft OpenHealth zusätzlich die Rechte für Termine, Psychotherapie, Therapieplanung und Privatabrechnung.',
  billing: 'Für den Kontostand müssen alle Abrechnungsformulare lesbar sein. Rechnungen ausstellen, stornieren und Zahlungen buchen sind getrennte Rechte.',
  hmv: 'Für Entwürfe, Genehmigungen, Stornos und Statistiken gibt es eigene Rechte. Der Statistikexport erfordert zusätzlich das Exportrecht.',
  dentistry: 'Bildbelege erfordern Dokumentenrechte. Für den Testaustausch braucht das Team das Exportrecht. Beim Laborversand prüft OpenHealth auch die Rechte im Modul Zahntechnik.',
  'occupational-therapy': 'Um ein Therapieziel zu ändern, brauchst du Leserechte für alle fünf Formulare. So bleibt der bisherige Verlauf nachvollziehbar.',
  radiology: 'Wer Untersuchungstermine bucht oder absagt, braucht zusätzlich das Recht, Termine zu verwalten. Befunde und Freigaben haben getrennte Formularrechte.',
  kim: 'Für das separate KIM-Postfach im Testbetrieb braucht die Praxisleitung zusätzlich Akten- und Exportrechte. Die Rechte für Entwürfe allein reichen dafür nicht aus.',
}

function Row({ icon: Icon, label, children }: { icon: LucideIcon; label: string; children: ReactNode }) {
  return <div className={styles.row}>
    <dt><Icon size={19} aria-hidden />{label}</dt>
    <dd>{children}</dd>
  </div>
}

function DisplayAccess() {
  return <>
    <dl>
      <Row icon={FileText} label="Patientenakten">
        Keine Lese- oder Schreibrechte für Akteneinträge. Das Schild übernimmt weder Patientennamen noch Termintitel aus dem Kalender.
      </Row>
      <Row icon={UsersRound} label="Praxisleitung">
        Nur die Praxisleitung darf Rahmen einrichten und Bilder senden. Dafür braucht sie die Rechte „Praxisdaten verwalten“ und „Termine lesen“.
      </Row>
      <Row icon={CalendarDays} label="Praxis und Kalender">
        OpenHealth liest Öffnungszeiten, Räume und je nach Schild die Teamzuordnung aus dem Tagesplan. Die Vorschau entsteht auf dem Praxisserver.
      </Row>
      <Row icon={Cloud} label="paperlesspaper Cloud">
        Beim Verbinden ruft OpenHealth Organisationen und Geräte per API-Schlüssel ab. Der Server speichert den Schlüssel verschlüsselt.
        Beim Senden überträgt er das fertige Bild per HTTPS. Nach gesonderter Freigabe sendet die Automatik geänderte Schilder ohne erneute Bestätigung.
      </Row>
    </dl>
    <div className={styles.notice}>
      <Info size={19} aria-hidden />
      <span>Verwende für Titel, Räume und Teams neutrale Bezeichnungen ohne Patientendaten. Beim Trennen bleibt das letzte Bild in der Cloud und auf dem Rahmen erhalten.</span>
    </div>
  </>
}

function FormAccess({ item }: { item: Module }) {
  const workflow = workflows[item.id]
  return <dl>
    <Row icon={FileText} label="Formulare">
      <strong>{entryRights(item)}</strong> von Einträgen in {item.forms.length === 1 ? 'diesem Formular' : 'den Formularen dieses Moduls'}.
      Für Einträge in der Patientenakte prüft der Server zusätzlich deine Rechte für die jeweilige Akte und das Formular.
    </Row>
    <Row icon={UsersRound} label="Standardrollen">
      {item.treatmentAccess === 'all' ? 'Praxisleitung und Behandlung haben diese Formularrechte.' :
        item.treatmentAccess === 'service' ? 'Die Praxisleitung hat Zugriff auf alle Formulare. Die Rolle Behandlung darf nur Leistungen lesen und erfassen.' :
          'Standardmäßig hat nur die Praxisleitung diese Formularrechte. Weitere Rollen brauchen eine ausdrückliche Freigabe.'}
      {' '}Die aktuelle Vergabe findest du unter „Einstellungen → Rollen &amp; Rechte“ in deiner Praxis.
    </Row>
    {workflow && <Row icon={Settings2} label="Weitere Rechte">{workflow}</Row>}
  </dl>
}

export default function Access({ item }: { item: Module }) {
  const display = item.id === 'paperlesspaper'
  return (
    <section className={styles.access} id="zugriffsrechte" aria-labelledby="rechte-titel">
      <h2 id="rechte-titel">Zugriffsrechte</h2>
      {display ? <DisplayAccess /> : <FormAccess item={item} />}
      <details className={styles.technical}>
        <summary>Technische Rechte <ChevronDown size={17} aria-hidden /></summary>
        {display ? <>
          <div>Modulmanifest ohne Formularrechte</div>
          <div>Praxisleitung · <code>core.practice.manage</code> · <code>core.calendar.read</code></div>
        </> : <>
          <div>Modulmanifest · {item.permissions.map(permission => <code key={permission}>{permission}</code>)}</div>
          {item.forms.map(form => <div key={form.id}>
            {form.name} · {item.permissions.map(permission =>
              <code key={permission}>{[item.id, form.id, permission.split(':')[1]].join('.')}</code>)}
          </div>)}
        </>}
      </details>
    </section>
  )
}
