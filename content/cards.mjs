// The generator and the image descriptions share the same headlines.
export function moduleCard(name) {
  return { headline: [name], scene: 'Das OpenHealth-Modul vor einer Alpenlandschaft.' }
}

export const cards = {
  openhealth: {
    headline: ['Praxissoftware ohne Lock-in.', '0 € Lizenzgebühren.'],
    scene: 'Der OpenHealth-Kalender vor einer Alpenlandschaft.',
  },
  rundgang: {
    headline: ['Praxisrundgang', 'in sechs Schritten'],
    scene: 'Terminplanung für eine fiktive Physiotherapie-Serie.',
  },
  funktionen: {
    headline: ['Funktionen für', 'den Praxisalltag'],
    scene: 'Die Praxisübersicht zeigt belegte Termine, Absagen und freie Zeiten.',
  },
  module: {
    headline: ['Module für', 'deine Praxis'],
    scene: 'Der lokale Marktplatz mit einem Beispiel aus der Logopädie.',
  },
  fachrichtungen: {
    headline: ['Fachmodule für', 'deine Praxis'],
    scene: 'Ein Blick in den Modulkatalog von OpenHealth.',
  },
  vergleich: {
    headline: ['Praxissoftware', 'im Vergleich'],
    scene: 'Die Arbeitsliste für Anträge und Kontingente in OpenHealth.',
  },
  'wechsel-und-betrieb': {
    headline: ['Wechsel und Betrieb', 'in deiner Praxis'],
    scene: 'Die Testpraxis prüft ihre Datensicherung und den Wiederanlauf.',
  },
  entwickler: {
    headline: ['Ein eigenes Modul', 'entwickeln'],
    scene: 'Auszug aus der Beispieldatei für die Sprachwerkstatt.',
  },
  roadmap: {
    headline: ['Die Roadmap', 'bis Version 20.0'],
    scene: 'Eine Route führt über die Hügel zu einer blauen Fahne.',
  },
  projekt: {
    headline: ['Gestalte', 'OpenHealth mit.'],
    scene: 'Ein Dorf am Bergsee mit einer kleinen Lieferdrohne.',
  },
  umfrage: {
    headline: ['Was wünschst du dir', 'von OpenHealth?'],
    scene: 'Die OpenHealth-Umfrage vor einer Alpenlandschaft.',
  },
  impressum: {
    headline: ['Impressum'],
    scene: 'Das OpenHealth-Logo über einer Wiese im Alpenvorland.',
  },
  datenschutz: {
    headline: ['Datenschutz'],
    scene: 'Das OpenHealth-Logo über einem Bergsee.',
  },
}
