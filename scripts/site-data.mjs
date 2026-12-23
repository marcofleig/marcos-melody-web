export const navigation = [
  { href: "/projektidee/", label: "Projektidee" },
  { href: "/entwicklung/", label: "Entwicklungsstand" },
  { href: "/hardware/", label: "Hardware" },
  { href: "/bauanleitung/", label: "Bauanleitung" },
  { href: "/einrichtung/", label: "Einrichtung" },
  { href: "/updates/", label: "Updates" },
  { href: "/hilfe/", label: "Hilfe" }
];

export const pages = [
  {
    slug: "projektidee",
    eyebrow: "Warum Melody?",
    title: "Musik steuern, ohne ständig zum Smartphone zu greifen.",
    intro: "Marco’s Melody ist ein persönliches DIY-Musikterminal für zuhause: übersichtlich, ruhig und auf die alltägliche Bedienung konzentriert.",
    sections: [
      ["Ein eigenes Bediengerät", "Ein ESP32-S3-Touchscreen wird zur festen, unabhängigen Bedienoberfläche. Das Smartphone wird weiterhin für die erstmalige Einrichtung benötigt, soll aber nicht die dauerhafte Abspielquelle sein."],
      ["Offen für Connectoren", "Spotify ist der zuerst geplante Connector. Die Architektur soll Musikdienste austauschbar halten; kein Dienst gehört zum Produktnamen oder zur Identität des Projekts."],
      ["Persönlicher Selbstbau", "Es werden keine Geräte, Bausätze oder vorgeflashten Boards verkauft. Unterstützung ist ausschliesslich für den persönlichen, identischen Selbstbau vorgesehen."]
    ]
  },
  {
    slug: "entwicklung",
    eyebrow: "Transparenter Status",
    title: "In Entwicklung – noch kein fertiges Gerät.",
    intro: "Diese Website dokumentiert den Weg. Aussagen zu Funktionen werden erst nach Tests auf der echten Hardware als bestätigt markiert.",
    sections: [
      ["Website", "Erste Informationsarchitektur und lokale Startseite sind aufgebaut. Hosting und öffentlicher Betrieb sind noch nicht konfiguriert."],
      ["Gerät", "Display, Touch, WLAN, Spotify und Sonos sind für eine öffentliche Bereitstellung des Web-Flashers noch nicht als vollständige Kette auf realer Hardware freigegeben."],
      ["Nächster Meilenstein", "Hardwaretests dokumentieren, Stückliste verifizieren und erst danach Bau- und Einrichtungsanleitung verbindlich ausarbeiten."]
    ]
  },
  {
    slug: "hardware",
    eyebrow: "Hardware & Stückliste",
    title: "Die Stückliste folgt nach der Hardware-Verifikation.",
    intro: "Die Zielplattform ist ein ESP32-S3-Touchscreen im Hochformat. Konkrete Bezugsquellen und Varianten werden erst nach einem reproduzierbaren Aufbau veröffentlicht.",
    sections: [
      ["Vorgesehen", "ESP32-S3, Touchdisplay, geeignete Stromversorgung und ein Gehäuse für den stationären Einsatz zuhause."],
      ["Noch offen", "Exakte Boardrevision, Displayvariante, Gehäusedaten, Kabel und Bezugsquellen werden derzeit nicht als verbindliche Einkaufsliste dargestellt."],
      ["Keine Bausätze", "Marco’s Melody ist kein Produktverkauf. Jede Person beschafft die später dokumentierten Komponenten selbst."]
    ]
  },
  {
    slug: "bauanleitung",
    eyebrow: "Bauanleitung",
    title: "Die Bauanleitung ist noch nicht freigegeben.",
    intro: "Eine bebilderte Schritt-für-Schritt-Anleitung entsteht erst aus einem vollständig geprüften Referenzaufbau.",
    sections: [
      ["Geplanter Umfang", "Montage, Gehäuse, Stromversorgung, Erstprüfung und sichere Inbetriebnahme."],
      ["Voraussetzung", "Alle Schritte müssen am identischen Aufbau wiederholbar sein. Platzhalter werden nicht als fertige Anweisungen ausgegeben."],
      ["Sicherheit", "Arbeiten mit Netzspannung sind nicht Teil des DIY-Aufbaus. Verwendet wird eine geeignete, fertige Kleinspannungsversorgung."]
    ]
  },
  {
    slug: "einrichtung",
    eyebrow: "Einrichtung",
    title: "Persönliche Konten bleiben persönlich.",
    intro: "Jeder Selbstbauer verwendet sein eigenes Konto und seine eigene Client-ID. Es gibt keine gemeinsam genutzten Zugangsdaten.",
    sections: [
      ["Geplanter Ablauf", "WLAN verbinden, persönlichen Musik-Connector autorisieren und die Konfiguration lokal an das Gerät übertragen."],
      ["Datenschutzprinzip", "Spotify-Zugangsdaten werden nicht auf dem Webserver gespeichert. Eine spätere PKCE-Autorisierung soll im Browser erfolgen."],
      ["Noch nicht verfügbar", "Der Web-Flasher und die Geräteaktivierung sind bewusst noch nicht öffentlich. Sie folgen erst nach erfolgreicher Hardwareprüfung."]
    ]
  },
  {
    slug: "updates",
    eyebrow: "Updates & Release Notes",
    title: "Noch keine öffentliche Firmware-Veröffentlichung.",
    intro: "Hier werden später nachvollziehbare Versionen, Änderungen und bekannte Einschränkungen dokumentiert.",
    sections: [
      ["Website 0.1", "Informationsarchitektur, visuelle Basis und transparente Entwicklungskennzeichnung."],
      ["Firmware", "Der Quellcode bleibt privat. Künftige Firmware soll kontrolliert über einen Web-Flasher bereitgestellt werden."],
      ["Connectoren", "Ein Musik-Connector kann jederzeit geändert, entfernt oder ersetzt werden. Release Notes werden solche Änderungen klar ausweisen."]
    ]
  },
  {
    slug: "hilfe",
    eyebrow: "Hilfe & Fehlerbehebung",
    title: "Hilfe folgt dem verifizierten Referenzaufbau.",
    intro: "Support ist nur für den persönlichen, identischen Selbstbau vorgesehen – nicht für abweichende Hardware oder kommerzielle Verteilung.",
    sections: [
      ["Später hier", "Diagnose für Stromversorgung, Display, Touch, WLAN, Autorisierung und Wiedergabesteuerung."],
      ["Gute Fehlerberichte", "Geräteversion, genauer Schritt, sichtbare Fehlermeldung und bereits geprüfte Massnahmen helfen bei der Eingrenzung."],
      ["Aktueller Stand", "Da noch kein öffentlicher Build angeboten wird, existiert derzeit auch kein öffentlicher Endnutzer-Support."]
    ]
  },
  {
    slug: "datenschutz",
    eyebrow: "Datenschutz",
    title: "So wenig Daten wie möglich.",
    intro: "Die erste Website arbeitet ohne Tracking, Werbung, externe Schriftarten oder unnötige Drittanbieterressourcen.",
    sections: [
      ["Website", "Die statische Website setzt in dieser Version keine Analyse- oder Marketing-Cookies. Technisch notwendige Serverprotokolle des Hosters können beim Abruf entstehen."],
      ["Musikkonten", "Zugangsdaten oder Tokens werden nicht auf dem Webserver gespeichert. Der spätere Autorisierungsablauf wird vor Veröffentlichung separat dokumentiert."],
      ["Künftiger Gerätebereich", "„My Melody“ soll nur die minimal notwendigen Konto- und Geräteinformationen speichern. Diese Funktion ist noch nicht verfügbar."]
    ]
  },
  {
    slug: "hinweise",
    eyebrow: "Projekt- & Diensthinweise",
    title: "Unabhängig, persönlich und nichtkommerziell.",
    intro: "Marco’s Melody ist ein persönliches DIY-Projekt und kein Produkt eines Musik- oder Geräteanbieters.",
    sections: [
      ["Keine Verbindung zu Diensten", "Marco’s Melody is an independent personal DIY project. It is not affiliated with or endorsed by Spotify, Sonos or other music services."],
      ["Keine Produkte", "Es werden keine Geräte, Bausätze oder vorgeflashten Boards verkauft. Es besteht keine gemeinsame Spotify-Client-ID."],
      ["Änderungen", "Dienste und Connectoren können sich ändern oder entfallen. Verfügbarkeit und Bedingungen externer Anbieter liegen ausserhalb dieses Projekts."]
    ]
  }
];
