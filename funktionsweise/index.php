<?php
require dirname(__DIR__) . '/includes/config.php';
$page_meta = [
  'de' => ['title' => 'Am Touchscreen tippen. Im Raum hören. | Marco’s Melody', 'description' => 'Tippe oben rechts auf das Quellenlogo, um zwischen Spotify, Sonos und Apple Music zu wechseln. Auf dem Hauptbildschirm findest du Musik, Gerätewahl und Wiedergabesteuerung.'],
  'en' => ['title' => 'Tap the screen. Hear it in the room. | Marco’s Melody', 'description' => 'Tap the source logo at the top right to switch between Spotify, Sonos and Apple Music. Use the main screen to choose music and devices and control playback.']
];
$meta = $page_meta[$lang];
$page_path = '/funktionsweise/';
$canonical = 'https://melody.fleig.net' . $page_path . ($lang === 'en' ? '?lang=en' : '');
?>
<!doctype html>
<html lang="<?= h($lang) ?>">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="description" content="<?= h($meta['description']) ?>">
    <meta name="theme-color" content="#071313">
    <meta name="robots" content="index, follow">
    <title><?= h($meta['title']) ?></title>
    <link rel="canonical" href="<?= h($canonical) ?>">
    <link rel="alternate" hreflang="de" href="https://melody.fleig.net/funktionsweise/">
    <link rel="alternate" hreflang="en" href="https://melody.fleig.net/funktionsweise/?lang=en">
    <link rel="alternate" hreflang="x-default" href="https://melody.fleig.net/funktionsweise/">
    <link rel="icon" href="/favicon.svg" type="image/svg+xml">
    <link rel="stylesheet" href="/styles.css">
  </head>
  <body>
    <a class="skip-link" href="#inhalt"><?php if ($lang === 'en'): ?>Skip to content<?php else: ?>Zum Inhalt springen<?php endif; ?></a>
    <header class="site-header"><?php if ($lang === 'en'): ?><a class="brand" href="/?lang=en" aria-label="Marco’s Melody – Home"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span><span>Marco’s <strong>Melody</strong></span></a><div class="header-actions"><nav class="desktop-nav" aria-label="Main navigation"><a href="/projektidee/?lang=en">Project idea</a><a href="/funktionsweise/?lang=en" aria-current="page">Playback</a><a href="/hardware/?lang=en">Hardware</a><a href="/einrichtung/?lang=en">Setup</a></nav><div class="language-switcher" aria-label="Language / Sprache">
    <a href="/funktionsweise/?lang=de" lang="de"<?= $lang === 'de' ? ' aria-current="true"' : '' ?>>DE</a>
    <span aria-hidden="true">/</span>
    <a href="/funktionsweise/?lang=en" lang="en"<?= $lang === 'en' ? ' aria-current="true"' : '' ?>>EN</a>
  </div><details class="menu"><summary>Menu</summary><nav aria-label="Main navigation"><a href="/projektidee/?lang=en">Project idea</a><a href="/funktionsweise/?lang=en" aria-current="page">Playback</a><a href="/hardware/?lang=en">Hardware</a><a href="/einrichtung/?lang=en">Setup</a></nav></details></div><?php else: ?><a class="brand" href="/" aria-label="Marco’s Melody – Startseite"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span><span>Marco’s <strong>Melody</strong></span></a><div class="header-actions"><nav class="desktop-nav" aria-label="Hauptnavigation"><a href="/projektidee/">Projektidee</a><a href="/funktionsweise/" aria-current="page">Wiedergabe</a><a href="/hardware/">Hardware</a><a href="/einrichtung/">Einrichtung</a></nav><div class="language-switcher" aria-label="Language / Sprache">
    <a href="/funktionsweise/?lang=de" lang="de"<?= $lang === 'de' ? ' aria-current="true"' : '' ?>>DE</a>
    <span aria-hidden="true">/</span>
    <a href="/funktionsweise/?lang=en" lang="en"<?= $lang === 'en' ? ' aria-current="true"' : '' ?>>EN</a>
  </div><details class="menu"><summary>Menü</summary><nav aria-label="Hauptnavigation"><a href="/projektidee/">Projektidee</a><a href="/funktionsweise/" aria-current="page">Wiedergabe</a><a href="/hardware/">Hardware</a><a href="/einrichtung/">Einrichtung</a></nav></details></div><?php endif; ?></header>
    <main id="inhalt"><?php if ($lang === 'en'): ?><section class="page-hero"><p class="eyebrow"><span></span> How it works</p><h1>Tap the screen. Hear it in the room.</h1><p class="lead">Tap the source logo at the top right to switch between Spotify, Sonos and Apple Music. Use the main screen to choose music and devices and control playback.</p></section><section class="content-grid"><article><h2>Spotify</h2><p>Search for tracks, albums, artists, playlists and podcasts. Tap an artist to see their albums. To play Spotify with Melody, you need Spotify Premium and an existing Spotify Connect device, such as a Sonos Era 100, Bose Portable Home Speaker, Denon Home 350 or WiiM Pro Plus.</p><a class="source-link" href="https://connect.spotify.com/" rel="noopener noreferrer">Find your device on Spotify Connect <span aria-hidden="true">↗</span></a></article><article><h2>Sonos on your network</h2><p>Open Device and choose a Sonos speaker or group. Melody shows the current track and controls playback and volume.</p></article><article><h2>Apple Music via Sonos</h2><p>Apple Music requires a Sonos system. Play Apple Music albums and playlists from Sonos Favorites on a Sonos speaker or group. Melody currently has no direct HomePod or AirPlay output.</p></article></section><section class="next-link"><p>Continue</p><a href="/entwicklung/?lang=en">View project status <span aria-hidden="true">→</span></a></section><?php else: ?><section class="page-hero"><p class="eyebrow"><span></span> So funktioniert Melody</p><h1>Am Touchscreen tippen. Im Raum hören.</h1><p class="lead">Tippe oben rechts auf das Quellenlogo, um zwischen Spotify, Sonos und Apple Music zu wechseln. Auf dem Hauptbildschirm findest du Musik, Gerätewahl und Wiedergabesteuerung.</p></section><section class="content-grid"><article><h2>Spotify</h2><p>Suche nach Titeln, Alben, Künstlern, Playlists und Podcasts. Tippe auf einen Künstler, um seine Alben zu sehen. Für Spotify auf Melody brauchst du Spotify Premium und ein vorhandenes Spotify-Connect-Gerät, zum Beispiel Sonos Era 100, Bose Portable Home Speaker, Denon Home 350 oder WiiM Pro Plus.</p><a class="source-link" href="https://connect.spotify.com/" rel="noopener noreferrer">Gerät bei Spotify Connect nachschlagen <span aria-hidden="true">↗</span></a></article><article><h2>Sonos im Heimnetz</h2><p>Wähle unter «Gerät» einen Sonos-Lautsprecher oder eine Gruppe. Melody zeigt den laufenden Titel und steuert Wiedergabe und Lautstärke.</p></article><article><h2>Apple Music über Sonos</h2><p>Für Apple Music brauchst du ein Sonos-System. Spiele Apple-Music-Alben und Playlists aus deinen Sonos-Favoriten auf einem Sonos-Lautsprecher oder einer Gruppe ab. HomePod und AirPlay-Ausgabe werden derzeit von Melody nicht unterstützt.</p></article></section><section class="next-link"><p>Weiterlesen</p><a href="/entwicklung/">Projektstand ansehen <span aria-hidden="true">→</span></a></section><?php endif; ?></main>
    <footer class="site-footer">
      <?php if ($lang === 'en'): ?><div><a class="brand footer-brand" href="/?lang=en">Marco’s <strong>Melody</strong></a><p>Personal Music Terminal</p></div><div class="footer-links"><a href="/updates/?lang=en">Updates</a><a href="/hilfe/?lang=en">Help</a><a href="/datenschutz/?lang=en">Privacy</a><a href="/hinweise/?lang=en">Project &amp; service notices</a></div><?php else: ?><div><a class="brand footer-brand" href="/">Marco’s <strong>Melody</strong></a><p>Personal Music Terminal</p></div><div class="footer-links"><a href="/updates/">Updates</a><a href="/hilfe/">Hilfe</a><a href="/datenschutz/">Datenschutz</a><a href="/hinweise/">Projekt- &amp; Diensthinweise</a></div><?php endif; ?>
      <p class="legal"><?php if ($lang === 'en'): ?>Marco’s Melody is an independent personal DIY project.<?php else: ?>Marco’s Melody ist ein unabhängiges, persönliches DIY-Projekt.<?php endif; ?></p>
    </footer>
  </body>
</html>