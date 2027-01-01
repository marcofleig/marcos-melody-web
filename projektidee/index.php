<?php
require dirname(__DIR__) . '/includes/config.php';
$page_meta = [
  'de' => ['title' => 'Musik zuhause. Das Handy bleibt in der Tasche. | Marco’s Melody', 'description' => 'Melody ist mein Musikterminal für zuhause. Ein fester Touchscreen, an dem ich Musik starte, den Raum wechsle oder kurz leiser drehe.'],
  'en' => ['title' => 'Music at home. Your phone stays in your pocket. | Marco’s Melody', 'description' => 'Melody is my dedicated music touchscreen at home. I use it to start music, switch rooms or turn the volume down.']
];
$meta = $page_meta[$lang];
$page_path = '/projektidee/';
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
    <link rel="alternate" hreflang="de" href="https://melody.fleig.net/projektidee/">
    <link rel="alternate" hreflang="en" href="https://melody.fleig.net/projektidee/?lang=en">
    <link rel="alternate" hreflang="x-default" href="https://melody.fleig.net/projektidee/">
    <link rel="icon" href="/favicon.svg" type="image/svg+xml">
    <link rel="stylesheet" href="/styles.css">
  </head>
  <body>
    <a class="skip-link" href="#inhalt"><?php if ($lang === 'en'): ?>Skip to content<?php else: ?>Zum Inhalt springen<?php endif; ?></a>
    <header class="site-header"><?php if ($lang === 'en'): ?><a class="brand" href="/?lang=en" aria-label="Marco’s Melody – Home"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span><span>Marco’s <strong>Melody</strong></span></a><div class="header-actions"><nav class="desktop-nav" aria-label="Main navigation"><a href="/projektidee/?lang=en" aria-current="page">Project idea</a><a href="/funktionsweise/?lang=en">Playback</a><a href="/hardware/?lang=en">Hardware</a><a href="/einrichtung/?lang=en">Setup</a></nav><div class="language-switcher" aria-label="Language / Sprache">
    <a href="/projektidee/?lang=de" lang="de"<?= $lang === 'de' ? ' aria-current="true"' : '' ?>>DE</a>
    <span aria-hidden="true">/</span>
    <a href="/projektidee/?lang=en" lang="en"<?= $lang === 'en' ? ' aria-current="true"' : '' ?>>EN</a>
  </div><details class="menu"><summary>Menu</summary><nav aria-label="Main navigation"><a href="/projektidee/?lang=en" aria-current="page">Project idea</a><a href="/funktionsweise/?lang=en">Playback</a><a href="/hardware/?lang=en">Hardware</a><a href="/einrichtung/?lang=en">Setup</a></nav></details></div><?php else: ?><a class="brand" href="/" aria-label="Marco’s Melody – Startseite"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span><span>Marco’s <strong>Melody</strong></span></a><div class="header-actions"><nav class="desktop-nav" aria-label="Hauptnavigation"><a href="/projektidee/" aria-current="page">Projektidee</a><a href="/funktionsweise/">Wiedergabe</a><a href="/hardware/">Hardware</a><a href="/einrichtung/">Einrichtung</a></nav><div class="language-switcher" aria-label="Language / Sprache">
    <a href="/projektidee/?lang=de" lang="de"<?= $lang === 'de' ? ' aria-current="true"' : '' ?>>DE</a>
    <span aria-hidden="true">/</span>
    <a href="/projektidee/?lang=en" lang="en"<?= $lang === 'en' ? ' aria-current="true"' : '' ?>>EN</a>
  </div><details class="menu"><summary>Menü</summary><nav aria-label="Hauptnavigation"><a href="/projektidee/" aria-current="page">Projektidee</a><a href="/funktionsweise/">Wiedergabe</a><a href="/hardware/">Hardware</a><a href="/einrichtung/">Einrichtung</a></nav></details></div><?php endif; ?></header>
    <main id="inhalt"><?php if ($lang === 'en'): ?><section class="page-hero"><p class="eyebrow"><span></span> Project idea</p><h1>Music at home. Your phone stays in your pocket.</h1><p class="lead">Melody is my dedicated music touchscreen at home. I use it to start music, switch rooms or turn the volume down.</p></section><section class="content-grid"><article><h2>One place for music</h2><p>The controls are designed for quick interactions. A glance tells you what’s playing. A tap pauses it.</p></article><article><h2>Built around the speakers you already have</h2><p>Melody controls compatible players over Wi-Fi. Your existing speakers play the music.</p></article></section><section class="next-link"><p>Continue</p><a href="/funktionsweise/?lang=en">How Melody works <span aria-hidden="true">→</span></a></section><?php else: ?><section class="page-hero"><p class="eyebrow"><span></span> Projektidee</p><h1>Musik zuhause. Das Handy bleibt in der Tasche.</h1><p class="lead">Melody ist mein Musikterminal für zuhause. Ein fester Touchscreen, an dem ich Musik starte, den Raum wechsle oder kurz leiser drehe.</p></section><section class="content-grid"><article><h2>Ein fester Platz für Musik</h2><p>Die Bedienung ist für kurze Handgriffe gedacht. Ein Blick zeigt, was läuft. Ein Tipp pausiert die Wiedergabe.</p></article><article><h2>Für die Anlage, die schon da ist</h2><p>Melody steuert kompatible Wiedergabegeräte über WLAN. Die Musik kommt aus den vorhandenen Lautsprechern.</p></article></section><section class="next-link"><p>Weiterlesen</p><a href="/funktionsweise/">So funktioniert Melody <span aria-hidden="true">→</span></a></section><?php endif; ?></main>
    <footer class="site-footer">
      <?php if ($lang === 'en'): ?><div><a class="brand footer-brand" href="/?lang=en">Marco’s <strong>Melody</strong></a><p>Personal Music Terminal</p></div><div class="footer-links"><a href="/updates/?lang=en">Updates</a><a href="/hilfe/?lang=en">Help</a><a href="/datenschutz/?lang=en">Privacy</a><a href="/hinweise/?lang=en">Project &amp; service notices</a></div><?php else: ?><div><a class="brand footer-brand" href="/">Marco’s <strong>Melody</strong></a><p>Personal Music Terminal</p></div><div class="footer-links"><a href="/updates/">Updates</a><a href="/hilfe/">Hilfe</a><a href="/datenschutz/">Datenschutz</a><a href="/hinweise/">Projekt- &amp; Diensthinweise</a></div><?php endif; ?>
      <p class="legal"><?php if ($lang === 'en'): ?>Marco’s Melody is an independent personal DIY project.<?php else: ?>Marco’s Melody ist ein unabhängiges, persönliches DIY-Projekt.<?php endif; ?></p>
    </footer>
  </body>
</html>