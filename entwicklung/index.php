<?php
require dirname(__DIR__) . '/includes/config.php';
$page_meta = [
  'de' => ['title' => 'Melody ist fertig und läuft zuhause. | Marco’s Melody', 'description' => 'Spotify, Sonos und Apple Music über Sonos lassen sich im Alltag direkt am Touchscreen bedienen. Das Handy kann nach der Einrichtung in der Tasche bleiben.'],
  'en' => ['title' => 'Melody is finished and running at home. | Marco’s Melody', 'description' => 'Spotify, Sonos and Apple Music via Sonos are ready to use from the touchscreen. Once setup is complete, your phone can stay in your pocket.']
];
$meta = $page_meta[$lang];
$page_path = '/entwicklung/';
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
    <link rel="alternate" hreflang="de" href="https://melody.fleig.net/entwicklung/">
    <link rel="alternate" hreflang="en" href="https://melody.fleig.net/entwicklung/?lang=en">
    <link rel="alternate" hreflang="x-default" href="https://melody.fleig.net/entwicklung/">
    <link rel="icon" href="/favicon.svg" type="image/svg+xml">
    <link rel="stylesheet" href="/styles.css">
  </head>
  <body>
    <a class="skip-link" href="#inhalt"><?php if ($lang === 'en'): ?>Skip to content<?php else: ?>Zum Inhalt springen<?php endif; ?></a>
    <header class="site-header"><?php if ($lang === 'en'): ?><a class="brand" href="/?lang=en" aria-label="Marco’s Melody – Home"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span><span>Marco’s <strong>Melody</strong></span></a><div class="header-actions"><nav class="desktop-nav" aria-label="Main navigation"><a href="/projektidee/?lang=en">Project idea</a><a href="/funktionsweise/?lang=en">Playback</a><a href="/hardware/?lang=en">Hardware</a><a href="/einrichtung/?lang=en">Setup</a></nav><div class="language-switcher" aria-label="Language / Sprache">
    <a href="/entwicklung/?lang=de" lang="de"<?= $lang === 'de' ? ' aria-current="true"' : '' ?>>DE</a>
    <span aria-hidden="true">/</span>
    <a href="/entwicklung/?lang=en" lang="en"<?= $lang === 'en' ? ' aria-current="true"' : '' ?>>EN</a>
  </div><details class="menu"><summary>Menu</summary><nav aria-label="Main navigation"><a href="/projektidee/?lang=en">Project idea</a><a href="/funktionsweise/?lang=en">Playback</a><a href="/hardware/?lang=en">Hardware</a><a href="/einrichtung/?lang=en">Setup</a></nav></details></div><?php else: ?><a class="brand" href="/" aria-label="Marco’s Melody – Startseite"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span><span>Marco’s <strong>Melody</strong></span></a><div class="header-actions"><nav class="desktop-nav" aria-label="Hauptnavigation"><a href="/projektidee/">Projektidee</a><a href="/funktionsweise/">Wiedergabe</a><a href="/hardware/">Hardware</a><a href="/einrichtung/">Einrichtung</a></nav><div class="language-switcher" aria-label="Language / Sprache">
    <a href="/entwicklung/?lang=de" lang="de"<?= $lang === 'de' ? ' aria-current="true"' : '' ?>>DE</a>
    <span aria-hidden="true">/</span>
    <a href="/entwicklung/?lang=en" lang="en"<?= $lang === 'en' ? ' aria-current="true"' : '' ?>>EN</a>
  </div><details class="menu"><summary>Menü</summary><nav aria-label="Hauptnavigation"><a href="/projektidee/">Projektidee</a><a href="/funktionsweise/">Wiedergabe</a><a href="/hardware/">Hardware</a><a href="/einrichtung/">Einrichtung</a></nav></details></div><?php endif; ?></header>
    <main id="inhalt"><?php if ($lang === 'en'): ?><section class="page-hero"><p class="eyebrow"><span></span> Project status</p><h1>Melody is finished and running at home.</h1><p class="lead">Spotify, Sonos and Apple Music via Sonos are ready to use from the touchscreen. Once setup is complete, your phone can stay in your pocket.</p></section><section class="content-grid"><article><h2>Everyday controls</h2><p>Start and pause music, skip tracks, adjust the volume and pick a playback room.</p></article><article><h2>Public project site</h2><p>Explore how Melody works, the hardware behind it and how setup works. The Stable firmware is available to download.</p></article></section><section class="next-link"><p>Continue</p><a href="/hardware/?lang=en">Explore the hardware <span aria-hidden="true">→</span></a></section><?php else: ?><section class="page-hero"><p class="eyebrow"><span></span> Projektstand</p><h1>Melody ist fertig und läuft zuhause.</h1><p class="lead">Spotify, Sonos und Apple Music über Sonos lassen sich im Alltag direkt am Touchscreen bedienen. Das Handy kann nach der Einrichtung in der Tasche bleiben.</p></section><section class="content-grid"><article><h2>Im Alltag</h2><p>Musik starten und pausieren, Titel wechseln, Lautstärke regeln und einen Wiedergaberaum wählen.</p></article><article><h2>Öffentliche Projektseite</h2><p>Hier findest du die Funktionsweise, die Hardware und den Ablauf der Einrichtung. Die Stable-Firmware ist öffentlich erhältlich.</p></article></section><section class="next-link"><p>Weiterlesen</p><a href="/hardware/">Hardware ansehen <span aria-hidden="true">→</span></a></section><?php endif; ?></main>
    <footer class="site-footer">
      <?php if ($lang === 'en'): ?><div><a class="brand footer-brand" href="/?lang=en">Marco’s <strong>Melody</strong></a><p>Personal Music Terminal</p></div><div class="footer-links"><a href="/updates/?lang=en">Updates</a><a href="/hilfe/?lang=en">Help</a><a href="/datenschutz/?lang=en">Privacy</a><a href="/hinweise/?lang=en">Project &amp; service notices</a></div><?php else: ?><div><a class="brand footer-brand" href="/">Marco’s <strong>Melody</strong></a><p>Personal Music Terminal</p></div><div class="footer-links"><a href="/updates/">Updates</a><a href="/hilfe/">Hilfe</a><a href="/datenschutz/">Datenschutz</a><a href="/hinweise/">Projekt- &amp; Diensthinweise</a></div><?php endif; ?>
      <p class="legal"><?php if ($lang === 'en'): ?>Marco’s Melody is an independent personal DIY project.<?php else: ?>Marco’s Melody ist ein unabhängiges, persönliches DIY-Projekt.<?php endif; ?></p>
    </footer>
  </body>
</html>