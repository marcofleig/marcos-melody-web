const flashCommands = [
  "python3 -m venv .venv",
  "source .venv/bin/activate",
  "python -m pip install esptool==5.7.0 pyserial==3.5",
  "python flash-device.py ."
].join("\n");
const spotifyPremiumUrl = "https://developer.spotify.com/personal/documentation/web-api/reference/start-a-users-playback";
const stableUrl = "https://updates.fleig.net/melody/stable/";
const flashUrl = `${stableUrl}flash/`;
const spotifyDashboard = "https://developer.spotify.com/dashboard";
const browserSpotify = "/spotify-setup/";
const spotifyRedirect = "https://melody.fleig.net/spotify-setup/";
const haloEnclosureUrl = "https://makerworld.com/de/models/2492192-halo-f1-your-f1-desktop-companion#profileId-2806113";
const haloSuggestionsUrl = "https://halof1.com/suggestions";
export const discordInviteUrl = "https://discord.gg/UjgdPyudkA";

export const navigation = [
  { key: "project", href: "/projektidee/", de: "Projektidee", en: "Project idea" },
  { key: "how", href: "/funktionsweise/", de: "Wiedergabe", en: "Playback" },
  { key: "hardware", href: "/hardware/", de: "Hardware", en: "Hardware" },
  { key: "setup", href: "/einrichtung/", de: "Einrichtung", en: "Setup" }
];

