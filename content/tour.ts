type Step = {
  id: string
  short: string
  title: string
  text: string
  focus?: [number, number]
  screen?: string
  choice?: { question: string; options: [string, string]; answer: number; why: string }
  note: string
  alt: string
}

export const tour: Step[] = [
  {
    id: 'aufnahme', short: 'Akte', title: 'Die richtige Akte finden',
    text: 'Maja bringt eine Verordnung für sechs Einheiten Krankengymnastik mit. Das Team sucht ihre Testakte und gleicht vor dem Öffnen das Geburtsdatum ab.',
    focus: [71.5, 56.9], note: 'Die Suche zeigt Name und Geburtsdatum zusammen. Strg + K öffnet sie aus dem Kalender.',
    alt: 'Suche nach Maja Testfall mit einem Treffer in OpenHealth',
  },
  {
    id: 'verordnung', short: 'Verordnung', title: 'Die Verordnung erfassen',
    text: 'Am Empfang trägt Lena die Nummer, das Ausstellungsdatum und das Heilmittel ein. Sie prüft die Angaben mit Maja, bevor sie die Verordnung speichert.',
    focus: [70, 42], note: 'Die sechs verordneten Einheiten sind die Grundlage für die Terminserie.',
    alt: 'Neue Verordnung mit sechs Einheiten Krankengymnastik und Abgleich der Personalien',
  },
  {
    id: 'planung', short: 'Terminserie', title: 'Sechs Termine planen',
    text: 'Maja kommt montags um neun. Lena wählt eine wöchentliche Wiederholung, ordnet die Termine Lukas und Raum 1 zu und prüft die vorgeschlagenen Daten.',
    focus: [68.5, 54], note: 'Die Vorschau listet alle sechs Montage auf. Bei einer Überschneidung stoppt die Buchung der gesamten Serie.',
    alt: 'Vorschau der sechs wöchentlichen Termine ab dem 6. Januar in Raum 1',
  },
  {
    id: 'sitzung', short: 'Sitzung', title: 'Die erste Sitzung festhalten',
    text: 'Lukas öffnet den ersten Termin, dokumentiert Ziel und Verlauf und hinterlegt ein Übungsblatt für zu Hause. Zum Schluss prüft er den Leistungsnachweis.',
    focus: [76, 80], note: 'Eine Einheit zählt erst dann als bestätigt, wenn ihr Nachweis vorliegt.',
    alt: 'Sitzungsdokumentation mit Ziel, Verlauf, Übungen und Leistungsnachweis',
  },
  {
    id: 'ersatz', short: 'Ersatztermin', title: 'Eine Absage auffangen',
    text: 'Am zweiten Montag hat Maja keine Zeit. Lena erfasst die Absage und findet für Dienstag einen Ersatztermin bei Julia in Raum 2.',
    focus: [72.5, 57], note: 'Der Ersatztermin bleibt mit der Absage verknüpft. Julia erhält separat eine befristete Freigabe für die Akte.',
    alt: 'Ersatztermin für den 14. Januar mit Vertretung in Raum 2',
  },
  {
    id: 'abschluss', short: 'Abschluss', title: 'Die Serie abschließen',
    text: 'Nach dem letzten Termin gleicht Lukas den Abschlussbericht mit der Leistungsliste ab. Die sechs Einheiten sind bestätigt. Auch Julias Nachtrag zum Ersatztermin bleibt sichtbar.',
    focus: [73.8, 24], note: 'Die Absage zählt nicht als Leistung. Deshalb stehen hier trotz der Verschiebung genau sechs bestätigte Termine.',
    alt: 'Abschlussdialog mit sechs bestätigten Leistungen, Nachtrag und Bericht',
  },
]

