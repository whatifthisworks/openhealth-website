# OpenHealth-Blog

Die [Übersicht](https://openhealth.whatifthis.works/blog/) und die Artikelseiten werden beim Website-Build erzeugt. Der [RSS-Feed](https://openhealth.whatifthis.works/blog/feed.xml) enthält die 30 neuesten Beiträge. Eine neue JSON-Datei erscheint beim nächsten Deployment sofort. Entwürfe außerhalb dieses Verzeichnisses aufbewahren.

## Einen Beitrag ergänzen

1. Im öffentlichen Projektstand nachprüfen, was sich geändert hat. Bereits veröffentlichte Themen abgleichen. Nur bei einer relevanten Neuigkeit schreiben und im Text auf den konkreten Beleg oder auf einen nachvollziehbaren Test verlinken.
2. Unter `website/content/blog/` eine Datei wie `absage-in-der-terminserie.json` anlegen. Der Dateiname ohne Endung wird Teil der dauerhaften URL. Kleinbuchstaben, Ziffern und Bindestriche verwenden. `date` ist der Veröffentlichungstag im Format JJJJ-MM-TT, `topic` ist „Praxisalltag“, „Technik“ oder „Community“. Die Übersicht sortiert nach Datum absteigend und bei Gleichstand nach Dateinamen.
3. `title`, `summary` und `alt` ausfüllen. Unter `body` stehen die Absätze als Markdown. Zwischenüberschriften beginnen mit `##`. Die erste Überschrift erzeugt die Seite aus dem Titel. Nur lokale Medien und ausschließlich erfundene Testdaten verwenden. Screenshots auch am Bildrand prüfen. Bei Praxisbeispielen die konkrete Frage in der App nachstellen und die Beobachtung in eigenen Worten beschreiben.
4. Ein eigenes oder freigegebenes Titelbild mit Alternativtext als JPEG in 1200 × 630 Pixeln unter `website/public/og/blog/<dateiname>.jpg` ablegen. Es ist auch das Vorschaubild beim Teilen. Bei Bedienabläufen einen lesbaren Ausschnitt aus der echten Oberfläche verwenden. Bilder im Text können direkt auf die größere Fassung verlinken.
5. Für ein Video das Feld `video` mit einer kurzen Beschreibung ergänzen. MP4 und deutsche WebVTT-Untertitel mit identischem Dateinamen unter `website/public/blog/` speichern. Mit `videoPoster` lässt sich optional ein eigenes Standbild im Videoformat unter `/blog/<dateiname>.poster.jpg` angeben. Die Bedienelemente am unteren Bildrand berücksichtigen. Den Ablauf vom ersten Klick bis zum sichtbaren Ergebnis aufnehmen und im Beitrag auch in Worten erklären.

## Prüfen

Im Verzeichnis `website/` mit Node.js 24 ausführen.

```sh
npm run build
npm run typecheck
npm run social:check
node --test scripts/blog.test.mjs
```

Übersicht, Detailseite, Links und gegebenenfalls Video und Untertitel auf einem schmalen und einem breiten Bildschirm prüfen. Nach dem Deployment dieselben URLs und den Feed auf der öffentlichen Website aufrufen.

## Bildnachweise der Startbeiträge

Die Aufnahme zum Ersatztermin entstand in der laufenden App mit einer isolierten Testdatenbank und erfundenen Daten nach dem [Praxistest für die Physiotherapie](https://github.com/whatifthisworks/openhealth/blob/70d96b43650e812191c6b4ebc5bb93fddaf13b93/scripts/physio-browser.mjs). Das Titelbild zeigt die Terminliste mit einer Markierung am Verweis auf die Absage. Die Technikgrafik veranschaulicht zwei Tests des [Heilmittelpakets](https://github.com/whatifthisworks/openhealth/blob/main/packages/heilmittel/test.mjs). Das Motiv der Bergrettung stammt aus der OpenHealth-Umfrage.
