<?php
require dirname(__DIR__) . '/includes/config.php';
$page_meta = [
  'de' => ['title' => 'So ist Melody aufgebaut. | Marco’s Melody', 'description' => 'Ein Displayboard im Hochformat, eine 5-V-Versorgung und WLAN bilden das Terminal. Die Musik läuft über den gewählten Lautsprecher.'],
  'en' => ['title' => 'How Melody is put together. | Marco’s Melody', 'description' => 'A portrait display board, a 5 V supply and Wi-Fi make up the terminal. Music plays through the selected speaker.']
];
$meta = $page_meta[$lang];
$page_path = '/bauanleitung/';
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
    <link rel="alternate" hreflang="de" href="https://melody.fleig.net/bauanleitung/">
    <link rel="alternate" hreflang="en" href="https://melody.fleig.net/bauanleitung/?lang=en">
    <link rel="alternate" hreflang="x-default" href="https://melody.fleig.net/bauanleitung/">
    <link rel="icon" href="/favicon.svg" type="image/svg+xml">
    <link rel="stylesheet" href="/styles.css">
  </head>
  <body>
    <a class="skip-link" href="#inhalt"><?php if ($lang === 'en'): ?>Skip to content<?php else: ?>Zum Inhalt springen<?php endif; ?></a>
    <header class="site-header"><?php if ($lang === 'en'): ?><a class="brand" href="/?lang=en" aria-label="Marco’s Melody – Home"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span><span>Marco’s <strong>Melody</strong></span></a><div class="header-actions"><nav class="desktop-nav" aria-label="Main navigation"><a href="/projektidee/?lang=en">Project idea</a><a href="/funktionsweise/?lang=en">Playback</a><a href="/hardware/?lang=en">Hardware</a><a href="/einrichtung/?lang=en">Setup</a></nav><div class="language-switcher" aria-label="Language / Sprache">
    <a href="/bauanleitung/?lang=de" lang="de"<?= $lang === 'de' ? ' aria-current="true"' : '' ?>>DE</a>
    <span aria-hidden="true">/</span>
    <a href="/bauanleitung/?lang=en" lang="en"<?= $lang === 'en' ? ' aria-current="true"' : '' ?>>EN</a>
  </div><details class="menu"><summary>Menu</summary><nav aria-label="Main navigation"><a href="/projektidee/?lang=en">Project idea</a><a href="/funktionsweise/?lang=en">Playback</a><a href="/hardware/?lang=en">Hardware</a><a href="/einrichtung/?lang=en">Setup</a></nav></details></div><?php else: ?><a class="brand" href="/" aria-label="Marco’s Melody – Startseite"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span><span>Marco’s <strong>Melody</strong></span></a><div class="header-actions"><nav class="desktop-nav" aria-label="Hauptnavigation"><a href="/projektidee/">Projektidee</a><a href="/funktionsweise/">Wiedergabe</a><a href="/hardware/">Hardware</a><a href="/einrichtung/">Einrichtung</a></nav><div class="language-switcher" aria-label="Language / Sprache">
    <a href="/bauanleitung/?lang=de" lang="de"<?= $lang === 'de' ? ' aria-current="true"' : '' ?>>DE</a>
    <span aria-hidden="true">/</span>
    <a href="/bauanleitung/?lang=en" lang="en"<?= $lang === 'en' ? ' aria-current="true"' : '' ?>>EN</a>
  </div><details class="menu"><summary>Menü</summary><nav aria-label="Hauptnavigation"><a href="/projektidee/">Projektidee</a><a href="/funktionsweise/">Wiedergabe</a><a href="/hardware/">Hardware</a><a href="/einrichtung/">Einrichtung</a></nav></details></div><?php endif; ?></header>
    <main id="inhalt"><?php if ($lang === 'en'): ?><section class="page-hero"><p class="eyebrow"><span></span> DIY build</p><h1>How Melody is put together.</h1><p class="lead">A portrait display board, a 5 V supply and Wi-Fi make up the terminal. Music plays through the selected speaker.</p></section><section class="content-grid"><article><h2>Choose the board</h2><p>The build uses the capacitive version of the Guition JC4827W543. The model number alone does not identify the touch variant.</p></article><article><h2>Firmware</h2><p>The Stable bundle includes the firmware, installation instructions and USB setup tools.</p><a class="source-link" href="https://updates.fleig.net/melody/stable/" rel="noopener noreferrer">Stable downloads <span aria-hidden="true">↗</span></a></article><article><h2>Questions about the build?</h2><p>Say hello in #hallo on the Melody Discord. Once approved, you can ask your question in #fragen.</p><a class="source-link" href="https://discord.gg/UjgdPyudkA" rel="noopener noreferrer">Join the Melody Discord <span aria-hidden="true">↗</span></a></article></section><section class="next-link"><p>Continue</p><a href="/einrichtung/?lang=en">See how setup works <span aria-hidden="true">→</span></a></section><?php else: ?><section class="page-hero"><p class="eyebrow"><span></span> Selbstbau</p><h1>So ist Melody aufgebaut.</h1><p class="lead">Ein Displayboard im Hochformat, eine 5-V-Versorgung und WLAN bilden das Terminal. Die Musik läuft über den gewählten Lautsprecher.</p></section><section class="content-grid"><article><h2>Board auswählen</h2><p>Achte beim Guition JC4827W543 auf die kapazitive Touchvariante.</p></article><article><h2>Firmware</h2><p>Das Stable-Paket enthält die Firmware, die Installationsanleitung und die Werkzeuge für die USB-Einrichtung.</p><a class="source-link" href="https://updates.fleig.net/melody/stable/" rel="noopener noreferrer">Stable-Downloads <span aria-hidden="true">↗</span></a></article><article><h2>Fragen zum Zusammenbau?</h2><p>Sag im Melody-Discord in #hallo kurz Hallo. Nach der Freigabe kannst du deine Frage in #fragen stellen.</p><a class="source-link" href="https://discord.gg/UjgdPyudkA" rel="noopener noreferrer">Zum Melody-Discord <span aria-hidden="true">↗</span></a></article></section><section class="next-link"><p>Weiterlesen</p><a href="/einrichtung/">Einrichtung ansehen <span aria-hidden="true">→</span></a></section><?php endif; ?></main>
    <footer class="site-footer">
      <?php if ($lang === 'en'): ?><div><a class="brand footer-brand" href="/?lang=en">Marco’s <strong>Melody</strong></a><p>Personal Music Terminal</p></div><div class="footer-links"><a href="/updates/?lang=en">Updates</a><a href="/hilfe/?lang=en">Help</a><a href="/datenschutz/?lang=en">Privacy</a><a href="/hinweise/?lang=en">Project &amp; service notices</a></div><?php else: ?><div><a class="brand footer-brand" href="/">Marco’s <strong>Melody</strong></a><p>Personal Music Terminal</p></div><div class="footer-links"><a href="/updates/">Updates</a><a href="/hilfe/">Hilfe</a><a href="/datenschutz/">Datenschutz</a><a href="/hinweise/">Projekt- &amp; Diensthinweise</a></div><?php endif; ?>
      <p class="legal"><?php if ($lang === 'en'): ?>Marco’s Melody is an independent personal DIY project.<?php else: ?>Marco’s Melody ist ein unabhängiges, persönliches DIY-Projekt.<?php endif; ?></p>
    </footer>
  </body>
</html>