export const psychotherapy: Step[] = [
  {
    id: 'psychotherapie', short: 'Anfrage', title: 'Ein Platz wird frei',
    text: 'Am Empfang geht eine Anfrage für eine wöchentliche Therapie ein. Kim kann nur montags. Nach einer Absage passt ein Platz zu den Wünschen auf der Warteliste.',
    note: 'Das Team prüft das aktuelle Interesse und die Versandfreigabe. Erst wenn Kim das Angebot annimmt, wird daraus ein Termin.',
    screen: 'module/patient-intake/1', alt: 'Warteliste mit Zeitfenstern und der Möglichkeit, einen freien Platz anzubieten.',
  },
  {
    id: 'zusage', short: 'Zusage', title: 'Was ist noch frei?',
    text: 'Sechs Sitzungen sind bewilligt. Fünf sind bereits abgeschlossen. Der Empfang reserviert die letzte Einheit für Montag. Kim sagt rechtzeitig ab.',
    note: 'Eine Reservierung blockiert den Platz im Kontingent. Erst eine bestätigte Sitzung verbraucht eine Einheit.',
    screen: 'module/psychotherapy/1', alt: 'Bewilligte und verbleibende Einheiten in einer Beispielakte',
    choice: { question: 'Wie viele Einheiten sind nach der Absage frei?', options: ['Keine', 'Eine'], answer: 1,
      why: 'Die Absage löst die Reservierung. Fünf von sechs Einheiten bleiben verbraucht.' },
  },
  {
    id: 'privatsitzung', short: 'Sitzung', title: 'Den Ersatztermin abschließen',
    text: 'Kim nimmt den Ersatztermin wahr. Die Fachkraft hält Ziel und Verlauf im geschützten Protokoll fest, bestätigt die Sitzung und merkt die Leistung zur Prüfung vor.',
    note: 'Das Kontingent ist jetzt ausgeschöpft. Die Fachkraft kann einen Folgeantrag vormerken.',
    screen: 'module/psychotherapy/2', alt: 'Dokumentation einer psychotherapeutischen Einzelsitzung',
  },
  {
    id: 'brief', short: 'Bericht', title: 'Was darf in den Brief?',
    text: 'Für einen Zwischenbericht wählt die Fachkraft nur den vereinbarten Plan aus. Sie prüft den Wortlaut an der Originalstelle und bestätigt diese Fassung.',
    note: 'Der lokale Assistent ist optional. Die Fachkraft entscheidet für jede Passage, ob sie in den Bericht gehört.',
    screen: 'schreibassistenz', alt: 'Quellenprüfung im Berichtsentwurf mit markierten Textpassagen',
    choice: { question: 'Was sieht der Empfang?', options: ['Bearbeitungsstand', 'Sitzungsnotizen'], answer: 0,
      why: 'Der Empfang kann den Bearbeitungsstand verfolgen. Das vertrauliche Protokoll bleibt bei der Behandlung.' },
  },
  {
    id: 'leistung', short: 'Rechnung', title: 'Eine Sitzung, eine Leistung',
    text: 'Die Abrechnung prüft Leistungsdatum, Gebührenposition, Faktor und Begründung. Dieselbe Vormerkung darf nur einmal auf der Rechnung stehen.',
    note: 'Ein fehlender Pflichtnachweis hält den Entwurf auf. Das Team klärt die Position vor der Ausgabe.',
    screen: 'module/billing/2', alt: 'Auswahl der erfassten Leistungen für einen Rechnungsentwurf',
  },
  {
    id: 'restbetrag', short: 'Zahlung', title: 'Eine Teilzahlung geht ein',
    text: 'Von 120 Euro sind 80 Euro bezahlt. Die Frist ist abgelaufen. Die Abrechnung gleicht den offenen Posten vor der nächsten Erinnerung noch einmal ab.',
    note: 'Eine weitere Zahlung sperrt den bisherigen Mahnentwurf. Im Labor entstehen keine echten Forderungen.',
    screen: 'rechnungen', alt: 'Beispielansicht der Privatabrechnung mit Rechnungspositionen',
    choice: { question: 'Welcher Betrag gehört in den Mahnentwurf?', options: ['40 Euro', '120 Euro'], answer: 0,
      why: 'Nur die offenen 40 Euro bleiben übrig. Bei einem strittigen Betrag wird die Mahnung zurückgestellt.' },
  },
]
