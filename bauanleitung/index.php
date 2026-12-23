<?php
require dirname(__DIR__) . '/includes/config.php';
$page_meta = [
  'de' => ['title' => 'Die Bauanleitung ist noch nicht freigegeben. | Marco’s Melody', 'description' => 'Eine bebilderte Schritt-für-Schritt-Anleitung entsteht erst aus einem vollständig geprüften Referenzaufbau.'],
  'en' => ['title' => 'The build guide has not been released yet. | Marco’s Melody', 'description' => 'An illustrated step-by-step guide will be created from a fully verified reference build.']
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
    <header class="site-header"><?php if ($lang === 'en'): ?><a class="brand" href="/?lang=en" aria-label="Marco’s Melody – Home"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span><span>Marco’s <strong>Melody</strong></span></a><div class="header-actions"><nav class="desktop-nav" aria-label="Main navigation"><a href="/projektidee/?lang=en">Project idea</a><a href="/funktionsweise/?lang=en">How it works</a><a href="/entwicklung/?lang=en">Development</a><a href="/hardware/?lang=en">Hardware</a><a href="/bauanleitung/?lang=en" aria-current="page">Build guide</a><a href="/einrichtung/?lang=en">Setup</a><a href="/updates/?lang=en">Updates</a><a href="/hilfe/?lang=en">Help</a></nav><div class="language-switcher" aria-label="Language / Sprache">
    <a href="/bauanleitung/?lang=de" lang="de"<?= $lang === 'de' ? ' aria-current="true"' : '' ?>>DE</a>
    <span aria-hidden="true">/</span>
    <a href="/bauanleitung/?lang=en" lang="en"<?= $lang === 'en' ? ' aria-current="true"' : '' ?>>EN</a>
  </div><details class="menu"><summary>Menu</summary><nav aria-label="Main navigation"><a href="/projektidee/?lang=en">Project idea</a><a href="/funktionsweise/?lang=en">How it works</a><a href="/entwicklung/?lang=en">Development</a><a href="/hardware/?lang=en">Hardware</a><a href="/bauanleitung/?lang=en" aria-current="page">Build guide</a><a href="/einrichtung/?lang=en">Setup</a><a href="/updates/?lang=en">Updates</a><a href="/hilfe/?lang=en">Help</a></nav></details></div><?php else: ?><a class="brand" href="/" aria-label="Marco’s Melody – Startseite"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span><span>Marco’s <strong>Melody</strong></span></a><div class="header-actions"><nav class="desktop-nav" aria-label="Hauptnavigation"><a href="/projektidee/">Projektidee</a><a href="/funktionsweise/">Funktionsweise</a><a href="/entwicklung/">Entwicklungsstand</a><a href="/hardware/">Hardware</a><a href="/bauanleitung/" aria-current="page">Bauanleitung</a><a href="/einrichtung/">Einrichtung</a><a href="/updates/">Updates</a><a href="/hilfe/">Hilfe</a></nav><div class="language-switcher" aria-label="Language / Sprache">
    <a href="/bauanleitung/?lang=de" lang="de"<?= $lang === 'de' ? ' aria-current="true"' : '' ?>>DE</a>
    <span aria-hidden="true">/</span>
    <a href="/bauanleitung/?lang=en" lang="en"<?= $lang === 'en' ? ' aria-current="true"' : '' ?>>EN</a>
  </div><details class="menu"><summary>Menü</summary><nav aria-label="Hauptnavigation"><a href="/projektidee/">Projektidee</a><a href="/funktionsweise/">Funktionsweise</a><a href="/entwicklung/">Entwicklungsstand</a><a href="/hardware/">Hardware</a><a href="/bauanleitung/" aria-current="page">Bauanleitung</a><a href="/einrichtung/">Einrichtung</a><a href="/updates/">Updates</a><a href="/hilfe/">Hilfe</a></nav></details></div><?php endif; ?></header>
    <main id="inhalt"><?php if ($lang === 'en'): ?><section class="page-hero"><p class="eyebrow"><span></span> Build guide</p><h1>The build guide has not been released yet.</h1><p class="lead">An illustrated step-by-step guide will be created from a fully verified reference build.</p><div class="development-note"><strong>Development status</strong><span>This page will be completed alongside verified hardware progress.</span></div></section><section class="content-grid sections-3"><article><span>01</span><h2>Planned scope</h2><p>Assembly, enclosure, power supply, initial checks and safe commissioning.</p></article><article><span>02</span><h2>Prerequisite</h2><p>Every step must be repeatable on the identical build. Placeholders are not presented as finished instructions.</p></article><article><span>03</span><h2>Safety</h2><p>Work on mains voltage is not part of the DIY build. A suitable, ready-made low-voltage power supply is used.</p></article></section><section class="next-link"><p>Continue</p><a href="/einrichtung/?lang=en">View the planned setup <span aria-hidden="true">→</span></a></section><?php else: ?><section class="page-hero"><p class="eyebrow"><span></span> Bauanleitung</p><h1>Die Bauanleitung ist noch nicht freigegeben.</h1><p class="lead">Eine bebilderte Schritt-für-Schritt-Anleitung entsteht erst aus einem vollständig geprüften Referenzaufbau.</p><div class="development-note"><strong>Entwicklungsstand</strong><span>Inhalte dieser Seite werden mit dem verifizierten Hardwarestand ergänzt.</span></div></section><section class="content-grid sections-3"><article><span>01</span><h2>Geplanter Umfang</h2><p>Montage, Gehäuse, Stromversorgung, Erstprüfung und sichere Inbetriebnahme.</p></article><article><span>02</span><h2>Voraussetzung</h2><p>Alle Schritte müssen am identischen Aufbau wiederholbar sein. Platzhalter werden nicht als fertige Anweisungen ausgegeben.</p></article><article><span>03</span><h2>Sicherheit</h2><p>Arbeiten mit Netzspannung sind nicht Teil des DIY-Aufbaus. Verwendet wird eine geeignete, fertige Kleinspannungsversorgung.</p></article></section><section class="next-link"><p>Weiterlesen</p><a href="/einrichtung/">Geplante Einrichtung ansehen <span aria-hidden="true">→</span></a></section><?php endif; ?></main>
    <footer class="site-footer">
      <?php if ($lang === 'en'): ?><div><a class="brand footer-brand" href="/?lang=en">Marco’s <strong>Melody</strong></a><p>Personal Music Terminal</p></div><div class="footer-links"><a href="/datenschutz/?lang=en">Privacy</a><a href="/hinweise/?lang=en">Project &amp; service notices</a></div><?php else: ?><div><a class="brand footer-brand" href="/">Marco’s <strong>Melody</strong></a><p>Personal Music Terminal</p></div><div class="footer-links"><a href="/datenschutz/">Datenschutz</a><a href="/hinweise/">Projekt- &amp; Diensthinweise</a></div><?php endif; ?>
      <p class="legal">Marco’s Melody is an independent personal DIY project. It is not affiliated with or endorsed by Spotify, Sonos or other music services.</p>
    </footer>
  </body>
</html>