# Marco’s Melody Web

Website für **Marco’s Melody – Personal Music Terminal**. Das Projekt ist von der privaten Firmware getrennt und enthält keinen Firmwarequellcode.

## Status

Zweisprachige Projektwebsite zum fertigen persönlichen Musikterminal. Sie dokumentiert die Bedienung von Spotify, Sonos und Apple Music über Sonos, die Hardware und die Ersteinrichtung. Die öffentliche Stable-Firmware und der Browser-Flasher werden separat auf updates.fleig.net bereitgestellt. Der Firmware-Quelltext liegt in einem privaten Repository.

## Technischer Ansatz

Die Website wird mit kleinen Node.js-Buildskripten als schlanke PHP- und CSS-Seite erzeugt. PHP wählt serverseitig Deutsch oder Englisch; im Browser werden weder ein JavaScript-Framework noch externe Fonts benötigt. Die Sprachwahl erfolgt analog zur CxO-Website über `?lang=de` oder `?lang=en`, aber ohne Session-Cookie. Beide Sprachen bleiben unter denselben übersichtlichen Seitenpfaden erreichbar.

Das passt zur ersten Projektphase:

- sehr kleine Angriffs- und Wartungsfläche;
- schnelle, barrierearme Seiten ohne Tracking;
- `dist/` kann von klassischem PHP-Webhosting direkt ausgeliefert werden;
- Node.js wird nur lokal und in GitHub Actions zum Bauen benötigt;
- spätere interaktive Bereiche können getrennt ergänzt werden.

Voraussetzung: Node.js 22, npm und PHP 8.3 oder neuer.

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

Der Build liegt in `dist/`. `npm test` erzeugt ihn erneut und prüft beide Sprachfassungen, Seitenstruktur, Pflichtinhalte, PHP-Syntax, externe Laufzeitressourcen sowie offensichtliche Secret-Muster.

## Informationsarchitektur

- Startseite
- Projektidee
- Projektstand
- Hardware und Stückliste
- Bauanleitung
- Einrichtung
- Updates und Release Notes
- Hilfe und Fehlerbehebung
- Datenschutz
- Projekt- und Diensthinweise

Die Einrichtung verlinkt auf den Browser-Flasher und enthält die Spotify-Freigabe per Web Serial. Firmwareupdates werden auf dem Gerät über den öffentlichen Stable-Kanal abgerufen.

## CI

`.github/workflows/ci.yml` prüft bei Pull Requests und Pushes auf `main` die Skripte, baut und testet die Website und stellt `dist/` als internes Workflow-Artefakt bereit. Nach einem erfolgreichen Push auf `main` veröffentlicht ein zweiter Job ausschliesslich die geprüften Webdateien auf dem Branch `deploy`.

Der `deploy`-Branch ist für den lesenden Abruf durch Metanet/Plesk bestimmt. Entwicklung und Änderungen erfolgen ausschliesslich auf `main`; `deploy` wird nie manuell bearbeitet.

## Metanet-Deployment

Die aktuelle Metanet-Dokumentation beschreibt für Webhosting Plesk Git Management mit externen Git-Repositories, automatischem Abruf und Bereitstellung. Der vorgesehene Ablauf ist:

1. Änderungen werden auf `main` gepusht.
2. GitHub Actions baut und testet die Website.
3. Nur bei Erfolg wird der statische Inhalt nach `deploy` geschrieben.
4. Der eingerichtete Plesk-Webhook zieht `deploy` und stellt diesen Branch im Dokumentenstamm von `melody.fleig.net` bereit.

Es gibt absichtlich keinen direkten Schreibzugriff von der Entwicklungsumgebung auf den Webspace.

Plesk ist mit dem öffentlichen GitHub-Repository verbunden und stellt den Branch `deploy` automatisch bereit. HTTPS ist mit einem automatisch erneuerten Let's-Encrypt-Zertifikat aktiv; HTTP wird auf HTTPS umgeleitet. Zugangsdaten, Schlüssel und Secrets gehören weder ins Repository noch in Build-Artefakte.

Dokumentationsstand: 23. Dezember 2026

- [Metanet: Plesk – Git](https://www.metanet.ch/de/support/webhosting-e-mail/plesk/plesk-git)
- [Metanet: Plesk – SSH-Zugriff](https://www.metanet.ch/de/support/webhosting-e-mail/plesk/plesk-ssh-zugriff)
- [Metanet: Webhosting-Details](https://www.metanet.ch/de/hosting/webhosting/webhosting-details)

## Veröffentlichung

Die Projektwebsite wurde mit Marcos ausdrücklicher Freigabe veröffentlicht. Die Seite beschreibt den von Marco bestätigten Funktionsumfang seines Geräts.

## Rechtlicher Hinweis

Marco’s Melody is an independent personal DIY project. It is not affiliated with or endorsed by Spotify, Sonos, Apple or other music services.
