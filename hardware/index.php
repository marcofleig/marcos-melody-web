<?php
require dirname(__DIR__) . '/includes/config.php';
$page_meta = [
  'de' => ['title' => '4,3 Zoll für deine Musik. | Marco’s Melody', 'description' => 'Die Basis ist das Guition JC4827W543 mit ESP32-S3-N4R8 und kapazitivem Touch.'],
  'en' => ['title' => 'A 4.3-inch screen for your music. | Marco’s Melody', 'description' => 'Melody is based on the capacitive-touch Guition JC4827W543 with an ESP32-S3-N4R8.']
];
$meta = $page_meta[$lang];
$page_path = '/hardware/';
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
    <link rel="alternate" hreflang="de" href="https://melody.fleig.net/hardware/">
    <link rel="alternate" hreflang="en" href="https://melody.fleig.net/hardware/?lang=en">
    <link rel="alternate" hreflang="x-default" href="https://melody.fleig.net/hardware/">
    <link rel="icon" href="/favicon.svg" type="image/svg+xml">
    <link rel="stylesheet" href="/styles.css">
  </head>
  <body>
    <a class="skip-link" href="#inhalt"><?php if ($lang === 'en'): ?>Skip to content<?php else: ?>Zum Inhalt springen<?php endif; ?></a>
    <header class="site-header"><?php if ($lang === 'en'): ?><a class="brand" href="/?lang=en" aria-label="Marco’s Melody – Home"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span><span>Marco’s <strong>Melody</strong></span></a><div class="header-actions"><nav class="desktop-nav" aria-label="Main navigation"><a href="/projektidee/?lang=en">Project idea</a><a href="/funktionsweise/?lang=en">Playback</a><a href="/hardware/?lang=en" aria-current="page">Hardware</a><a href="/einrichtung/?lang=en">Setup</a></nav><div class="language-switcher" aria-label="Language / Sprache">
    <a href="/hardware/?lang=de" lang="de"<?= $lang === 'de' ? ' aria-current="true"' : '' ?>>DE</a>
    <span aria-hidden="true">/</span>
    <a href="/hardware/?lang=en" lang="en"<?= $lang === 'en' ? ' aria-current="true"' : '' ?>>EN</a>
  </div><details class="menu"><summary>Menu</summary><nav aria-label="Main navigation"><a href="/projektidee/?lang=en">Project idea</a><a href="/funktionsweise/?lang=en">Playback</a><a href="/hardware/?lang=en" aria-current="page">Hardware</a><a href="/einrichtung/?lang=en">Setup</a></nav></details></div><?php else: ?><a class="brand" href="/" aria-label="Marco’s Melody – Startseite"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span><span>Marco’s <strong>Melody</strong></span></a><div class="header-actions"><nav class="desktop-nav" aria-label="Hauptnavigation"><a href="/projektidee/">Projektidee</a><a href="/funktionsweise/">Wiedergabe</a><a href="/hardware/" aria-current="page">Hardware</a><a href="/einrichtung/">Einrichtung</a></nav><div class="language-switcher" aria-label="Language / Sprache">
    <a href="/hardware/?lang=de" lang="de"<?= $lang === 'de' ? ' aria-current="true"' : '' ?>>DE</a>
    <span aria-hidden="true">/</span>
    <a href="/hardware/?lang=en" lang="en"<?= $lang === 'en' ? ' aria-current="true"' : '' ?>>EN</a>
  </div><details class="menu"><summary>Menü</summary><nav aria-label="Hauptnavigation"><a href="/projektidee/">Projektidee</a><a href="/funktionsweise/">Wiedergabe</a><a href="/hardware/" aria-current="page">Hardware</a><a href="/einrichtung/">Einrichtung</a></nav></details></div><?php endif; ?></header>
    <main id="inhalt"><?php if ($lang === 'en'): ?><section class="page-hero"><p class="eyebrow"><span></span> Hardware</p><h1>A 4.3-inch screen for your music.</h1><p class="lead">Melody is based on the capacitive-touch Guition JC4827W543 with an ESP32-S3-N4R8.</p></section><section class="content-grid"><article><h2>Display</h2><p>The IPS panel sits in portrait orientation. Melody uses 272 × 480 pixels with a GT911 touch controller.</p></article><article><h2>Board</h2><p>The Guition JC4827W543 with ESP32-S3-N4R8 has 4 MB of flash, 8 MB of PSRAM and built-in Wi-Fi. It uses a 5 V supply.</p></article><article><h2>3D-printed enclosure</h2><p>My Melody uses Fabio Rossato’s Halo F1 enclosure. Thanks, Fabio, for the thoughtful design! The two pieces snap together easily. You can use another enclosure as long as it holds the JC4827W543 securely in portrait orientation and leaves the USB port accessible.</p><a class="source-link" href="https://makerworld.com/de/models/2492192-halo-f1-your-f1-desktop-companion#profileId-2806113" rel="noopener noreferrer">View Halo F1 on MakerWorld <span aria-hidden="true">↗</span></a><a class="source-link" href="https://halof1.com/suggestions" rel="noopener noreferrer">Halo F1 ideas and suggestions <span aria-hidden="true">↗</span></a></article><article><h2>Manufacturer specifications</h2><p>The datasheet lists the connectors and touch variants.</p><a class="source-link" href="https://www.guition.com/icms/upload/fb081940d6fc11f09850077a33e1404f/FTPData/UEditor/file/2026121/1768961095791/JC4827W543%20Specifications-EN.pdf" rel="noopener noreferrer">Open the datasheet <span aria-hidden="true">↗</span></a></article></section><section class="next-link"><p>Continue</p><a href="/bauanleitung/?lang=en">See the build <span aria-hidden="true">→</span></a></section><?php else: ?><section class="page-hero"><p class="eyebrow"><span></span> Hardware</p><h1>4,3 Zoll für deine Musik.</h1><p class="lead">Die Basis ist das Guition JC4827W543 mit ESP32-S3-N4R8 und kapazitivem Touch.</p></section><section class="content-grid"><article><h2>Display</h2><p>Das IPS-Panel sitzt hochkant. Melody nutzt 272 × 480 Pixel, der Touchcontroller ist ein GT911.</p></article><article><h2>Board</h2><p>Das Guition JC4827W543 mit ESP32-S3-N4R8 hat 4 MB Flash, 8 MB PSRAM und WLAN. Es wird mit 5 V versorgt.</p></article><article><h2>Gehäuse aus dem 3D-Drucker</h2><p>Mein Melody steckt im Halo-F1-Gehäuse von Fabio Rossato. Danke, Fabio, für das durchdachte Design! Die beiden Teile lassen sich einfach zusammenstecken. Du kannst auch ein anderes Gehäuse verwenden, wenn das JC4827W543 im Hochformat sicher sitzt und der USB-Anschluss zugänglich bleibt.</p><a class="source-link" href="https://makerworld.com/de/models/2492192-halo-f1-your-f1-desktop-companion#profileId-2806113" rel="noopener noreferrer">Halo F1 auf MakerWorld ansehen <span aria-hidden="true">↗</span></a><a class="source-link" href="https://halof1.com/suggestions" rel="noopener noreferrer">Ideen und Vorschläge für Halo F1 <span aria-hidden="true">↗</span></a></article><article><h2>Herstellerdaten</h2><p>Das Datenblatt zeigt die Anschlüsse und die verfügbaren Touchvarianten.</p><a class="source-link" href="https://www.guition.com/icms/upload/fb081940d6fc11f09850077a33e1404f/FTPData/UEditor/file/2026121/1768961095791/JC4827W543%20Specifications-EN.pdf" rel="noopener noreferrer">Datenblatt öffnen <span aria-hidden="true">↗</span></a></article></section><section class="next-link"><p>Weiterlesen</p><a href="/bauanleitung/">Zum Aufbau <span aria-hidden="true">→</span></a></section><?php endif; ?></main>
    <footer class="site-footer">
      <?php if ($lang === 'en'): ?><div><a class="brand footer-brand" href="/?lang=en">Marco’s <strong>Melody</strong></a><p>Personal Music Terminal</p></div><div class="footer-links"><a href="/updates/?lang=en">Updates</a><a href="/hilfe/?lang=en">Help</a><a href="/datenschutz/?lang=en">Privacy</a><a href="/hinweise/?lang=en">Project &amp; service notices</a></div><?php else: ?><div><a class="brand footer-brand" href="/">Marco’s <strong>Melody</strong></a><p>Personal Music Terminal</p></div><div class="footer-links"><a href="/updates/">Updates</a><a href="/hilfe/">Hilfe</a><a href="/datenschutz/">Datenschutz</a><a href="/hinweise/">Projekt- &amp; Diensthinweise</a></div><?php endif; ?>
      <p class="legal"><?php if ($lang === 'en'): ?>Marco’s Melody is an independent personal DIY project.<?php else: ?>Marco’s Melody ist ein unabhängiges, persönliches DIY-Projekt.<?php endif; ?></p>
    </footer>
  </body>
</html>