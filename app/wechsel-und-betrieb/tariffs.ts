export type Costs = { once: number, monthly: number }
export type Offer = Costs & { name: string, url: string, note: string, regularOnce?: number }

// Prices as of 17 December 2026. Convert net list prices per invoice, in cents.
const gross = (net: number) => Math.round(net * 119 / 100)
const euro = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' })
export const price = (cents: number) => euro.format(cents / 100)
const psyprax = 'https://www.psyprax.de/preise/'
export const noventi = 'https://telematikinfrastruktur-anschluss.azh.de/ti-foerdercheck'
export const practices = {
  physio: 'Physiotherapie',
  psycho: 'Psychotherapie mit Kassensitz',
  private: 'Privatpraxis',
}
export type Practice = keyof typeof practices

// One location, one owner. Optica assumes full-time staff.
// Workstations are existing devices, not separate people or reception accounts.
export function softwareOffers(practice: Practice, therapists: number, separateLogins: boolean): Offer[] {
  const extra = therapists - 1
  if (practice === 'physio') return [
    { name: 'Optica Viva', url: 'https://www.optica.de/software/optica-viva/physiotherapie',
      once: 0, monthly: gross(3800 + extra * 3000),
      note: 'Eine Inhaberlizenz' + (extra ? ' und ' + extra + ' × 35,70 € für weitere Vollzeitkräfte' : '')
        + '. Direktabrechnung kostet ab 41,65 € monatlich zuzüglich Einrichtung und Zertifikat.' },
    { name: 'thevea Basis' + (extra && separateLogins ? ' mit Zusatzkonten' : ''), url: 'https://thevea.de/preise/',
      once: 0, monthly: gross(6990 + (separateLogins ? 990 * extra : 0)),
      note: 'Beliebig viele Geräte. ' + (separateLogins && extra ? extra + ' zusätzliche persönliche Zugänge eingerechnet.' : 'Ohne optionale Zusatzkonten.')
        + ' 12 Monate Laufzeit. Datenimport optional für 177,31 €. Je nach Abrechnungsweg fallen weitere Gebühren an.' },
  ]
  if (practice === 'psycho') return [
    { name: 'psyprax KV', url: psyprax, once: 0, monthly: 5500 + 1500 * extra,
      note: '55 € für die erste Praxislizenz und 15 € je zusätzlicher Arztnummer (LANR). TI-Anwendungen inklusive, Anschluss separat.' },
    { name: 'RED medical', url: 'https://software-psychotherapie.de/preis/',
      once: gross(19900 * therapists + 29900), regularOnce: gross(49900 + 19900 * therapists + 29900),
      monthly: gross(3900 * therapists),
      note: 'Je Person mit LANR einmalig 236,81 € und monatlich 46,41 €. Einrichtung einmal pro Praxis. Die Praxislizenz entfällt bis 31.12.2026, regulär kommen einmalig 593,81 € hinzu.' },
  ]
  return [
    { name: 'psyprax Privat', url: psyprax, once: 0, monthly: 2000 * therapists,
      note: 'Beispiel mit separaten Privatpraxislizenzen für Psychotherapie zu je 20 € monatlich.' },
    { name: 'lemniscus L', url: 'https://lemniscus.de/preise.html', once: 0, monthly: 4420 * therapists,
      note: 'Ein eigenes L-Konto je Person für 44,20 € im Monat mit unbegrenzt vielen Terminen. Zusatzdienste kosten extra.' },
  ]
}

// KVWL schedule for 2026. Above nine, each started group of three adds €31.70.
function kvAllowance(therapists: number) {
  if (therapists <= 3) return 26362
  if (therapists <= 6) return 31352
  return 35910 + Math.max(0, Math.ceil((therapists - 9) / 3)) * 3170
}

export function tiExample(practice: Practice, therapists: number) {
  if (practice === 'private') return null
  if (practice === 'physio') return {
    name: 'NOVENTI Connect', url: noventi, monthly: 18413,
    once: 54000 * therapists + 50500, allowance: 21375 + 799 * therapists,
    detail: 'Ein Kartenterminal und eine KIM-Adresse für 24 Monate. Für fünf Jahre rechnen wir mit je 540 € pro Heilberufsausweis und einmalig 505 € für den Praxisausweis.',
  }
  return {
    name: 'psyprax TI-Gateway', url: psyprax, monthly: 17900 + 700, once: 49900 + 49900 + 5000 + 10000,
    allowance: kvAllowance(therapists),
    detail: '179 € für das Gateway ohne IT-Sicherheitspaket und 7 € für eine KIM-Adresse pro Monat. Einmalig 499 € für den Anschluss, 549 € für ein Lesegerät inklusive Versand und 100 € für die Gerätekarte. Heilberufs- und Praxisausweise kommen hinzu.',
  }
}
