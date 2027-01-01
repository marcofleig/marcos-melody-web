<?php
require __DIR__ . '/includes/config.php';
$page_meta = [
  'de' => ['title' => 'Marco’s Melody', 'description' => 'Spotify, Sonos und Apple Music über Sonos direkt am Melody-Touchscreen bedienen. Das Handy bleibt in der Tasche.'],
  'en' => ['title' => 'Marco’s Melody', 'description' => 'Control Spotify, Sonos and Apple Music via Sonos from the Melody touchscreen. Your phone stays in your pocket.']
];
$meta = $page_meta[$lang];
$page_path = '/';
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
    <link rel="alternate" hreflang="de" href="https://melody.fleig.net/">
    <link rel="alternate" hreflang="en" href="https://melody.fleig.net/?lang=en">
    <link rel="alternate" hreflang="x-default" href="https://melody.fleig.net/">
    <link rel="icon" href="/favicon.svg" type="image/svg+xml">
    <link rel="stylesheet" href="/styles.css">
  </head>
  <body>
    <a class="skip-link" href="#inhalt"><?php if ($lang === 'en'): ?>Skip to content<?php else: ?>Zum Inhalt springen<?php endif; ?></a>
    <header class="site-header"><?php if ($lang === 'en'): ?><a class="brand" href="/?lang=en" aria-label="Marco’s Melody – Home"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span><span>Marco’s <strong>Melody</strong></span></a><div class="header-actions"><nav class="desktop-nav" aria-label="Main navigation"><a href="/projektidee/?lang=en">Project idea</a><a href="/funktionsweise/?lang=en">Playback</a><a href="/hardware/?lang=en">Hardware</a><a href="/einrichtung/?lang=en">Setup</a></nav><div class="language-switcher" aria-label="Language / Sprache">
    <a href="/?lang=de" lang="de"<?= $lang === 'de' ? ' aria-current="true"' : '' ?>>DE</a>
    <span aria-hidden="true">/</span>
    <a href="/?lang=en" lang="en"<?= $lang === 'en' ? ' aria-current="true"' : '' ?>>EN</a>
  </div><details class="menu"><summary>Menu</summary><nav aria-label="Main navigation"><a href="/projektidee/?lang=en">Project idea</a><a href="/funktionsweise/?lang=en">Playback</a><a href="/hardware/?lang=en">Hardware</a><a href="/einrichtung/?lang=en">Setup</a></nav></details></div><?php else: ?><a class="brand" href="/" aria-label="Marco’s Melody – Startseite"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span><span>Marco’s <strong>Melody</strong></span></a><div class="header-actions"><nav class="desktop-nav" aria-label="Hauptnavigation"><a href="/projektidee/">Projektidee</a><a href="/funktionsweise/">Wiedergabe</a><a href="/hardware/">Hardware</a><a href="/einrichtung/">Einrichtung</a></nav><div class="language-switcher" aria-label="Language / Sprache">
    <a href="/?lang=de" lang="de"<?= $lang === 'de' ? ' aria-current="true"' : '' ?>>DE</a>
    <span aria-hidden="true">/</span>
    <a href="/?lang=en" lang="en"<?= $lang === 'en' ? ' aria-current="true"' : '' ?>>EN</a>
  </div><details class="menu"><summary>Menü</summary><nav aria-label="Hauptnavigation"><a href="/projektidee/">Projektidee</a><a href="/funktionsweise/">Wiedergabe</a><a href="/hardware/">Hardware</a><a href="/einrichtung/">Einrichtung</a></nav></details></div><?php endif; ?></header>
    <main id="inhalt"><?php if ($lang === 'en'): ?><section class="hero">
    <div class="hero-copy">
      <p class="eyebrow"><span></span> Personal Music Terminal · Stable 1.1.2</p>
      <h1>Music at home.<br><em>Phone in your pocket.</em></h1>
      <p class="lead">Play Spotify, control your Sonos rooms and start Apple Music favorites from one dedicated touchscreen.</p>
      <p class="lead"><strong>Spotify playback on Melody requires Spotify Premium and a Spotify Connect device.</strong></p>
      <div class="actions">
        <a class="button primary" href="/funktionsweise/?lang=en">See how it plays <span aria-hidden="true">→</span></a>
        <a class="button quiet" href="/hardware/?lang=en">Explore the hardware</a>
        <a class="button quiet" href="/einrichtung/?lang=en#installieren">Install Melody</a>
      </div>
      <div class="project-links">
        <a class="button quiet" href="https://discord.gg/UjgdPyudkA">Join the Melody Discord</a>
        <a class="button quiet" href="https://github.com/marcofleig/melody-public">Project on GitHub</a>
      </div>
    </div>
    <figure class="device-photo">
    <img src="/melody-1.0.0.jpg" width="720" height="1280" alt="The Melody terminal showing its playback screen in its black enclosure">
  </figure>
  </section>
  <section class="principles" aria-labelledby="playback-title-en">
    <div class="section-heading">
      <h2 id="playback-title-en">Your music, right where you listen.</h2>
      <p>Pick what plays and where. Melody is my personal DIY controller for the speakers I use at home.</p>
    </div>
    <div class="card-grid"><article><h3>Spotify</h3><p>Search for tracks, albums, artists, playlists and podcasts. Tap an artist to see their albums. To play Spotify with Melody, you need Spotify Premium and an existing Spotify Connect device, such as a Sonos Era 100, Bose Portable Home Speaker, Denon Home 350 or WiiM Pro Plus.</p><a class="source-link" href="https://connect.spotify.com/" rel="noopener noreferrer">Find your device on Spotify Connect <span aria-hidden="true">↗</span></a></article><article><h3>Sonos on your network</h3><p>Open Device and choose a Sonos speaker or group. Melody shows the current track and controls playback and volume.</p></article><article><h3>Apple Music via Sonos</h3><p>Apple Music requires a Sonos system. Play Apple Music albums and playlists from Sonos Favorites on a Sonos speaker or group. Melody currently has no direct HomePod or AirPlay output.</p></article></div>
  </section><?php else: ?><section class="hero">
    <div class="hero-copy">
      <p class="eyebrow"><span></span> Personal Music Terminal · Stable 1.1.2</p>
      <h1>Musik zuhause.<br><em>Handy in der Tasche.</em></h1>
      <p class="lead">Spotify hören, Sonos-Räume steuern und Apple-Music-Favoriten starten. Alles direkt an einem festen Touchscreen.</p>
      <p class="lead"><strong>Für Spotify auf Melody brauchst du Spotify Premium und ein Spotify-Connect-Gerät.</strong></p>
      <div class="actions">
        <a class="button primary" href="/funktionsweise/">So spielt Melody <span aria-hidden="true">→</span></a>
        <a class="button quiet" href="/hardware/">Hardware ansehen</a>
        <a class="button quiet" href="/einrichtung/#installieren">Melody installieren</a>
      </div>
      <div class="project-links">
        <a class="button quiet" href="https://discord.gg/UjgdPyudkA">Zum Melody-Discord</a>
        <a class="button quiet" href="https://github.com/marcofleig/melody-public">Projekt auf GitHub</a>
      </div>
    </div>
    <figure class="device-photo">
    <img src="/melody-1.0.0.jpg" width="720" height="1280" alt="Das Melody-Terminal mit geöffnetem Wiedergabebildschirm in seinem schwarzen Gehäuse">
  </figure>
  </section>
  <section class="principles" aria-labelledby="playback-title-de">
    <div class="section-heading">
      <h2 id="playback-title-de">Deine Musik, dort wo du sie hörst.</h2>
      <p>Wähle, was läuft und in welchem Raum. Melody ist mein persönlicher DIY-Controller für die Lautsprecher zuhause.</p>
    </div>
    <div class="card-grid"><article><h3>Spotify</h3><p>Suche nach Titeln, Alben, Künstlern, Playlists und Podcasts. Tippe auf einen Künstler, um seine Alben zu sehen. Für Spotify auf Melody brauchst du Spotify Premium und ein vorhandenes Spotify-Connect-Gerät, zum Beispiel Sonos Era 100, Bose Portable Home Speaker, Denon Home 350 oder WiiM Pro Plus.</p><a class="source-link" href="https://connect.spotify.com/" rel="noopener noreferrer">Gerät bei Spotify Connect nachschlagen <span aria-hidden="true">↗</span></a></article><article><h3>Sonos im Heimnetz</h3><p>Wähle unter «Gerät» einen Sonos-Lautsprecher oder eine Gruppe. Melody zeigt den laufenden Titel und steuert Wiedergabe und Lautstärke.</p></article><article><h3>Apple Music über Sonos</h3><p>Für Apple Music brauchst du ein Sonos-System. Spiele Apple-Music-Alben und Playlists aus deinen Sonos-Favoriten auf einem Sonos-Lautsprecher oder einer Gruppe ab. HomePod und AirPlay-Ausgabe werden derzeit von Melody nicht unterstützt.</p></article></div>
  </section><?php endif; ?></main>
    <footer class="site-footer">
      <?php if ($lang === 'en'): ?><div><a class="brand footer-brand" href="/?lang=en">Marco’s <strong>Melody</strong></a><p>Personal Music Terminal</p></div><div class="footer-links"><a href="/updates/?lang=en">Updates</a><a href="/hilfe/?lang=en">Help</a><a href="/datenschutz/?lang=en">Privacy</a><a href="/hinweise/?lang=en">Project &amp; service notices</a></div><?php else: ?><div><a class="brand footer-brand" href="/">Marco’s <strong>Melody</strong></a><p>Personal Music Terminal</p></div><div class="footer-links"><a href="/updates/">Updates</a><a href="/hilfe/">Hilfe</a><a href="/datenschutz/">Datenschutz</a><a href="/hinweise/">Projekt- &amp; Diensthinweise</a></div><?php endif; ?>
      <p class="legal"><?php if ($lang === 'en'): ?>Marco’s Melody is an independent personal DIY project.<?php else: ?>Marco’s Melody ist ein unabhängiges, persönliches DIY-Projekt.<?php endif; ?></p>
    </footer>
  </body>
</html>