const flashCommands = [
  "python3 -m venv .venv",
  "source .venv/bin/activate",
  "python -m pip install esptool==5.7.0 pyserial==3.5",
  "python flash-device.py ."
].join("\n");
const spotifyPremiumUrl = "https://developer.spotify.com/personal/documentation/web-api/reference/start-a-users-playback";
const spotifyDeviceUrl = "https://connect.spotify.com/";
const spotifyPlaybackRequirements = {
  de: "Für Spotify auf Melody brauchst du Spotify Premium und ein vorhandenes Spotify-Connect-Gerät, zum Beispiel Sonos Era 100, Bose Portable Home Speaker, Denon Home 350 oder WiiM Pro Plus.",
  en: "To play Spotify with Melody, you need Spotify Premium and an existing Spotify Connect device, such as a Sonos Era 100, Bose Portable Home Speaker, Denon Home 350 or WiiM Pro Plus."
};
const spotifyDeviceLinks = {
  de: { label: "Gerät bei Spotify Connect nachschlagen", url: spotifyDeviceUrl },
  en: { label: "Find your device on Spotify Connect", url: spotifyDeviceUrl }
};
export const stableVersion = "1.1.2";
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
      intro: "Tippe oben rechts auf das Quellenlogo, um zwischen Spotify, Sonos und Apple Music zu wechseln. Auf dem Hauptbildschirm findest du Musik, Gerätewahl und Wiedergabesteuerung.",
      sections: [
        ["Spotify", `Suche nach Titeln, Alben, Künstlern, Playlists und Podcasts. Tippe auf einen Künstler, um seine Alben zu sehen. ${spotifyPlaybackRequirements.de}`, [spotifyDeviceLinks.de]],
        ["Sonos im Heimnetz","Wähle unter «Gerät» einen Sonos-Lautsprecher oder eine Gruppe. Melody zeigt den laufenden Titel und steuert Wiedergabe und Lautstärke."],
        ["Apple Music über Sonos","Für Apple Music brauchst du ein Sonos-System. Spiele Apple-Music-Alben und Playlists aus deinen Sonos-Favoriten auf einem Sonos-Lautsprecher oder einer Gruppe ab. HomePod und AirPlay-Ausgabe werden derzeit von Melody nicht unterstützt."]
      ]
    },
    en: {
      eyebrow: "How it works",
      title: "Tap the screen. Hear it in the room.",
      intro: "Tap the source logo at the top right to switch between Spotify, Sonos and Apple Music. Use the main screen to choose music and devices and control playback.",
      sections: [
        ["Spotify", `Search for tracks, albums, artists, playlists and podcasts. Tap an artist to see their albums. ${spotifyPlaybackRequirements.en}`, [spotifyDeviceLinks.en]],
        ["Sonos on your network","Open Device and choose a Sonos speaker or group. Melody shows the current track and controls playback and volume."],
        ["Apple Music via Sonos","Apple Music requires a Sonos system. Play Apple Music albums and playlists from Sonos Favorites on a Sonos speaker or group. Melody currently has no direct HomePod or AirPlay output."]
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
        ["Board","Das Guition JC4827W543 mit ESP32-S3-N4R8 hat 4 MB Flash, 8 MB PSRAM und WLAN. Es wird mit 5 V versorgt."],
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
        ["Board","The Guition JC4827W543 with ESP32-S3-N4R8 has 4 MB of flash, 8 MB of PSRAM and built-in Wi-Fi. It uses a 5 V supply."],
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
        ["1. Stable auf dem ESP32-S3 installieren","Schliesse das kapazitive Guition JC4827W543 per USB-Datenkabel an. Öffne den Flasher in Chrome oder Edge, klicke «Melody installieren» und wähle den USB-Port des Boards. Nach der Installation startet Melody neu. Für die manuelle Installation am Mac gibt es das ZIP-Paket mit den Terminal-Befehlen unten.", [{ label: "Melody im Browser installieren", url: flashUrl }, { label: "Stable-USB-Paket für die manuelle Installation", url: stableUrl }], "installieren", flashCommands],
        ["2. Bildschirm und WLAN","Tippe bei Bedarf auf «Bild drehen». Steht das Bild richtig, tippe auf «Bildschirm OK» und danach nacheinander auf die drei Kalibrierpunkte. Wähle dein WLAN und danach Sonos, Apple Music oder Spotify als Quelle. Für Sonos müssen Melody und die Lautsprecher im selben Heimnetz sein."],
        ["3. Spotify verbinden", `${spotifyPlaybackRequirements.de} Für die Einrichtung brauchst du eine eigene Personal-App im Spotify Developer Dashboard.`, [
          { label: "Spotify Developer Dashboard öffnen", url: spotifyDashboard, primary: true },
          { label: "Spotify im Browser verbinden", url: browserSpotify, primary: true, sameTab: true },
          { label: "Premium-Voraussetzung bei Spotify", url: spotifyPremiumUrl },
          spotifyDeviceLinks.de
        ], "spotify", null, [
          ["Melde dich im Dashboard mit deinem eigenen Premium-Konto an. Öffne deine Personal-App unter «Your apps» oder erstelle sie über «Create app» für die Web API. Füge diese Redirect URI hinzu und speichere die Einstellungen.", spotifyRedirect],
          ["Speichere die Einstellungen und kopiere die Client ID aus der App-Übersicht unter «Basic Information»."],
          ["Lass Melody per USB angeschlossen und öffne am Display «Spotify einrichten». Öffne unten «Spotify im Browser verbinden» in Chrome oder Edge, füge die Client ID ein und bestätige die Freigabe bei Spotify. Klicke danach auf «Mit Melody verbinden» und wähle den USB-Port des Geräts. Melody startet neu."]
        ]],
        ["4. Musik abspielen","Wähle auf dem Hauptbildschirm unter «Gerät» den Lautsprecher. Unter «Musik» suchst du nach einem Titel oder wählst eine Playlist."],
        ["Apple Music über Sonos","Du brauchst ein Apple-Music-Abo und ein Sonos-System im selben Heimnetz. Verbinde Apple Music in der Sonos-App. Wähle auf Melody Apple Music und gib einmalig das Land deines Apple-Kontos ein, etwa CH, DE oder US. Unter «Musik» findest du die Suche und deine Apple-Music-Inhalte aus den Sonos-Favoriten."]
      ]
    },
    en: {
      eyebrow: "Setup",
      title: "Connect once, then play from the touchscreen.",
      intro: "Install Melody on the display board over USB first. Then set up the screen, Wi-Fi and your music sources.",
      sections: [
        ["1. Install Stable on the ESP32-S3","Connect the capacitive-touch Guition JC4827W543 using a USB data cable. Open the installer in Chrome or Edge, click “Install Melody” and select the board’s USB port. Melody restarts when installation finishes. For manual installation on a Mac, use the ZIP package and the Terminal commands below.", [{ label: "Install Melody in your browser", url: `${flashUrl}?lang=en` }, { label: "Stable USB package for manual installation", url: stableUrl }], "installieren", flashCommands],
        ["2. Screen and Wi-Fi","Tap “Bild drehen” (Rotate screen) if needed. When the display is upright, tap “Bildschirm OK” (Screen OK), then tap the three calibration targets in order. Select your Wi-Fi and choose Sonos, Apple Music or Spotify as the source. Melody and your Sonos speakers need to be on the same home network."],
        ["3. Connect Spotify", `${spotifyPlaybackRequirements.en} For setup, you need your own Personal app in the Spotify Developer Dashboard.`, [
          { label: "Open the Spotify Developer Dashboard", url: spotifyDashboard, primary: true },
          { label: "Connect Spotify in your browser", url: `${browserSpotify}?lang=en`, primary: true, sameTab: true },
          { label: "Spotify’s Premium requirement", url: spotifyPremiumUrl },
          spotifyDeviceLinks.en
        ], "spotify", null, [
          ["Sign in to the dashboard with your own Premium account. Open your Personal app under “Your apps” or use “Create app” to make one for the Web API. Add this exact redirect URI and save the settings.", spotifyRedirect],
          ["Save the settings and copy the Client ID from the app overview under “Basic Information”."],
          ["Keep Melody connected over USB and open Spotify setup on the display. In Chrome or Edge, open “Connect Spotify in your browser” below, paste the Client ID and authorize with Spotify. Then click “Connect to Melody” and choose its USB port. Melody restarts."]
        ]],
        ["4. Play music","On the main screen, open Device and choose a speaker. Open Music to search for a track or choose a playlist."],
        ["Apple Music via Sonos","You need an Apple Music subscription and a Sonos system on the same home network. Connect Apple Music in the Sonos app. Select Apple Music in Melody and enter your Apple Account country code once, such as CH, DE or US. Open Music to search the catalog or find your Apple Music items from Sonos Favorites."]
      ]
    }
  },
  {
    key: "updates", slug: "updates",
    de: {
      eyebrow: "Updates",
      title: `Melody Stable ${stableVersion}`,
      intro: "Die öffentliche Firmware für das kapazitive Guition JC4827W543. Die Spotify-Einrichtung läuft in Chrome oder Edge über die Melody-Website.",
      sections: [
        ["Firmware und Installation","Für ein neues Board nutze den Browser-Flasher oder das USB-Paket. Auf einem eingerichteten Melody findest du neue Versionen unter Setup → WLAN-Update. Oben rechts steht der Update-Kanal.", [{ label: "Stable-Downloads", url: stableUrl }]]
      ]
    },
    en: {
      eyebrow: "Updates",
      title: `Melody Stable ${stableVersion}`,
      intro: "The public firmware for the capacitive Guition JC4827W543. Spotify setup runs on the Melody website in Chrome or Edge.",
      sections: [
        ["Firmware and installation","For a new board, use the browser flasher or USB package. On a configured Melody, use Setup → Wi-Fi update to find new firmware. The update channel is shown in the top right.", [{ label: "Stable downloads", url: stableUrl }]]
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
        ["Spotify reagiert nicht","Prüfe Konto, Premium und das ausgewählte Wiedergabegerät. Wenn die Erstanmeldung scheitert, vergleiche Client ID und Redirect URI mit der Anleitung.", [{ label: "Spotify-Einrichtung ansehen", url: "/einrichtung/#spotify" }]],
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
        ["Spotify isn’t responding","Check the account, Premium subscription and selected playback device. If first-time setup fails, compare the Client ID and redirect URI with the instructions.", [{ label: "See Spotify setup", url: "/einrichtung/?lang=en#spotify" }]],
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
        ["Musikkonten","Du erteilst die Freigabe direkt bei Spotify. Der Browser überträgt die Anmeldung per USB an Melody. Das Gerät speichert das Token für die spätere Nutzung."]
      ]
    },
    en: {
      eyebrow: "Privacy",
      title: "Website and music accounts.",
      intro: "The website uses no analytics or marketing cookies. Language is stored in the URL, and the host may generate technical logs when you visit.",
      sections: [
        ["Music accounts","You grant access directly at Spotify. The browser transfers the authorization to Melody over USB. The device stores the token for later use."]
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
