# OpenHealth auf Dokploy

Als Docker Compose aus dem öffentlichen Git-Repository auf main mit dem Pfad
`./compose.dokploy.yaml` bereitstellen. Auf dem Zielserver müssen das externe
Netz `dokploy-network`, die Traefik-Einstiegspunkte `web` und `websecure` und
der Zertifikatsresolver `letsencrypt` vorhanden sein. Die Hosts werden über
Labels konfiguriert. In Dokploy keine zusätzlichen Domain-Router erzeugen.

- https://openhealth.whatifthis.works/ liefert die deutsche Website.

## Umstellung vom gemeinsamen Stack

1. Im bisherigen Projekt den tatsächlichen Namen des Volumes am Mount
   `/var/lib/openhealth-survey` ermitteln. Die Compose-Bezeichnung
   `survey-data` hat auf dem Server gewöhnlich einen Projektpräfix.
   Das Adminpasswort als Dokploy-Laufzeitvariable übernehmen.
2. Das neue Projekt auf demselben Docker-Host vorbereiten. In Dokploy
   `OPENHEALTH_SURVEY_VOLUME` auf genau diesen Namen setzen. Für eine
   Erstinstallation das externe Volume vorher anlegen und für UID 1000
   beschreibbar machen. Ein unbekanntes Volume verhindert den Start.
3. Im Wartungsfenster die alte Website stoppen, eine konsistente Sicherung
   anlegen und prüfen. Im bisherigen Projekt auf `./compose.gateway.yaml`
   wechseln und den alten Website-Container gestoppt lassen. Sicherstellen,
   dass nur der neue Router die Hauptdomain bedient.
4. Das Website-Projekt starten. Startseite, GET auf `/api/umfrage/`,
   Anmeldung und bisherigen Antwortbestand prüfen. Bei Problemen das neue
   Projekt stoppen und das bisherige mit `./compose.dokploy.yaml` und dem
   ursprünglichen Projektnamen starten. Niemals beide Instanzen gleichzeitig
   auf dasselbe Volume schreiben lassen. Keine Volumes löschen.

## Umfrage

Für die Hauptdomain leitet Caddy alle Anfragen an den internen Next.js-Container
`website` weiter. Die Seite `/umfrage/` und die Route `/api/umfrage/` laufen dort
zusammen. Ein zusätzlicher Dienst oder ein eigener öffentlicher Port für die
Umfrage ist nicht erforderlich.

Für den [Adminbereich](https://openhealth.whatifthis.works/admin/umfrage/)
in Dokploy die Umgebungsvariable `OPENHEALTH_SURVEY_ADMIN_PASSWORD` im
Compose-Projekt setzen und die Website neu bereitstellen. Ein eigenes,
zufällig erzeugtes Passwort mit mindestens 16 Zeichen verwenden. Nur über
HTTPS anmelden. Die lokale Datei `.env.local` wird nicht übertragen.
Ohne Passwort bleibt der Adminbereich einschließlich der CSV-Downloads
gesperrt. [Statistiken und Exportformate](../README.md#adminbereich).

Das Compose-Volume `survey-data` enthält `/var/lib/openhealth-survey/umfrage.sqlite`.
Nur `website` bindet es ein. Bei der Aktualisierung den Volumenamen beibehalten. Das Volume nicht mit `down -v` entfernen. Bei einem
Serverwechsel das Volume auf den neuen Host übertragen. Für eine konsistente
Dateikopie die Website vorher stoppen oder eine SQLite-Sicherung erstellen.
Schreibzugriff braucht das Dienstkonto `node` (UID 1000). Eine einzelne Instanz
betreiben. Die Datei enthält gegebenenfalls Kontaktadressen im Klartext.
Sicherungen verschlüsselt aufbewahren und die Löschfristen berücksichtigen.

Bei einer anderen Domain `OPENHEALTH_SITE_URL` im Container und für die
Linkvorschauen beim Build anpassen. Vor dem Teilen die Seite aufrufen und mit
erfundenen Angaben einen Eingang prüfen. GET auf `/api/umfrage/` liefert nur
die Protokollversion. Antworten sind im geschützten Adminbereich und mit
direktem Zugriff auf den privaten Speicher lesbar.

Im Dokploy-Terminal des Website-Containers gibt dieser Befehl eine JSON-Zeile
pro Antwort aus. Er öffnet die Datei schreibgeschützt und zeigt Adressen nur
bei erteilter Kontakteinwilligung. Die Ausgabe vertraulich behandeln.

```sh
node -e '
const { DatabaseSync } = require("node:sqlite")
const db = new DatabaseSync(process.env.OPENHEALTH_SURVEY_DIR + "/umfrage.sqlite", { readOnly: true })
for (const { answers } of db.prepare("SELECT answers FROM responses ORDER BY created").iterate()) {
  const { contact, email, ...data } = JSON.parse(answers)
  console.log(JSON.stringify({ ...data, ...(contact ? { email } : {}) }))
}
db.close()
'
```

Weitere Hinweise zur [Auswertung und Löschung](../README.md#antworten-auswerten).
