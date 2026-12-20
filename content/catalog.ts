import { features } from './comparison'
import { demoUrl } from './demo'
import { docs } from './documentation'
import { groups } from './features'
import roadmap from './roadmap.json'

export type Stage = 'In der Demo' | 'Im Labor' | 'Geplant'
type Entry = { stage: Stage; title: string; description: string; href: string; link: string }
export type Section = { title: string; entries: Entry[] }

function demo(practice: string, title: string, description: string): Entry {
  const url = new URL(demoUrl)
  url.searchParams.set('fachbereich', practice)
  return { stage: 'In der Demo', title, description, href: url.href, link: 'Demo öffnen' }
}

function lab(title: string, description: string, href: string, link: string): Entry {
  return { stage: 'Im Labor', title, description, href, link }
}

// Some planned partner checks do not have a version number yet.
function proposal(title: string, description: string, href: string): Entry {
  return { stage: 'Geplant', title, description, href, link: 'Prüfplan' }
}

const repository = process.env.OPENHEALTH_REPOSITORY_URL?.trim()
const guides = (repository?.startsWith('https://github.com/') ? repository.replace(/\/+$/, '')
  : 'https://github.com/whatifthisworks/openhealth') + '/blob/main/docs/'

// Keep the descriptions and next checks in sync with the psychotherapy comparison.
function compared(area: 'planning' | 'therapy' | 'billing') {
  return features.filter(row => row.area === area).map(({ label, openhealth, proposal }) =>
    lab(label, openhealth.text, proposal ? '/roadmap/#v' + proposal.replace('.', '-') : '/vergleich/',
      proposal ? 'Prüfschritt ' + proposal : 'Vergleich'))
}

// A local prototype and the planned end-to-end workflow can have different scopes.
function planned(id: string, description?: string): Entry {
  const goal = roadmap.groups.find(group => group.id === id)
  if (!goal) throw new Error('Unbekanntes Ziel im Funktionsverzeichnis ' + id)
  return {
    stage: 'Geplant', title: goal.title, description: description ?? goal.summary,
    href: '/roadmap/#v' + id.replace('.', '-'), link: 'Ziel ' + id,
  }
}

