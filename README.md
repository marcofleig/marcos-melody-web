# Marco’s Melody Web

Website für **Marco’s Melody – Personal Music Terminal**. Das Projekt ist von der privaten Firmware getrennt und enthält keinen Firmwarequellcode.

## Status

Frühe, lokal ausführbare Website. Es gibt noch kein öffentliches Deployment, keinen Web-Flasher und keinen Gerätebereich. Inhalte zu Hardware und Funktionen sind als Entwicklungsstand gekennzeichnet, bis sie auf echter Hardware verifiziert sind.

## Technischer Ansatz

Die Website wird als statisches HTML und CSS mit kleinen Node.js-Buildskripten erzeugt. Sie benötigt keine Laufzeit, Datenbank, externen Fonts oder JavaScript-Frameworks im Browser.

Das passt zur ersten Projektphase:

- sehr kleine Angriffs- und Wartungsfläche;
- schnelle, barrierearme Seiten ohne Tracking;
- `dist/` kann von klassischem Webhosting direkt ausgeliefert werden;
- keine Annahme über Node.js-Unterstützung auf dem Metanet-Zielserver;
- spätere interaktive Bereiche können getrennt ergänzt werden.

Voraussetzung: Node.js 22 und npm.

## Lokal starten

```sh
npm ci
npm run dev
```

Danach ist die Website unter <http://127.0.0.1:4321> erreichbar. Der lokale Server ist nur für die Entwicklung gedacht.

## Build und Tests

```sh
npm run check
npm run build
npm test
```

Der Build liegt in `dist/`. `npm test` erzeugt den Build erneut und prüft Seitenstruktur, Pflichtinhalte, externe Laufzeitressourcen sowie offensichtliche Secret-Muster.

## Informationsarchitektur

- Startseite
- Projektidee
- aktueller Entwicklungsstand
- Hardware und Stückliste
- Bauanleitung
- Einrichtung
- Updates und Release Notes
- Hilfe und Fehlerbehebung
- Datenschutz
- Projekt- und Diensthinweise

Geplante spätere Funktionen wie Web-Flasher, „My Melody“, Geräteaktivierung, Firmwareupdates und Statusseite gehören nicht zur aktuellen Version.

## CI

`.github/workflows/ci.yml` prüft bei Pull Requests und Pushes auf `main` die Skripte, baut und testet die Website und stellt `dist/` als internes Workflow-Artefakt bereit. Nach einem erfolgreichen Push auf `main` veröffentlicht ein zweiter Job ausschliesslich die geprüften statischen Dateien auf dem Branch `deploy`.

Der `deploy`-Branch ist für den lesenden Abruf durch Metanet/Plesk bestimmt. Entwicklung und Änderungen erfolgen ausschliesslich auf `main`; `deploy` wird nie manuell bearbeitet.

## Metanet-Deployment – Git-Seite vorbereitet, Plesk noch nicht verbunden

Die aktuelle Metanet-Dokumentation beschreibt für Webhosting Plesk Git Management mit externen Git-Repositories, automatischem Abruf und Bereitstellung. Der vorgesehene Ablauf ist:

1. Änderungen werden auf `main` gepusht.
2. GitHub Actions baut und testet die Website.
3. Nur bei Erfolg wird der statische Inhalt nach `deploy` geschrieben.
4. Ein Plesk-Webhook zieht `deploy` und stellt diesen Branch im Dokumentenstamm von `melody.fleig.net` bereit.

Es gibt absichtlich keinen direkten Schreibzugriff von der Entwicklungsumgebung auf den Webspace.

Vor der Plesk-Konfiguration müssen im tatsächlichen Hostingkonto geprüft werden:

1. das gebuchte Produkt und die für `melody.fleig.net` aktivierten Funktionen;
2. Dokumentenstamm und gewünschtes Deployment-Verzeichnis;
3. Auswahl des Branches `deploy` und automatische Bereitstellung;
4. die von Plesk erzeugte Webhook-URL für GitHub-Push-Ereignisse;
5. Zugriffsmethode auf das öffentliche GitHub-Repository;
6. SSL- und Domainkonfiguration.

Bis diese Punkte geklärt sind, existiert absichtlich noch kein Webhook. Laut Metanet-Anleitung ist dafür kein Secret Token nötig. Zugangsdaten, Schlüssel und Secrets gehören weder ins Repository noch in Build-Artefakte.

Dokumentationsstand: 23. Dezember 2026

- [Metanet: Plesk – Git](https://www.metanet.ch/de/support/webhosting-e-mail/plesk/plesk-git)
- [Metanet: Plesk – SSH-Zugriff](https://www.metanet.ch/de/support/webhosting-e-mail/plesk/plesk-ssh-zugriff)
- [Metanet: Webhosting-Details](https://www.metanet.ch/de/hosting/webhosting/webhosting-details)

## Veröffentlichung

Vor jeder öffentlichen Veröffentlichung ist Marcos ausdrückliche Freigabe erforderlich.

## Rechtlicher Hinweis

Marco’s Melody is an independent personal DIY project. It is not affiliated with or endorsed by Spotify, Sonos or other music services.
