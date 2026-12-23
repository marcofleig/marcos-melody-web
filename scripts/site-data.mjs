export const navigation = [
  { key: "project", href: "/projektidee/", de: "Projektidee", en: "Project idea" },
  { key: "status", href: "/entwicklung/", de: "Entwicklungsstand", en: "Development" },
  { key: "hardware", href: "/hardware/", de: "Hardware", en: "Hardware" },
  { key: "build", href: "/bauanleitung/", de: "Bauanleitung", en: "Build guide" },
  { key: "setup", href: "/einrichtung/", de: "Einrichtung", en: "Setup" },
  { key: "updates", href: "/updates/", de: "Updates", en: "Updates" },
  { key: "help", href: "/hilfe/", de: "Hilfe", en: "Help" }
];

export const pages = [
  {
    key: "project", slug: "projektidee",
    de: {
      eyebrow: "Warum Melody?", title: "Musik steuern, ohne ständig zum Smartphone zu greifen.",
      intro: "Marco’s Melody ist ein persönliches DIY-Musikterminal für zuhause: ein eigener Touchscreen für die alltägliche Bedienung, ruhig gestaltet und auf das Wesentliche konzentriert.",
      sections: [
        ["Ein eigenes Bediengerät", "Musik läuft zuhause oft über Lautsprecher oder andere Wiedergabegeräte – gesteuert wird sie trotzdem immer wieder über das Smartphone. Melody soll diese alltägliche Bedienung auf ein festes, sofort verfügbares Gerät verlagern."],
        ["Nicht die Abspielquelle", "Das Terminal ist als Fernbedienung für Musikdienste und kompatible Wiedergabegeräte gedacht. Es soll Musik auswählen und steuern, nicht selbst zum Lautsprecher oder zur dauerhaften Audioquelle werden."],
        ["Unabhängig im Alltag", "Ein Smartphone oder Computer kann für die erstmalige Einrichtung und Autorisierung nötig sein. Danach soll die normale Musiksteuerung direkt am Terminal möglich sein – ohne zuerst ein persönliches Gerät suchen, entsperren oder eine App öffnen zu müssen."],
        ["Connectoren statt Abhängigkeit", "Spotify ist der zuerst geplante Connector. Er gehört aber weder zum Produktnamen noch zur Identität des Projekts. Connectoren sollen später geändert, entfernt oder durch andere Dienste ersetzt werden können."],
        ["Persönlicher Selbstbau", "Marco’s Melody ist ein kostenloses, nichtkommerzielles DIY-Projekt. Es werden keine Geräte, Bausätze oder vorgeflashten Boards verkauft. Unterstützung ist auf den persönlichen, identischen Selbstbau begrenzt."],
        ["Ein Zielbild, kein Produktversprechen", "Display, Touch, WLAN und Musiksteuerung werden erst dann als bestätigt bezeichnet, wenn die vollständige Kette auf echter Hardware geprüft wurde. Bis dahin dokumentiert diese Website transparent den Entwicklungsstand."]
      ]
    },
    en: {
      eyebrow: "Why Melody?", title: "Control music without reaching for your phone every time.",
      intro: "Marco’s Melody is a personal DIY music terminal for the home: a dedicated touchscreen for everyday control, designed to feel calm and focused.",
      sections: [
        ["A dedicated controller", "Music at home often plays through speakers or other playback devices, yet control repeatedly falls back to a phone. Melody is intended to move that everyday interaction to a fixed device that is always ready."],
        ["Not the audio source", "The terminal is designed as a controller for music services and compatible playback devices. It should select and control music, not become the speaker or the permanent audio source itself."],
        ["Independent in everyday use", "A phone or computer may still be needed for initial setup and authorization. After that, normal music control should happen directly on the terminal—without finding, unlocking and opening an app on a personal device."],
        ["Connectors, not dependency", "Spotify is the first planned connector, but it is not part of the project name or identity. Connectors should be replaceable, removable or complemented by other services later."],
        ["A personal DIY build", "Marco’s Melody is a free, non-commercial DIY project. No devices, kits or pre-flashed boards are sold. Help is limited to the personal, identical self-build."],
        ["A direction, not a product promise", "Display, touch, Wi-Fi and music control are only described as confirmed after the complete chain has been tested on real hardware. Until then, this website reports the development status transparently."]
      ]
    }
  },
  {
    key: "status", slug: "entwicklung",
    de: { eyebrow: "Transparenter Status", title: "In Entwicklung – noch kein fertiges Gerät.", intro: "Diese Website dokumentiert den Weg. Aussagen zu Funktionen werden erst nach Tests auf der echten Hardware als bestätigt markiert.", sections: [["Website", "Informationsarchitektur, zweisprachige Inhalte und der Git-basierte Veröffentlichungsweg sind aufgebaut. Die Website ist als Entwicklungsprojekt öffentlich."], ["Gerät", "Display, Touch, WLAN, Spotify und Sonos sind für eine öffentliche Bereitstellung des Web-Flashers noch nicht als vollständige Kette auf realer Hardware freigegeben."], ["Nächster Meilenstein", "Hardwaretests dokumentieren, Stückliste verifizieren und erst danach Bau- und Einrichtungsanleitung verbindlich ausarbeiten."]] },
    en: { eyebrow: "Transparent status", title: "In development—not a finished device yet.", intro: "This website documents the journey. Features are only marked as confirmed after they have been tested on the real hardware.", sections: [["Website", "The information architecture, bilingual content and Git-based publishing path are in place. The site is public as a development project."], ["Device", "Display, touch, Wi-Fi, Spotify and Sonos have not yet been approved as a complete, real-hardware chain for a public web flasher."], ["Next milestone", "Document hardware tests, verify the bill of materials, and only then turn the build and setup guidance into binding instructions."]] }
  },
  {
    key: "hardware", slug: "hardware",
    de: { eyebrow: "Hardware & Stückliste", title: "Die Stückliste folgt nach der Hardware-Verifikation.", intro: "Die Zielplattform ist ein ESP32-S3-Touchscreen im Hochformat. Konkrete Bezugsquellen und Varianten werden erst nach einem reproduzierbaren Aufbau veröffentlicht.", sections: [["Vorgesehen", "ESP32-S3, Touchdisplay, geeignete Stromversorgung und ein Gehäuse für den stationären Einsatz zuhause."], ["Noch offen", "Exakte Boardrevision, Displayvariante, Gehäusedaten, Kabel und Bezugsquellen werden derzeit nicht als verbindliche Einkaufsliste dargestellt."], ["Keine Bausätze", "Marco’s Melody ist kein Produktverkauf. Jede Person beschafft die später dokumentierten Komponenten selbst."]] },
    en: { eyebrow: "Hardware & bill of materials", title: "The bill of materials follows hardware verification.", intro: "The target platform is a portrait ESP32-S3 touchscreen. Exact variants and sources will only be published after a reproducible build.", sections: [["Planned", "An ESP32-S3, touchscreen, suitable power supply and enclosure for stationary use at home."], ["Still open", "The exact board revision, display variant, enclosure data, cables and suppliers are not yet presented as a binding shopping list."], ["No kits", "Marco’s Melody is not a product sale. Each builder sources the documented components independently."]] }
  },
  {
    key: "build", slug: "bauanleitung",
    de: { eyebrow: "Bauanleitung", title: "Die Bauanleitung ist noch nicht freigegeben.", intro: "Eine bebilderte Schritt-für-Schritt-Anleitung entsteht erst aus einem vollständig geprüften Referenzaufbau.", sections: [["Geplanter Umfang", "Montage, Gehäuse, Stromversorgung, Erstprüfung und sichere Inbetriebnahme."], ["Voraussetzung", "Alle Schritte müssen am identischen Aufbau wiederholbar sein. Platzhalter werden nicht als fertige Anweisungen ausgegeben."], ["Sicherheit", "Arbeiten mit Netzspannung sind nicht Teil des DIY-Aufbaus. Verwendet wird eine geeignete, fertige Kleinspannungsversorgung."]] },
    en: { eyebrow: "Build guide", title: "The build guide has not been released yet.", intro: "An illustrated step-by-step guide will be created from a fully verified reference build.", sections: [["Planned scope", "Assembly, enclosure, power supply, initial checks and safe commissioning."], ["Prerequisite", "Every step must be repeatable on the identical build. Placeholders are not presented as finished instructions."], ["Safety", "Work on mains voltage is not part of the DIY build. A suitable, ready-made low-voltage power supply is used."]] }
  },
  {
    key: "setup", slug: "einrichtung",
    de: { eyebrow: "Einrichtung", title: "Persönliche Konten bleiben persönlich.", intro: "Jeder Selbstbauer verwendet sein eigenes Konto und seine eigene Client-ID. Es gibt keine gemeinsam genutzten Zugangsdaten.", sections: [["Geplanter Ablauf", "WLAN verbinden, persönlichen Musik-Connector autorisieren und die Konfiguration lokal an das Gerät übertragen."], ["Datenschutzprinzip", "Spotify-Zugangsdaten werden nicht auf dem Webserver gespeichert. Eine spätere PKCE-Autorisierung soll im Browser erfolgen."], ["Noch nicht verfügbar", "Der Web-Flasher und die Geräteaktivierung sind bewusst noch nicht öffentlich. Sie folgen erst nach erfolgreicher Hardwareprüfung."]] },
    en: { eyebrow: "Setup", title: "Personal accounts stay personal.", intro: "Every builder uses their own account and client ID. There are no shared service credentials.", sections: [["Planned flow", "Connect Wi-Fi, authorize a personal music connector and transfer the configuration locally to the device."], ["Privacy principle", "Spotify credentials are never stored on the web server. A future PKCE authorization flow is intended to run in the browser."], ["Not available yet", "The web flasher and device activation are deliberately not public. They will follow only after successful hardware verification."]] }
  },
  {
    key: "updates", slug: "updates",
    de: { eyebrow: "Updates & Release Notes", title: "Noch keine öffentliche Firmware-Veröffentlichung.", intro: "Hier werden später nachvollziehbare Versionen, Änderungen und bekannte Einschränkungen dokumentiert.", sections: [["Website 0.2", "Zweisprachige Inhalte, vertiefte Projektidee und ein direkter Deutsch-/Englisch-Umschalter."], ["Firmware", "Der Quellcode bleibt privat. Künftige Firmware soll kontrolliert über einen Web-Flasher bereitgestellt werden."], ["Connectoren", "Ein Musik-Connector kann jederzeit geändert, entfernt oder ersetzt werden. Release Notes werden solche Änderungen klar ausweisen."]] },
    en: { eyebrow: "Updates & release notes", title: "No public firmware release yet.", intro: "Traceable versions, changes and known limitations will be documented here later.", sections: [["Website 0.2", "Bilingual content, an expanded project idea and a direct German/English switch."], ["Firmware", "The source code remains private. Future firmware is intended to be delivered through a controlled web flasher."], ["Connectors", "A music connector may be changed, removed or replaced at any time. Release notes will call out such changes clearly."]] }
  },
  {
    key: "help", slug: "hilfe",
    de: { eyebrow: "Hilfe & Fehlerbehebung", title: "Hilfe folgt dem verifizierten Referenzaufbau.", intro: "Support ist nur für den persönlichen, identischen Selbstbau vorgesehen – nicht für abweichende Hardware oder kommerzielle Verteilung.", sections: [["Später hier", "Diagnose für Stromversorgung, Display, Touch, WLAN, Autorisierung und Wiedergabesteuerung."], ["Gute Fehlerberichte", "Geräteversion, genauer Schritt, sichtbare Fehlermeldung und bereits geprüfte Massnahmen helfen bei der Eingrenzung."], ["Aktueller Stand", "Da noch kein öffentlicher Build angeboten wird, existiert derzeit auch kein öffentlicher Endnutzer-Support."]] },
    en: { eyebrow: "Help & troubleshooting", title: "Help follows the verified reference build.", intro: "Support is intended only for the personal, identical self-build—not for different hardware or commercial distribution.", sections: [["Coming later", "Diagnostics for power, display, touch, Wi-Fi, authorization and playback control."], ["Useful bug reports", "Device version, exact step, visible error and checks already performed help narrow down a problem."], ["Current status", "Because no public build is available yet, there is currently no public end-user support."]] }
  },
  {
    key: "privacy", slug: "datenschutz",
    de: { eyebrow: "Datenschutz", title: "So wenig Daten wie möglich.", intro: "Die Website arbeitet ohne Tracking, Werbung, externe Schriftarten oder unnötige Drittanbieterressourcen.", sections: [["Website", "Die Website setzt keine Analyse- oder Marketing-Cookies. Die gewählte Sprache bleibt ausschliesslich im URL-Parameter; technisch notwendige Serverprotokolle des Hosters können beim Abruf entstehen."], ["Musikkonten", "Zugangsdaten oder Tokens werden nicht auf dem Webserver gespeichert. Der spätere Autorisierungsablauf wird vor Veröffentlichung separat dokumentiert."], ["Künftiger Gerätebereich", "„My Melody“ soll nur die minimal notwendigen Konto- und Geräteinformationen speichern. Diese Funktion ist noch nicht verfügbar."]] },
    en: { eyebrow: "Privacy", title: "As little data as possible.", intro: "The website uses no tracking, advertising, external fonts or unnecessary third-party resources.", sections: [["Website", "The site sets no analytics or marketing cookies. The selected language remains solely in the URL parameter; technically necessary hosting logs may be created when pages are requested."], ["Music accounts", "Credentials or tokens are not stored on the web server. The future authorization flow will be documented separately before release."], ["Future device area", "‘My Melody’ is intended to store only the minimum necessary account and device information. This feature is not available yet."]] }
  },
  {
    key: "notices", slug: "hinweise",
    de: { eyebrow: "Projekt- & Diensthinweise", title: "Unabhängig, persönlich und nichtkommerziell.", intro: "Marco’s Melody ist ein persönliches DIY-Projekt und kein Produkt eines Musik- oder Geräteanbieters.", sections: [["Keine Verbindung zu Diensten", "Marco’s Melody is an independent personal DIY project. It is not affiliated with or endorsed by Spotify, Sonos or other music services."], ["Keine Produkte", "Es werden keine Geräte, Bausätze oder vorgeflashten Boards verkauft. Es besteht keine gemeinsame Spotify-Client-ID."], ["Änderungen", "Dienste und Connectoren können sich ändern oder entfallen. Verfügbarkeit und Bedingungen externer Anbieter liegen ausserhalb dieses Projekts."]] },
    en: { eyebrow: "Project & service notices", title: "Independent, personal and non-commercial.", intro: "Marco’s Melody is a personal DIY project, not a product from a music or device provider.", sections: [["No service affiliation", "Marco’s Melody is an independent personal DIY project. It is not affiliated with or endorsed by Spotify, Sonos or other music services."], ["No products", "No devices, kits or pre-flashed boards are sold. There is no shared Spotify client ID."], ["Changes", "Services and connectors may change or disappear. Availability and terms of external providers are outside this project’s control."]] }
  }
];