export const catalog: Section[] = [
  {
    title: 'Lesedemo nach Fachrichtung',
    entries: [
      demo('physiotherapie', 'Physiotherapie', 'Eine Terminserie im Kalender verfolgen und Verordnung und Übungsplan in der Akte ansehen.'),
      demo('psychotherapie', 'Psychotherapie', 'Sitzungsprotokoll und Schlaftagebuch einer Testperson vergleichen.'),
      demo('hausarztpraxis', 'Hausarztpraxis', 'Laborbefund und Blutdruckprotokoll in den Beispieldokumenten öffnen.'),
      demo('zahnarztpraxis', 'Zahnarztpraxis', 'Vom Zahnschema zum Behandlungsplan und zum Auftrag für die Zahntechnik wechseln.'),
    ],
  },
  {
    title: 'Empfang, Termine und Behandlung',
    entries: [
      ...compared('planning'),
      lab('Patientenaufnahme und Nachrücken', 'Eigene Fragebögen, Online-Anfragen und Warteliste verbinden. Nach einer Absage ein passendes Angebot zur Annahme verschicken.', '#bild-portal-abgleich', 'Ablauf ansehen'),
      lab('Video in der Privatpraxis', 'Einladung widerrufen, nach Abbruch erneut ins Wartezimmer gehen und die Leistung nach dem Protokoll gesondert prüfen.', docs + 'start/integrations/#video', 'Videotest (EN)'),
      lab('Terminportal und Aufnahme', 'Anfragen aus dem Portal und vom Telefon abgleichen und Kontaktdaten am Tablet ergänzen.', '#bild-portal-abgleich', 'Portal ansehen'),
      lab('Aufgaben und Workflows', 'Regeln für Fristen und Rückrufe in der Vorschau prüfen. Offene Aufgaben im Team übergeben.', guides + 'workflows.md', 'Anleitung'),
      lab('Physiotherapie im Team', 'Eine Serie mit sechs Terminen planen, nach einer Absage eine Vertretung einsetzen und den Behandlungsbericht abschließen.', '/rundgang/', 'Rundgang'),
      lab('Hausbesuche', 'Ausgewählte Unterlagen mitnehmen und einen Entwurf im offenen Tablet-Tab später abgleichen.', '#bild-hausbesuch', 'Beispiel ansehen'),
      planned('14.0', 'Einladungen, Umbuchungen und Abbrüche mit einem zertifizierten Videodienst prüfen und die Sitzung genau einmal abrechnen.'),
      proposal('Regionale Terminvermittlung', 'Mit Partnerpraxen erproben, wie ein freier Platz vermittelt und eine doppelte Buchung vermieden werden kann.', guides + 'roadmap-weitere-prueffaelle.md'),
    ],
  },
  {
    title: 'Patientenakte, Dokumente und KI',
    entries: [
      ...compared('therapy'),
      lab('Psychotherapeutische Privatpraxis', 'Am Beispiel einer Absage das Kontingent prüfen, den Bericht freigeben und die Teilzahlung abgleichen.', '/rundgang/#psychotherapie', 'Rundgang starten'),
      lab('Lokale KI mit Ollama', 'Sitzungen vergleichen, Aufgaben finden und Gutachterberichte mit den Originalstellen abgleichen. Zwei lokale Modelle im Vergleich.', '#bild-schreibassistenz', 'Modellvergleich'),
      lab('Testdiagnostik', 'GAD-7 und SNAP-IV nach Fassung und Auskunftsperson getrennt verfolgen. Nur geprüfte Ergebnisse in einen Zwischenbericht übernehmen.', '#bild-module/psychometry/1', 'Verlauf ansehen'),
      lab('Dokumente und Suche', 'PDFs und Bilder mit lokaler Texterkennung (OCR) durchsuchen und die Fundstelle im Original prüfen.', '#bild-dokumenteneingang', 'Eingang ansehen'),
      lab('Aktenkopie und Berichte', 'Die Unterlagen einer Person ohne interne Entwürfe ausgeben. Berichte und Korrekturen getrennt an eine zweite Testpraxis übergeben.', '#bild-bericht', 'Übergabe'),
      lab('Geräte und Schnittstellen', 'GDT, LDT, DICOM und FHIR mit Beispieldateien erproben. Die Anbindung konkreter Geräte und Fremdsysteme muss separat geprüft werden.', '/roadmap/#v3-4', 'Gerätetest'),
      lab('Sprachsteuerung', 'Einen Nachtrag diktieren, die erkannte Person kontrollieren und den Text vor der Übernahme prüfen.', '/roadmap/#v2-3', 'Sprachtest'),
      planned('15.0', 'Zwei Fachkräfte sollen anhand von 20 Fallpaaren prüfen, wie sich die lokale KI auf Fehler und Korrekturzeit auswirkt.'),
      planned('18.0'),
    ],
  },
  {
    title: 'Fachmodule und Verordnungen',
    entries: [
      lab('Radiologie mit DICOM', 'MRT planen, synthetische Serien aus Orthanc in OHIF betrachten und eine freigegebene Befundfassung berichtigen.', '#bild-module/radiology/3', 'MRT-Fall ansehen'),
      lab('Kinder- und Jugendlichenpsychotherapie', 'Einwilligung, Vertretungsrecht und Auskunftsgrenzen je Bezugsperson erfassen. Nur ausgewählte Materialien teilen.', docs + 'start/practice/#family-access', 'Rollen prüfen (EN)'),
      lab('Weitere Fachrichtungen', 'Ergotherapie, Logopädie, Augenheilkunde und Heilpraktiker mit eigenen Formularen und Verläufen erproben.', '/fachrichtungen/', 'Fachrichtungen'),
      lab('Zahnmedizin und Zahntechnik', 'Prophylaxe, Parodontologie, Heil- und Kostenplan, BEMA und GOZ sowie Bildgebung und Laboraufträge mit Testfällen prüfen.', '/roadmap/#zahnarztpraxis', 'Prüffälle'),
      lab('Heilmittelverordnung', 'Muster 13 mit Testvorgaben ausfüllen und prüfen, wann die Ausstellung gesperrt bleibt.', docs + 'germany/hmv/', 'Prüfplan'),
      lab('DMP und Hautkrebsscreening', 'Beispielbögen für strukturierte Behandlungsprogramme und eHKS im Prüflabor als XML kontrollieren.', docs + 'germany/dmp/', 'Prüfplan'),
      lab('Studio und Marktplatz', 'Eigene Formulare und Gruppenangebote entwerfen, Rollen prüfen und Module über das SDK weitergeben.', '/funktionen/#module', 'Studio ansehen'),
      lab('Landesmodule', 'Dieselbe Physiotherapieserie unter zwei Regelwerken vergleichen und einen Regelwechsel nachvollziehen.', '/funktionen/#landesmodule', 'Noras Serie'),
    ],
  },
  {
    title: 'Abrechnung und Kommunikation',
    entries: [
      ...compared('billing'),
      lab('Tagesabschluss und Kostenplan', 'Fehlende Leistungszuordnungen klären, datierte Gebührenregeln prüfen und einen Erstantrag mit getrennten PKV- und Beihilfeanteilen vorbereiten.', docs + 'start/practice/#daily-review', 'Tagesabschluss (EN)'),
      lab('Privatrechnung und Monatsabschluss', 'PKV, Beihilfe und Selbstzahlung zuordnen. Mehrere Zusagen, Ratenplan, Mahnsperre und offene Restbeträge prüfen.', '#bild-rechnungen', 'Abrechnung ansehen'),
      lab('KV-Quartalsprobe', 'Zehn synthetische Fälle prüfen, zwei Kennungen korrigieren und die Testquittung abgleichen. Keine KV-Einreichung.', docs + 'start/practice/#quarterly-test', 'Korrekturlauf (EN)'),
      lab('eArztbrief im KIM-Labor', 'Testpostfächer mit verschlüsselten Dateien verbinden, Quittung und Antwort prüfen. Austausch ohne TI-Anschluss.', docs + 'start/integrations/#kim', 'Briefwechsel (EN)'),
      lab('Heilmittelprüfung', 'Preisstand, Fristen und Zuzahlungen in einem Testfall prüfen und Fehler vor der erneuten Ausgabe korrigieren.', guides + 'heilmittel.md', 'Testfall'),
      planned('11.0', 'Formulare, Gebühren, Rechnungen und Mahnablauf der Laborprobe unabhängig fachlich und steuerlich prüfen lassen.'),
      planned('12.0', 'Für die lokale Quartalsprobe stehen ein offizielles Prüfmodul, gepflegte EBM-Stände und eine unabhängige Gegenprüfung aus.'),
      planned('13.0', 'Arztbriefe über die Telematikinfrastruktur (TI) mit Signatur und unabhängiger Gegenstelle austauschen.'),
      proposal('Elektronische Patientenakte (ePA) und E-Rezept', 'Zugriff, Signatur und den Umgang mit Fehlern für jeden TI-Dienst separat prüfen. Eine produktive Anbindung steht aus.', docs + 'germany/ti-services/'),
      proposal('Heilmittelabrechnung', 'Mit einem Testpartner die Übermittlung nach § 302 SGB V vom Export über die Korrektur bis zum Zahlungsabgleich durchspielen.', docs + 'germany/billing/'),
    ],
  },
  {
    title: 'Patienten-App, Home und Praxiswechsel',
    entries: [
      lab('Persönlicher Zugang zur Patienten-App', 'Termine umbuchen, Kalender abonnieren, Fragebögen beantworten und freigegebene Rechnungen öffnen. Neutrale Push-Hinweise separat aktivieren.', docs + 'start/practice/#patient-app', 'App testen (EN)'),
      lab('Patienten-App', 'Maja liest ihren freigegebenen Übungsplan und stellt der Praxis eine Frage zu dieser Fassung.', '/funktionen/#patientenkontakt', 'App ansehen'),
      lab('OpenHealth Home', 'Maja sammelt Messwerte und Fragen im privaten Tagebuch. Nur die ausgewählte Frage erreicht das Team.', '/funktionen/#home', 'Tagebuch'),
      lab('Persönliche Unterlagenmappe', 'Beim Praxiswechsel nimmt Maja den aktuellen Plan und einen Bericht mit. Ihre private Notiz bleibt bei ihr.', '/funktionen/#praxiswechsel', 'Übergabe'),
      lab('Haushalt und Begleitung', 'Nach einer Umbuchung stimmt Maja Fahrt und Abholzeit neu ab. Die Praxis erhält keine Fahrtdaten.', '/funktionen/#haushalt', 'Abholung'),
      lab('Entlassung und Nachsorge', 'Lea verfolgt nach der Klinik offene Aufgaben bei Pflege, Apotheke und Praxis und wählt Angaben für die Notfallübersicht.', '/funktionen/#entlassung', 'Leas Entlassung'),
      proposal('Rehabilitation', 'Mit einem Partner prüfen, wie die Behandlung nach dem Wechsel in die Rehabilitation fortgesetzt wird.', guides + 'roadmap-weitere-prueffaelle.md'),
      planned('16.0'),
    ],
  },
  {
    title: 'Betrieb, Datenmigration und Zusammenarbeit',
    entries: [
      lab('Praxissteuerung', 'Zwölf Wochen mit Arbeitszeit, Abwesenheiten, Auslastung und simulierten Erlösen vergleichen.', docs + 'start/practice/#capacity', 'Kapazität prüfen (EN)'),
      lab('Digitale Schilder mit paperlesspaper', 'Türschild, Wegweiser und Öffnungszeiten lokal gestalten. Beim Versand erhält die Cloud das Bild.', docs + 'start/integrations/#paperlesspaper', 'Rahmen einrichten (EN)'),
      lab('Praxiswechsel mit Stichtag', 'Offene Tabellen zuordnen, Verlustbericht prüfen und Änderungen bis zum Stichtag nachtragen.', '/wechsel-und-betrieb/#stichtag', 'Import durchspielen'),
      lab('FHIR und SMART on FHIR', 'Einer Test-App Rechte für eine ausgewählte Akte erteilen und den Zugriff auf eine zweite Akte prüfen.', '/entwickler/#schnittstellen', 'Schnittstellen'),
      lab('Betriebsprobe der Privatpraxis', 'Vor und nach dem Wiederanlauf Rechnungen, Forderungen, Altzugänge und Aktenkopien abgleichen.', '/wechsel-und-betrieb/#sicherheit', 'Monatsprobe'),
      lab('Eigenbetrieb und Sicherheit', 'Zugriffsrechte, verschlüsselte Sicherungen und den Wiederanlauf auf einem Ersatzgerät erproben.', '/wechsel-und-betrieb/#sicherheit', 'Sicherheit'),
      lab('Import und Export', 'Stammdaten und Termine mit synthetischen Beispielen für lemniscus testen. Die Bestätigung im Fremdsystem steht aus.', '/wechsel-und-betrieb/#migration', 'Wechselprobe'),
      lab('API und Erweiterungen', 'Über die Praxis-API mit begrenzten Rechten auf Testdaten zugreifen und ein eigenes Modul in der Offline-Werkstatt prüfen.', '/entwickler/#api', 'API-Beispiel'),
      lab('Standorte und IT-Wechsel', 'Praxisprofile übertragen, Auslastung vergleichen und eine Behandlungsserie nach dem Wechsel der IT-Betreuung fortsetzen.', '/funktionen/#betrieb', 'Praxisbetrieb'),
      planned('17.0'),
      planned('19.0'),
      planned('20.0'),
    ],
  },
]

// Make the titles of the illustrated examples searchable as well.
export const examples = groups.flatMap(group => group.items.map(item => ({
  title: item.title, id: 'bild-' + item.screen.name,
})))
