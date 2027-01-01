<?php
require dirname(__DIR__) . '/includes/config.php';
$page_meta = [
  'de' => ['title' => 'Melody Stable 1.1.2 | Marco’s Melody', 'description' => 'Die öffentliche Firmware für das kapazitive Guition JC4827W543. Die Spotify-Einrichtung läuft in Chrome oder Edge über die Melody-Website.'],
  'en' => ['title' => 'Melody Stable 1.1.2 | Marco’s Melody', 'description' => 'The public firmware for the capacitive Guition JC4827W543. Spotify setup runs on the Melody website in Chrome or Edge.']
];
$meta = $page_meta[$lang];
$page_path = '/updates/';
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
    <link rel="alternate" hreflang="de" href="https://melody.fleig.net/updates/">
    <link rel="alternate" hreflang="en" href="https://melody.fleig.net/updates/?lang=en">
    <link rel="alternate" hreflang="x-default" href="https://melody.fleig.net/updates/">
    <link rel="icon" href="/favicon.svg" type="image/svg+xml">
    <link rel="stylesheet" href="/styles.css">
  </head>
  <body>
    <a class="skip-link" href="#inhalt"><?php if ($lang === 'en'): ?>Skip to content<?php else: ?>Zum Inhalt springen<?php endif; ?></a>
    <header class="site-header"><?php if ($lang === 'en'): ?><a class="brand" href="/?lang=en" aria-label="Marco’s Melody – Home"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span><span>Marco’s <strong>Melody</strong></span></a><div class="header-actions"><nav class="desktop-nav" aria-label="Main navigation"><a href="/projektidee/?lang=en">Project idea</a><a href="/funktionsweise/?lang=en">Playback</a><a href="/hardware/?lang=en">Hardware</a><a href="/einrichtung/?lang=en">Setup</a></nav><div class="language-switcher" aria-label="Language / Sprache">
    <a href="/updates/?lang=de" lang="de"<?= $lang === 'de' ? ' aria-current="true"' : '' ?>>DE</a>
    <span aria-hidden="true">/</span>
    <a href="/updates/?lang=en" lang="en"<?= $lang === 'en' ? ' aria-current="true"' : '' ?>>EN</a>
  </div><details class="menu"><summary>Menu</summary><nav aria-label="Main navigation"><a href="/projektidee/?lang=en">Project idea</a><a href="/funktionsweise/?lang=en">Playback</a><a href="/hardware/?lang=en">Hardware</a><a href="/einrichtung/?lang=en">Setup</a></nav></details></div><?php else: ?><a class="brand" href="/" aria-label="Marco’s Melody – Startseite"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span><span>Marco’s <strong>Melody</strong></span></a><div class="header-actions"><nav class="desktop-nav" aria-label="Hauptnavigation"><a href="/projektidee/">Projektidee</a><a href="/funktionsweise/">Wiedergabe</a><a href="/hardware/">Hardware</a><a href="/einrichtung/">Einrichtung</a></nav><div class="language-switcher" aria-label="Language / Sprache">
    <a href="/updates/?lang=de" lang="de"<?= $lang === 'de' ? ' aria-current="true"' : '' ?>>DE</a>
    <span aria-hidden="true">/</span>
    <a href="/updates/?lang=en" lang="en"<?= $lang === 'en' ? ' aria-current="true"' : '' ?>>EN</a>
  </div><details class="menu"><summary>Menü</summary><nav aria-label="Hauptnavigation"><a href="/projektidee/">Projektidee</a><a href="/funktionsweise/">Wiedergabe</a><a href="/hardware/">Hardware</a><a href="/einrichtung/">Einrichtung</a></nav></details></div><?php endif; ?></header>
    <main id="inhalt"><?php if ($lang === 'en'): ?><section class="page-hero"><p class="eyebrow"><span></span> Updates</p><h1>Melody Stable 1.1.2</h1><p class="lead">The public firmware for the capacitive Guition JC4827W543. Spotify setup runs on the Melody website in Chrome or Edge.</p></section><section class="content-grid"><article><h2>Firmware and installation</h2><p>For a new board, use the browser flasher or USB package. On a configured Melody, use Setup → Wi-Fi update to find new firmware. The update channel is shown in the top right.</p><a class="source-link" href="https://updates.fleig.net/melody/stable/" rel="noopener noreferrer">Stable downloads <span aria-hidden="true">↗</span></a></article></section><section class="next-link"><p>Continue</p><a href="/hilfe/?lang=en">Help and troubleshooting <span aria-hidden="true">→</span></a></section><?php else: ?><section class="page-hero"><p class="eyebrow"><span></span> Updates</p><h1>Melody Stable 1.1.2</h1><p class="lead">Die öffentliche Firmware für das kapazitive Guition JC4827W543. Die Spotify-Einrichtung läuft in Chrome oder Edge über die Melody-Website.</p></section><section class="content-grid"><article><h2>Firmware und Installation</h2><p>Für ein neues Board nutze den Browser-Flasher oder das USB-Paket. Auf einem eingerichteten Melody findest du neue Versionen unter Setup → WLAN-Update. Oben rechts steht der Update-Kanal.</p><a class="source-link" href="https://updates.fleig.net/melody/stable/" rel="noopener noreferrer">Stable-Downloads <span aria-hidden="true">↗</span></a></article></section><section class="next-link"><p>Weiterlesen</p><a href="/hilfe/">Hilfe und Fehlerbehebung <span aria-hidden="true">→</span></a></section><?php endif; ?></main>
    <footer class="site-footer">
      <?php if ($lang === 'en'): ?><div><a class="brand footer-brand" href="/?lang=en">Marco’s <strong>Melody</strong></a><p>Personal Music Terminal</p></div><div class="footer-links"><a href="/updates/?lang=en">Updates</a><a href="/hilfe/?lang=en">Help</a><a href="/datenschutz/?lang=en">Privacy</a><a href="/hinweise/?lang=en">Project &amp; service notices</a></div><?php else: ?><div><a class="brand footer-brand" href="/">Marco’s <strong>Melody</strong></a><p>Personal Music Terminal</p></div><div class="footer-links"><a href="/updates/">Updates</a><a href="/hilfe/">Hilfe</a><a href="/datenschutz/">Datenschutz</a><a href="/hinweise/">Projekt- &amp; Diensthinweise</a></div><?php endif; ?>
      <p class="legal"><?php if ($lang === 'en'): ?>Marco’s Melody is an independent personal DIY project.<?php else: ?>Marco’s Melody ist ein unabhängiges, persönliches DIY-Projekt.<?php endif; ?></p>
    </footer>
  </body>
</html>