export const pages = [
  {
    key: "project", slug: "projektidee",
    de: {
      eyebrow: "Projektidee",
      title: "Musik zuhause. Das Handy bleibt in der Tasche.",
      intro: "Melody ist mein Musikterminal für zuhause. Ein fester Touchscreen, an dem ich Musik starte, den Raum wechsle oder kurz leiser drehe.",
      sections: [
        ["Ein fester Platz für Musik","Die Bedienung ist für kurze Handgriffe gedacht. Ein Blick zeigt, was läuft. Ein Tipp pausiert die Wiedergabe."],
        ["Für die Anlage, die schon da ist","Melody steuert kompatible Wiedergabegeräte über WLAN. Die Musik kommt aus den vorhandenen Lautsprechern."]
      ]
    },
    en: {
      eyebrow: "Project idea",
      title: "Music at home. Your phone stays in your pocket.",
      intro: "Melody is my dedicated music touchscreen at home. I use it to start music, switch rooms or turn the volume down.",
      sections: [
        ["One place for music","The controls are designed for quick interactions. A glance tells you what’s playing. A tap pauses it."],
        ["Built around the speakers you already have","Melody controls compatible players over Wi-Fi. Your existing speakers play the music."]
      ]
    }
  },
  {
    key: "how", slug: "funktionsweise",
    de: {
      eyebrow: "So funktioniert Melody",
      title: "Am Touchscreen tippen. Im Raum hören.",
      intro: "Am Display wählst du die Quelle und den Raum, siehst Titel und Cover und steuerst die Wiedergabe direkt.",
      sections: [
        ["Spotify Connect","Wähle ein kompatibles Wiedergabegerät und steuere die Spotify-Wiedergabe am Display."],
        ["Sonos im Heimnetz","Wähle einen Sonos-Raum und bediene die Wiedergabe in deinem lokalen Netzwerk."],
        ["Apple Music über Sonos","Starte Apple-Music-Alben oder Playlists aus deinen Sonos-Favoriten. Sonos übernimmt den Audiostream."]
      ]
    },
    en: {
      eyebrow: "How it works",
      title: "Tap the screen. Hear it in the room.",
      intro: "Choose your source and room on the touchscreen, see the track and artwork, and control playback directly.",
      sections: [
        ["Spotify Connect","Select a compatible playback device and control Spotify from the display."],
        ["Sonos on your network","Select a Sonos room and control playback over your local network."],
        ["Apple Music via Sonos","Start Apple Music albums or playlists you’ve saved to Sonos Favorites. Sonos handles the audio stream."]
      ]
    }
  },
  {
    key: "status", slug: "entwicklung",
    de: {
      eyebrow: "Projektstand",
      title: "Melody ist fertig und läuft zuhause.",
      intro: "Spotify, Sonos und Apple Music über Sonos lassen sich im Alltag direkt am Touchscreen bedienen. Das Handy kann nach der Einrichtung in der Tasche bleiben.",
      sections: [
        ["Im Alltag","Musik starten und pausieren, Titel wechseln, Lautstärke regeln und einen Wiedergaberaum wählen."],
        ["Öffentliche Projektseite","Hier findest du die Funktionsweise, die Hardware und den Ablauf der Einrichtung. Die Stable-Firmware ist öffentlich erhältlich."]
      ]
    },
    en: {
      eyebrow: "Project status",
      title: "Melody is finished and running at home.",
      intro: "Spotify, Sonos and Apple Music via Sonos are ready to use from the touchscreen. Once setup is complete, your phone can stay in your pocket.",
      sections: [
        ["Everyday controls","Start and pause music, skip tracks, adjust the volume and pick a playback room."],
        ["Public project site","Explore how Melody works, the hardware behind it and how setup works. The Stable firmware is available to download."]
      ]
    }
  },
  {
    key: "hardware", slug: "hardware",
    de: {
      eyebrow: "Hardware",
      title: "4,3 Zoll für deine Musik.",
      intro: "Die Basis ist das Guition JC4827W543 mit ESP32-S3-N4R8 und kapazitivem Touch.",
      sections: [
        ["Display","Das IPS-Panel sitzt hochkant. Melody nutzt 272 × 480 Pixel, der Touchcontroller ist ein GT911."],
        ["Board","4 MB Flash, 8 MB PSRAM und WLAN sind auf dem Board integriert. Für die Versorgung nutzt es 5 V."],
        ["Gehäuse aus dem 3D-Drucker","Mein Melody steckt im Halo-F1-Gehäuse von Fabio Rossato. Danke, Fabio, für das durchdachte Design! Die beiden Teile lassen sich einfach zusammenstecken. Du kannst auch ein anderes Gehäuse verwenden, wenn das JC4827W543 im Hochformat sicher sitzt und der USB-Anschluss zugänglich bleibt.", [{ label: "Halo F1 auf MakerWorld ansehen", url: haloEnclosureUrl }, { label: "Ideen und Vorschläge für Halo F1", url: haloSuggestionsUrl }]],
        ["Herstellerdaten","Das Datenblatt zeigt die Anschlüsse und die verfügbaren Touchvarianten.", [{"label":"Datenblatt öffnen","url":"https://www.guition.com/icms/upload/fb081940d6fc11f09850077a33e1404f/FTPData/UEditor/file/2026121/1768961095791/JC4827W543%20Specifications-EN.pdf"}]]
      ]
    },
    en: {
      eyebrow: "Hardware",
      title: "A 4.3-inch screen for your music.",
      intro: "Melody is based on the capacitive-touch Guition JC4827W543 with an ESP32-S3-N4R8.",
      sections: [
        ["Display","The IPS panel sits in portrait orientation. Melody uses 272 × 480 pixels with a GT911 touch controller."],
        ["Board","The board includes 4 MB of flash, 8 MB of PSRAM and Wi-Fi. It uses a 5 V supply."],
        ["3D-printed enclosure","My Melody uses Fabio Rossato’s Halo F1 enclosure. Thanks, Fabio, for the thoughtful design! The two pieces snap together easily. You can use another enclosure as long as it holds the JC4827W543 securely in portrait orientation and leaves the USB port accessible.", [{ label: "View Halo F1 on MakerWorld", url: haloEnclosureUrl }, { label: "Halo F1 ideas and suggestions", url: haloSuggestionsUrl }]],
        ["Manufacturer specifications","The datasheet lists the connectors and touch variants.", [{"label":"Open the datasheet","url":"https://www.guition.com/icms/upload/fb081940d6fc11f09850077a33e1404f/FTPData/UEditor/file/2026121/1768961095791/JC4827W543%20Specifications-EN.pdf"}]]
      ]
    }
  },
  {
    key: "build", slug: "bauanleitung",
    de: {
      eyebrow: "Selbstbau",
      title: "So ist Melody aufgebaut.",
      intro: "Ein Displayboard im Hochformat, eine 5-V-Versorgung und WLAN bilden das Terminal. Die Musik läuft über den gewählten Lautsprecher.",
      sections: [
        ["Board auswählen","Achte beim Guition JC4827W543 auf die kapazitive Touchvariante."],
        ["Firmware","Das Stable-Paket enthält die Firmware, die Installationsanleitung und die Werkzeuge für die USB-Einrichtung.", [{ label: "Stable-Downloads", url: stableUrl }]],
        ["Fragen zum Zusammenbau?", "Sag im Melody-Discord in #hallo kurz Hallo. Nach der Freigabe kannst du deine Frage in #fragen stellen.", [{ label: "Zum Melody-Discord", url: discordInviteUrl }]]
      ]
    },
    en: {
      eyebrow: "DIY build",
      title: "How Melody is put together.",
      intro: "A portrait display board, a 5 V supply and Wi-Fi make up the terminal. Music plays through the selected speaker.",
      sections: [
        ["Choose the board","The build uses the capacitive version of the Guition JC4827W543. The model number alone does not identify the touch variant."],
        ["Firmware","The Stable bundle includes the firmware, installation instructions and USB setup tools.", [{ label: "Stable downloads", url: stableUrl }]],
        ["Questions about the build?", "Say hello in #hallo on the Melody Discord. Once approved, you can ask your question in #fragen.", [{ label: "Join the Melody Discord", url: discordInviteUrl }]]
      ]
    }
  },
  {
    key: "setup", slug: "einrichtung",
    de: {
      eyebrow: "Einrichtung",
      title: "Einmal verbinden, danach direkt auflegen.",
      intro: "Installiere Melody zuerst per USB auf dem Displayboard. Richte danach Bildschirm, WLAN und deine Musikquellen ein.",
      sections: [
        ["1. Stable auf dem ESP32-S3 installieren","Verbinde das kapazitive Guition JC4827W543 per USB-Datenkabel mit deinem PC oder Mac. Öffne den Browser-Flasher in Chrome oder Edge und wähle den USB-Port deines Boards. Für die manuelle Installation am Mac entpackst du das Stable-USB-Paket und führst die Befehle im Ordner melody-release mit Python 3 aus. Spätere Versionen findest du am Gerät unter Setup → WLAN-Update.", [{ label: "Melody im Browser installieren", url: flashUrl }, { label: "Stable-USB-Paket für die manuelle Installation", url: stableUrl }], "installieren", flashCommands],
        ["2. Bildschirm, WLAN und Sonos","Nach dem Neustart richtest du das Bild aus und tippst auf die drei angezeigten Punkte. Wähle danach dein WLAN. Für die lokale Sonos-Steuerung müssen Melody und Sonos im selben Heimnetz erreichbar sein."],
        ["3. Spotify verbinden", "Für Spotify auf Melody brauchst du Spotify Premium.", [
          { label: "Spotify Developer Dashboard öffnen", url: spotifyDashboard, primary: true },
          { label: "Spotify im Browser verbinden", url: browserSpotify, primary: true, sameTab: true },
          { label: "Premium-Voraussetzung bei Spotify", url: spotifyPremiumUrl }
        ], "spotify", null, [
          ["Melde dich mit deinem Premium-Konto an. Wenn du bereits eine Melody-App hast, öffne sie unter «Your apps». Ansonsten klicke auf «Create app», gib einen App-Namen und eine Beschreibung ein und wähle «Web API». Hinterlege in der App als Redirect URI genau diese Adresse.", spotifyRedirect],
          ["Speichere die Einstellungen und kopiere die Client ID aus der App-Übersicht unter «Basic Information»."],
          ["Klicke unten auf «Spotify im Browser verbinden», füge die Client ID ein und bestätige die Freigabe bei Spotify. Wähle danach den USB-Port deines Melody."]
        ]],
        ["Apple Music","Verbinde Apple Music mit Sonos. Speichere die gewünschten Alben oder Playlists in den Sonos-Favoriten. Danach kannst du sie in Melody anwählen."]
      ]
    },
    en: {
      eyebrow: "Setup",
      title: "Connect once, then play from the touchscreen.",
      intro: "Install Melody on the display board over USB first. Then set up the screen, Wi-Fi and your music sources.",
      sections: [
        ["1. Install Stable on the ESP32-S3","Connect the capacitive-touch Guition JC4827W543 to your PC or Mac with a USB data cable. Open the web installer in Chrome or Edge and select your board’s USB port. To install manually on a Mac, extract the Stable USB package and run the commands in the melody-release folder with Python 3. Find later firmware versions under Setup → Wi-Fi update on the device.", [{ label: "Install Melody in your browser", url: `${flashUrl}?lang=en` }, { label: "Stable USB package for manual installation", url: stableUrl }], "installieren", flashCommands],
        ["2. Screen, Wi-Fi and Sonos","After the device restarts, orient the display and tap the three targets. Then select your Wi-Fi. For local control, Melody and Sonos need to be reachable on the same home network."],
        ["3. Connect Spotify", "Spotify on Melody requires Spotify Premium.", [
          { label: "Open the Spotify Developer Dashboard", url: spotifyDashboard, primary: true },
          { label: "Connect Spotify in your browser", url: `${browserSpotify}?lang=en`, primary: true, sameTab: true },
          { label: "Spotify’s Premium requirement", url: spotifyPremiumUrl }
        ], "spotify", null, [
          ["Sign in with your Premium account. If you already have a Melody app, open it under “Your apps”. Otherwise, click “Create app”, enter an app name and description, and select “Web API”. Set the app’s redirect URI to this exact address.", spotifyRedirect],
          ["Save the settings and copy the Client ID from the app overview under “Basic Information”."],
          ["Select “Connect Spotify in your browser” below, paste the Client ID and approve access at Spotify. Then choose the USB port of your Melody."]
        ]],
        ["Apple Music","Connect Apple Music to Sonos and save the albums or playlists you want in Sonos Favorites. You can then select them in Melody."]
      ]
    }
  },
  {
    key: "updates", slug: "updates",
    de: {
      eyebrow: "Updates",
      title: "Melody Stable herunterladen.",
      intro: "Aus der ersten Spotify-Steuerung ist ein Musikterminal für Spotify, Sonos und Apple Music über Sonos geworden.",
      sections: [
        ["Firmware und Installation","Lade das aktuelle Stable-Paket für die Erstinstallation. Auf einem eingerichteten Melody findest du neue Versionen unter Setup → WLAN-Update.", [{ label: "Stable-Downloads", url: stableUrl }]]
      ]
    },
    en: {
      eyebrow: "Updates",
      title: "Download Melody Stable.",
      intro: "What started as a Spotify controller now handles Spotify, Sonos and Apple Music via Sonos.",
      sections: [
        ["Firmware and installation","Download the current Stable bundle for a first installation. On a configured Melody, use Setup → Wi-Fi update to find new firmware.", [{ label: "Stable downloads", url: stableUrl }]]
      ]
    }
  },
  {
    key: "help", slug: "hilfe",
    de: {
      eyebrow: "Hilfe",
      title: "Wenn die Musik nicht startet.",
      intro: "Diese drei Checks helfen, die Ursache einzugrenzen.",
      sections: [
        ["Der Raum fehlt","Prüfe die WLAN-Verbindung am Terminal und ob der Sonos-Raum in der Sonos-App erreichbar ist."],
        ["Spotify reagiert nicht","Prüfe, welches Konto und welches Wiedergabegerät am Terminal ausgewählt sind."],
        ["Apple-Music-Favoriten fehlen","Prüfe in Sonos, ob Apple Music verbunden ist und ob das Album oder die Playlist unter den Sonos-Favoriten erscheint."],
        ["Frag auf Discord", "Sag in #hallo kurz Hallo. Dort sind nur Textnachrichten erlaubt. Marco gibt dir danach die Rolle Mitglied für #fragen. #updates kannst du direkt lesen.", [{ label: "Melody-Discord beitreten", url: discordInviteUrl }]]
      ]
    },
    en: {
      eyebrow: "Help",
      title: "When the music won’t start.",
      intro: "Three quick checks can help narrow down the problem.",
      sections: [
        ["A room is missing","Check the terminal’s Wi-Fi connection and whether the room is available in the Sonos app."],
        ["Spotify isn’t responding","Check which account and playback device are selected on the terminal."],
        ["Apple Music favorites are missing","In Sonos, check that Apple Music is connected and the album or playlist appears in Sonos Favorites."],
        ["Ask on Discord", "Say hello in #hallo, our text-only welcome channel. Marco then assigns the Mitglied (member) role so you can post in #fragen. You can read #updates from the start.", [{ label: "Join the Melody Discord", url: discordInviteUrl }]]
      ]
    }
  },
  {
    key: "privacy", slug: "datenschutz",
    de: {
      eyebrow: "Datenschutz",
      title: "Website und Musikkonten.",
      intro: "Die Website nutzt keine Analyse- oder Marketing-Cookies. Die Sprache bleibt in der URL, und beim Abruf können technische Protokolle beim Hoster entstehen.",
      sections: [
        ["Musikkonten","Spotify wird im Browser autorisiert. Die Projektwebsite speichert keine Zugangsdaten oder Tokens für Musikkonten."]
      ]
    },
    en: {
      eyebrow: "Privacy",
      title: "Website and music accounts.",
      intro: "The website uses no analytics or marketing cookies. Language is stored in the URL, and the host may generate technical logs when you visit.",
      sections: [
        ["Music accounts","Spotify is authorized in a browser. The project website does not store music account credentials or tokens."]
      ]
    }
  },
  {
    key: "notices", slug: "hinweise",
    de: {
      eyebrow: "Projekt- und Diensthinweise",
      title: "Ein persönliches DIY-Projekt.",
      intro: "Marco’s Melody ist ein privater, nichtkommerzieller Selbstbau. Geräte und Bausätze werden nicht verkauft.",
      sections: [
        ["Musikdienste","Melody ist unabhängig von Spotify, Sonos und Apple. Für die Wiedergabe gelten die Konten und Bedingungen der jeweiligen Dienste."]
      ]
    },
    en: {
      eyebrow: "Project and service notices",
      title: "A personal DIY project.",
      intro: "Marco’s Melody is a private, non-commercial build. Devices and kits are not sold.",
      sections: [
        ["Music services","Melody is independent of Spotify, Sonos and Apple. Playback uses your own accounts and is subject to each service’s terms."]
      ]
    }
  }
];
