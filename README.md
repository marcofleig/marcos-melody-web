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

`.github/workflows/ci.yml` prüft bei Pull Requests und Pushes auf `main` die Skripte, baut und testet die Website und stellt `dist/` als internes Workflow-Artefakt bereit. Die CI veröffentlicht nichts.

## Metanet-Deployment – noch nicht konfiguriert

Die aktuelle Metanet-Dokumentation beschreibt für Webhosting Plesk Git Management mit externen Git-Repositories, automatischem Abruf und Bereitstellung sowie SSH/SFTP. Vor einer Konfiguration müssen im tatsächlichen Hostingkonto geprüft werden:

1. das gebuchte Produkt und die für `melody.fleig.net` aktivierten Funktionen;
2. Dokumentenstamm und gewünschtes Deployment-Verzeichnis;
3. ob Plesk das Build-Ergebnis bereitstellt oder nur Repository-Dateien auscheckt;
4. der konkrete, unterstützte Auslöser für automatische Bereitstellung;
5. Zugriffsmethode für ein privates GitHub-Repository;
6. SSL- und Domainkonfiguration.

Bis diese Punkte geklärt sind, existiert absichtlich kein Deployment-Workflow und kein Webhook. Zugangsdaten, Schlüssel und Secrets gehören weder ins Repository noch in Build-Artefakte.

Dokumentationsstand: 23. Dezember 2026

- [Metanet: Plesk – Git](https://www.metanet.ch/de/support/webhosting-e-mail/plesk/plesk-git)
- [Metanet: Plesk – SSH-Zugriff](https://www.metanet.ch/de/support/webhosting-e-mail/plesk/plesk-ssh-zugriff)
- [Metanet: Webhosting-Details](https://www.metanet.ch/de/hosting/webhosting/webhosting-details)

## Veröffentlichung

Vor jeder öffentlichen Veröffentlichung ist Marcos ausdrückliche Freigabe erforderlich.

## Rechtlicher Hinweis

Marco’s Melody is an independent personal DIY project. It is not affiliated with or endorsed by Spotify, Sonos or other music services.
