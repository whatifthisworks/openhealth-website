export const features = ['/funktionen/', 'Funktionen'] as const
export const comparison = ['/vergleich/', 'Vergleich'] as const
export const operations = ['/wechsel-und-betrieb/', 'Wechsel & Betrieb'] as const

const productPages = [
  ['/module/', 'Module'],
  ['/fachrichtungen/', 'Fachrichtungen'],
] as const

const projectPages = [
  ['/entwickler/', 'Entwickler'],
  ['/roadmap/', 'Roadmap'],
  ['/projekt/', 'Projekt'],
  ['/blog/', 'Blog'],
] as const

export const headerPages = [...productPages, ...projectPages] as const

export const pages = [
  ['/rundgang/', 'Rundgang'],
  features,
  ...productPages,
  comparison,
  operations,
  ...projectPages,
] as const
