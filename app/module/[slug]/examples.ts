import type { ModuleId } from '../modules'

type Example = {
  text: string
  guide?: string
  related: [ModuleId, ModuleId]
  captions: [string, string, ...string[]]
}

export const examples: Record<ModuleId, Example> = {
  'patient-intake': {
    captions: [
      'Warteliste mit passenden Zeitfenstern und Platzangebot',
      'Aufnahmebogen prüfen und die Terminserie bestätigen',
    ],
    text: 'Am Montag wird ein Termin frei. Der Empfang bietet ihn einer wartenden Person an. Nach der Zusage prüft das Team die Identität und ordnet die vertraulichen Antworten der richtigen Akte zu. Erst dann bestätigt es die Serie.',
    guide: 'practice/#intake',
    related: ['private-therapy', 'psychotherapy-care'],
  },
  'private-therapy': {
    captions: [
      'Privatfall mit vorgemerkter Leistung nach der Sitzung',
      'Quartalsvergleich mit Honorar, Budget und offenen Zahlungen',
    ],
    text: 'Die Testpraxis plant zwölf Sitzungen. Im Kostenplan rechnet sie mit 70 Prozent Beihilfe für alle zwölf und 30 Prozent privater Erstattung für acht Sitzungen. Bei 100 Euro pro Sitzung bleiben 120 Euro ungeklärt. Das Team bespricht den Anteil vor dem ersten Termin und prüft beim Monatsabschluss die tatsächlich erbrachten Leistungen.',
    guide: 'practice/#session-and-invoice',
    related: ['patient-intake', 'billing'],
  },
  paperlesspaper: {
    captions: [
      'Wegweiser mit drei Raumzuordnungen und neutralen Bezeichnungen',
      'Türschild für Raum 1 während der Sprechstunde',
      'Öffnungszeiten der Testpraxis im Wochenverlauf',
    ],
    text: 'Der Gruppenkurs findet heute in Raum 3 statt. Die Praxisleitung prüft den Wegweiser in der lokalen Vorschau. Auf dem Schild stehen nur freigegebene Bezeichnungen. Beim Senden erhält die paperlesspaper Cloud das gerenderte Bild. Ob es auf dem Rahmen erscheint, prüft das Team vor Ort.',
    guide: 'integrations/#paperlesspaper',
    related: ['patient-intake', 'therapy-group'],
  },
  physiotherapy: {
    captions: [
      'Abgeschlossene Serie mit zwei bestätigten Terminen',
      'Behandlungsverlauf und Leistungsnachweis einer Sitzung',
      'Neue Verordnung mit Einheiten und Therapieziel',
    ],
    text: 'Von sechs vereinbarten Terminen fällt einer aus. Der Empfang plant einen Ersatztermin. Beim Abschluss sieht das Team, für welche Sitzungen bereits ein Leistungsnachweis vorliegt.',
    related: ['remedies', 'hmv'],
  },
  psychotherapy: {
    captions: [
      'Bewilligte und verbleibende Therapieeinheiten',
      'Einzelsitzung mit Ziel, Verlauf und Vereinbarungen',
      'Kontingent um zwei Einheiten erweitern',
    ],
    text: 'Sechs Einheiten sind bewilligt, drei davon verbraucht. Vor der nächsten Sitzung prüft die Therapeutin das Restkontingent und merkt sich den Termin für den Folgeantrag vor.',
    related: ['psychotherapy-care', 'psychometry'],
  },
  'general-practice': {
    captions: [
      'Medikation, Labor und DMP im Verlauf',
      'Laborwert mit Einheit und Notiz erfassen',
      'DMP-Kontrolle mit Folgetermin',
    ],
    text: 'Bei einem Kontrolltermin trägt die Ärztin einen Laborwert mit Einheit und Datum ein. Im selben Verlauf hält sie die aktuelle Medikation und den nächsten Termin im Behandlungsprogramm fest.',
    related: ['family-care', 'hmv'],
  },
  dentistry: {
    captions: [
      'Heil- und Kostenplan mit dokumentierter Zustimmung',
      'Zahnbefund für einen einzelnen Zahn',
      'Parodontalbefund mit sechs Messstellen',
    ],
    text: 'Nach dem ersten Kostenvoranschlag wählt die Testperson ein anderes Material. Die Praxis erstellt eine zweite Fassung des Heil- und Kostenplans und ordnet ihr die Entscheidung und den Laborauftrag zu.',
    related: ['dental-lab', 'billing'],
  },
  'speech-therapy': {
    captions: [
      'Behandlungsziel mit Übungen und Rückmeldung',
      'Übungsplan mit Bildkarten überarbeiten',
      'Zwei Fassungen des Übungsplans im Vergleich',
    ],
    text: 'Eine Familie gibt Rückmeldung zu den Übungen für zu Hause. Die Logopädin hält fest, was gut klappt, und vergleicht den Verlauf mit dem vereinbarten Kommunikationsziel.',
    related: ['occupational-therapy', 'gespraech'],
  },
  radiology: {
    guide: 'imaging/',
    captions: [
      'MRT-Auftrag mit Überweisung und Termin',
      'Aufnahme und Vorbereitung der Untersuchung',
      'Ärztliche Freigabe des MRT-Befunds',
    ],
    text: 'Ein geplanter MRT-Termin fällt aus. Der Empfang verknüpft den Ersatztermin mit derselben Überweisung. Nach der Untersuchung lässt sich nachvollziehen, welche Fassung des Befunds ärztlich freigegeben wurde. Im lokalen Bildlabor kann das Team zusätzlich eine synthetische Serie aus Orthanc in OHIF öffnen.',
    related: ['general-practice', 'kim'],
  },
  'occupational-therapy': {
    captions: [
      'Ursprüngliches und angepasstes Alltagsziel',
      'Alltagsbefund mit Ressourcen und Hindernissen',
      'Erstziel mit Prüfkriterium und Auswertungstermin',
    ],
    text: 'Das vereinbarte Alltagsziel ist, eine Jacke selbstständig zu schließen. Das Team dokumentiert die Übung und vergleicht die nächste Beobachtung mit dem zuvor vereinbarten Kriterium.',
    related: ['physiotherapy', 'speech-therapy'],
  },
  'psychotherapy-care': {
    captions: [
      'Therapiephase, Ziele und Wiedervorlagen',
      'Behandlungsplan mit Zielen und Übungen',
      'Anamnese mit Anliegen und bisherigem Verlauf',
    ],
    text: 'Für das nächste Gespräch plant die Therapeutin zwei Einheiten. Sie ordnet den Kalendertermin dem bewilligten Kontingent zu und hält die nächsten Schritte für diese Therapiephase fest.',
    related: ['psychotherapy', 'therapy-group'],
  },
  'therapy-group': {
    captions: [
      'Belegung und Anmeldungen zur Gruppentherapie',
      'Vier wöchentliche Gruppentermine buchen',
      'Gruppenthema und individuelle Notiz festhalten',
    ],
    text: 'Alle sechs Plätze sind belegt. Nach einer Absage rückt eine Person von der Warteliste nach. Das Team hält das gemeinsame Thema und die persönlichen Rückmeldungen getrennt fest.',
    related: ['psychotherapy', 'psychotherapy-care'],
  },
  psychometry: {
    captions: [
      'Entwicklung der WHO-5-Werte im Verlauf',
      'Eigenen Fragebogen mit Rückmeldung ausfüllen',
      'Übungstagebuch als Hausaufgabe vereinbaren',
    ],
    text: 'Eine Testperson beantwortet denselben Fragebogen an zwei Terminen. Die Therapeutin kann die Antworten vergleichen und zu einer Aufgabe einen freiwillig geteilten Tagebucheintrag festhalten.',
    related: ['psychotherapy', 'psychotherapy-care'],
  },
  ophthalmology: {
    captions: [
      'Befund, Arztbrief und Freigabe im Verlauf',
      'Messreihe für ein Auge anlegen',
      'Messpunkt mit Quelle und Messqualität',
    ],
    text: 'Bei einer Messreihe am rechten Auge verwirft das Team einen Messwert und dokumentiert den Grund. Im Befund verweist es auf den Messpunkt, den es tatsächlich verwendet hat.',
    related: ['general-practice', 'kim'],
  },
  naturopathy: {
    captions: [
      'Behandlungsverlauf mit Briefentwurf und Prüfung',
      'Privatleistung und Umfang vereinbaren',
      'Erbrachte Leistung und weiteren Verlauf festhalten',
    ],
    text: 'Im Erstgespräch vereinbart die Praxis eine Privatleistung. Später dokumentiert sie, welche Termine stattgefunden haben, und erstellt aus dem Verlauf einen Briefentwurf zur Prüfung.',
    related: ['billing', 'gespraech'],
  },
  'family-care': {
    captions: [
      'Wiedervorlage und Rückmeldung zum Laborbefund',
      'Medikationsstand mit Quelle dokumentieren',
      'Wiedervorlage mit Zuständigkeit und Frist',
    ],
    text: 'Zu einem Laborbefund bleibt eine Rückfrage offen. Die Praxis hält fest, wer den Befund gesehen hat, und ordnet die spätere Rückmeldung der passenden Wiedervorlage zu.',
    related: ['general-practice', 'kim'],
  },
  'dental-lab': {
    captions: [
      'Laborrücklauf nach einer Nacharbeit',
      'Laborauftrag mit Material und Liefertermin',
      'Eingangsprüfung der zweiten Lieferung',
    ],
    text: 'Eine Arbeit kommt aus dem Labor zurück und benötigt eine Korrektur. Das Team dokumentiert die Eingangsprüfung und erfasst die zweite Lieferung zum selben Auftrag.',
    related: ['dentistry', 'billing'],
  },
  billing: {
    captions: [
      'Rechnungsentwurf mit Positionen und Gesamtbetrag',
      'Erfasste Leistungen zur Abrechnung auswählen',
      'Rechnungsposition und Zahlungsbedingungen bearbeiten',
    ],
    text: 'Für eine Rechnung geht zuerst nur eine Teilzahlung ein. Die Praxis erfasst beide Zahlungen einzeln und gleicht sie mit dem ursprünglichen Rechnungsbetrag ab.',
    related: ['naturopathy', 'dentistry'],
  },
  hmv: {
    captions: [
      'Diagnosegruppe und Leitsymptomatik auswählen',
      'Blankoverordnung mit Therapiebericht',
      'Vorschau der Testverordnung auf Muster 13',
    ],
    text: 'Die Testpraxis füllt Muster 13 für eine physiotherapeutische Behandlung aus. Mit dem lokalen Prüfbestand kann sie nachvollziehen, bei welchen Angaben die Ausstellung gesperrt bleibt.',
    related: ['general-practice', 'remedies'],
  },
  remedies: {
    captions: [
      'Heilmittelprüfung für eine Physiotherapieserie',
      'Hausbesuch, Zuzahlung und Kassenanteil',
      'Freigegebene Prüffassung mit Testdatei',
    ],
    text: 'Nach dem letzten Physiotherapietermin prüft das Team eine Serie mit Hausbesuch. Es vergleicht Zuzahlung und Kassenanteil und dokumentiert eine Korrektur als neue Fassung.',
    related: ['physiotherapy', 'hmv'],
  },
  gespraech: {
    captions: [
      'Gesprächsverlauf mit vereinbarten nächsten Schritten',
      'Vereinbarungen zum Übungstagebuch erfassen',
      'Telefonische Rückmeldung als Nachtrag festhalten',
    ],
    text: 'Bei einem Rückruf vereinbaren Praxis und Testperson, welche Unterlagen zum nächsten Termin mitgebracht werden. Das Team hält Datum und Vereinbarungen in der Akte fest.',
    related: ['psychotherapy', 'general-practice'],
  },
  'therapy-insurance': {
    captions: [
      'Versicherungsnachweis und Stand der Berichtsfreigabe',
      'Eingelesenen FHIR-Testnachweis prüfen',
      'Einzelfreigabe für Berichte vorbereiten',
    ],
    text: 'Zu Quartalsbeginn prüft die Praxis den Versicherungsnachweis der Testperson. Vor der Weitergabe eines Berichts sieht das Team nach, ob eine Einzelfreigabe möglich ist.',
    related: ['psychotherapy-care', 'psychotherapy'],
  },
  kim: {
    guide: 'integrations/#kim',
    captions: [
      'Gespeicherter Entwurf mit EML-Download',
      'Nachricht mit KIM-Adresse und Betreff verfassen',
      'Entwurf um den Folgetermin ergänzen',
    ],
    text: 'Für eine Rückfrage an eine andere Praxis bereitet das Team Betreff, Adresse und Nachricht vor. Den Entwurf kann es als EML-Datei lokal speichern und in einem Mailprogramm weiterbearbeiten. Für die getrennte Postfachprobe tauschen zwei Testpraxen verschlüsselte Dateien aus und prüfen Antwort und Quittung ohne TI-Anschluss.',
    related: ['general-practice', 'gespraech'],
  },
}
