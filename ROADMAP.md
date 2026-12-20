# Roadmap für die OpenHealth-Website

**Ziel** · Schon während der Alpha zeigt die Website einen ganzen Praxistag mit OpenHealth. Bei jedem Schritt ist erkennbar, was sich heute testen lässt und was bis zur [Praxisfreigabe](https://github.com/whatifthisworks/openhealth/blob/main/ROADMAP.md) fehlt.

**Stand 20. Dezember 2026** · Neun Fachrichtungen sind beschrieben. Für Physiotherapie, Psychotherapie, Hausarzt- und Zahnarztpraxen gibt es eine schreibgeschützte Online-Demo. OpenHealth ist nur für erfundene Daten vorgesehen.

Der [Rundgang](content/tour.ts) zeigt jetzt auch den Weg von der ersten Anfrage bis zur Teilzahlung in einer psychotherapeutischen Privatpraxis. Der [Katalog](app/module/modules.ts) enthält 23 Module mit Bildern und Testfällen. Die [Anleitungen](https://github.com/whatifthisworks/openhealth/blob/main/developer-docs/content/docs/start/practice.mdx) erklären die lokalen Proben. Die [Roadmap](app/roadmap/timeline.tsx) trennt die Basis mit Schema 17 vom Entwicklungszweig mit Schema 25.

Als Nächstes sollen Praxisteams die Wege von der Anfrage zur Akte und vom Wechsel zur Wiederherstellung selbst durchspielen. Dabei prüfen wir, ob sich offene Freigaben und der jeweils nächste Schritt ohne Hilfe finden lassen.

| Etappe | Was wir ausbauen | Woran wir den Erfolg erkennen |
| --- | --- | --- |
| 1 · Einstieg | Auf der Startseite Eigenbetrieb und Alpha-Status erklären. Einstiege für Praxisteams, Patientinnen und Patienten, IT und Entwicklung schaffen. | Jede Zielgruppe erreicht direkt den passenden Rundgang, eine Übung oder die Dokumentation. |
| 2 · Praxisalltag | Für alle neun Fachrichtungen je einen Fall mit Bildern zeigen, etwa eine Physiotherapieserie mit Absage und Ersatztermin. | Jede Fachseite führt zur passenden Lesedemo, zur lokalen Testanleitung oder zu einer bebilderten Vorschau. |
| 3 · [Funktionen](app/funktionen/page.tsx) · umgesetzt | Der durchsuchbare Katalog führt vom Termin über Akte und Dokumentation bis zur Abrechnung. Maja zeigt den Praxiswechsel aus Patientensicht. | Die Filter trennen Demo, Labor und Planung. Der Katalog übernimmt Prüfschritte aus dem Vergleich und verlinkt alle Ziele von 11.0 bis 20.0. |
| 4 · [Wechsel und Betrieb](app/wechsel-und-betrieb/page.tsx) · umgesetzt | Kostenrechner, Installation, [Datenübernahme und Export](https://docs.openhealth.whatifthis.works/start/migration/), Zugriffsrechte, Sicherung und Support. | Praxis und IT können eigene Beträge durchrechnen und die Checkliste mit ihren Ergebnissen ausdrucken. |
| 5 · Mitmachen | Den geplanten Pilotversuch in der Physiotherapie erklären. Zu Praxisfeedback, Fachprüfung und Modulentwicklung mit dem SDK einladen. | Für jeden Beitrag gibt es einen ersten Schritt und einen Kontaktweg, für [Sicherheitsmeldungen](https://github.com/whatifthisworks/openhealth/blob/main/SECURITY.md) einen vertraulichen Kanal. |

## Wie wir unfertige Funktionen zeigen

- **In der Demo** · Direkt zum Beispiel führen, etwa zum Zahnschema einer fiktiven Testperson.
- **Im Labor** · Testaufbau und Grenzen nennen. Der [KIM-Briefwechsel](https://github.com/whatifthisworks/openhealth/blob/main/docs/kim.md) läuft lokal. Der Anschluss an die Telematikinfrastruktur steht aus.
- **Geplant** · Ziel und nächsten Prüfschritt aus der [Produkt-Roadmap](https://github.com/whatifthisworks/openhealth/blob/main/ROADMAP.md) erklären, etwa für die Praxisnachfolge.

Eine Praxisfreigabe nennen wir erst mit dokumentiertem Nachweis für den jeweiligen Einsatz.

**Bei jeder Veröffentlichung** prüfen wir die Hauptwege auf Smartphone und Desktop sowie mit Tastatur und Screenreader. Wir kontrollieren Ladezeiten, Suchvorschauen, Links und Downloads und aktualisieren bei Bedarf Bilder, Versionshinweise, Vergleichsquellen, Impressum und Datenschutz.
