<?php
require dirname(__DIR__) . '/includes/config.php';
$page_meta = [
  'de' => ['title' => 'So wenig Daten wie möglich. | Marco’s Melody', 'description' => 'Die Website arbeitet ohne Tracking, Werbung, externe Schriftarten oder unnötige Drittanbieterressourcen.'],
  'en' => ['title' => 'As little data as possible. | Marco’s Melody', 'description' => 'The website uses no tracking, advertising, external fonts or unnecessary third-party resources.']
];
$meta = $page_meta[$lang];
$page_path = '/datenschutz/';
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
    <link rel="alternate" hreflang="de" href="https://melody.fleig.net/datenschutz/">
    <link rel="alternate" hreflang="en" href="https://melody.fleig.net/datenschutz/?lang=en">
    <link rel="alternate" hreflang="x-default" href="https://melody.fleig.net/datenschutz/">
    <link rel="icon" href="/favicon.svg" type="image/svg+xml">
    <link rel="stylesheet" href="/styles.css">
  </head>
  <body>
    <a class="skip-link" href="#inhalt"><?php if ($lang === 'en'): ?>Skip to content<?php else: ?>Zum Inhalt springen<?php endif; ?></a>
    <header class="site-header"><?php if ($lang === 'en'): ?><a class="brand" href="/?lang=en" aria-label="Marco’s Melody – Home"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span><span>Marco’s <strong>Melody</strong></span></a><div class="header-actions"><nav class="desktop-nav" aria-label="Main navigation"><a href="/projektidee/?lang=en">Project idea</a><a href="/funktionsweise/?lang=en">How it works</a><a href="/entwicklung/?lang=en">Development</a><a href="/hardware/?lang=en">Hardware</a><a href="/bauanleitung/?lang=en">Build guide</a><a href="/einrichtung/?lang=en">Setup</a><a href="/updates/?lang=en">Updates</a><a href="/hilfe/?lang=en">Help</a></nav><div class="language-switcher" aria-label="Language / Sprache">
    <a href="/datenschutz/?lang=de" lang="de"<?= $lang === 'de' ? ' aria-current="true"' : '' ?>>DE</a>
    <span aria-hidden="true">/</span>
    <a href="/datenschutz/?lang=en" lang="en"<?= $lang === 'en' ? ' aria-current="true"' : '' ?>>EN</a>
  </div><details class="menu"><summary>Menu</summary><nav aria-label="Main navigation"><a href="/projektidee/?lang=en">Project idea</a><a href="/funktionsweise/?lang=en">How it works</a><a href="/entwicklung/?lang=en">Development</a><a href="/hardware/?lang=en">Hardware</a><a href="/bauanleitung/?lang=en">Build guide</a><a href="/einrichtung/?lang=en">Setup</a><a href="/updates/?lang=en">Updates</a><a href="/hilfe/?lang=en">Help</a></nav></details></div><?php else: ?><a class="brand" href="/" aria-label="Marco’s Melody – Startseite"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span><span>Marco’s <strong>Melody</strong></span></a><div class="header-actions"><nav class="desktop-nav" aria-label="Hauptnavigation"><a href="/projektidee/">Projektidee</a><a href="/funktionsweise/">Funktionsweise</a><a href="/entwicklung/">Entwicklungsstand</a><a href="/hardware/">Hardware</a><a href="/bauanleitung/">Bauanleitung</a><a href="/einrichtung/">Einrichtung</a><a href="/updates/">Updates</a><a href="/hilfe/">Hilfe</a></nav><div class="language-switcher" aria-label="Language / Sprache">
    <a href="/datenschutz/?lang=de" lang="de"<?= $lang === 'de' ? ' aria-current="true"' : '' ?>>DE</a>
    <span aria-hidden="true">/</span>
    <a href="/datenschutz/?lang=en" lang="en"<?= $lang === 'en' ? ' aria-current="true"' : '' ?>>EN</a>
  </div><details class="menu"><summary>Menü</summary><nav aria-label="Hauptnavigation"><a href="/projektidee/">Projektidee</a><a href="/funktionsweise/">Funktionsweise</a><a href="/entwicklung/">Entwicklungsstand</a><a href="/hardware/">Hardware</a><a href="/bauanleitung/">Bauanleitung</a><a href="/einrichtung/">Einrichtung</a><a href="/updates/">Updates</a><a href="/hilfe/">Hilfe</a></nav></details></div><?php endif; ?></header>
    <main id="inhalt"><?php if ($lang === 'en'): ?><section class="page-hero"><p class="eyebrow"><span></span> Privacy</p><h1>As little data as possible.</h1><p class="lead">The website uses no tracking, advertising, external fonts or unnecessary third-party resources.</p><div class="development-note"><strong>Development status</strong><span>This page will be completed alongside verified hardware progress.</span></div></section><section class="content-grid sections-3"><article><span>01</span><h2>Website</h2><p>The site sets no analytics or marketing cookies. The selected language remains solely in the URL parameter; technically necessary hosting logs may be created when pages are requested.</p></article><article><span>02</span><h2>Music accounts</h2><p>Credentials or tokens are not stored on the web server. The future authorization flow will be documented separately before release.</p></article><article><span>03</span><h2>Future device area</h2><p>‘My Melody’ is intended to store only the minimum necessary account and device information. This feature is not available yet.</p></article></section><section class="next-link"><p>Continue</p><a href="/hinweise/?lang=en">Project and service notices <span aria-hidden="true">→</span></a></section><?php else: ?><section class="page-hero"><p class="eyebrow"><span></span> Datenschutz</p><h1>So wenig Daten wie möglich.</h1><p class="lead">Die Website arbeitet ohne Tracking, Werbung, externe Schriftarten oder unnötige Drittanbieterressourcen.</p><div class="development-note"><strong>Entwicklungsstand</strong><span>Inhalte dieser Seite werden mit dem verifizierten Hardwarestand ergänzt.</span></div></section><section class="content-grid sections-3"><article><span>01</span><h2>Website</h2><p>Die Website setzt keine Analyse- oder Marketing-Cookies. Die gewählte Sprache bleibt ausschliesslich im URL-Parameter; technisch notwendige Serverprotokolle des Hosters können beim Abruf entstehen.</p></article><article><span>02</span><h2>Musikkonten</h2><p>Zugangsdaten oder Tokens werden nicht auf dem Webserver gespeichert. Der spätere Autorisierungsablauf wird vor Veröffentlichung separat dokumentiert.</p></article><article><span>03</span><h2>Künftiger Gerätebereich</h2><p>„My Melody“ soll nur die minimal notwendigen Konto- und Geräteinformationen speichern. Diese Funktion ist noch nicht verfügbar.</p></article></section><section class="next-link"><p>Weiterlesen</p><a href="/hinweise/">Projekt- und Diensthinweise <span aria-hidden="true">→</span></a></section><?php endif; ?></main>
    <footer class="site-footer">
      <?php if ($lang === 'en'): ?><div><a class="brand footer-brand" href="/?lang=en">Marco’s <strong>Melody</strong></a><p>Personal Music Terminal</p></div><div class="footer-links"><a href="/datenschutz/?lang=en">Privacy</a><a href="/hinweise/?lang=en">Project &amp; service notices</a></div><?php else: ?><div><a class="brand footer-brand" href="/">Marco’s <strong>Melody</strong></a><p>Personal Music Terminal</p></div><div class="footer-links"><a href="/datenschutz/">Datenschutz</a><a href="/hinweise/">Projekt- &amp; Diensthinweise</a></div><?php endif; ?>
      <p class="legal">Marco’s Melody is an independent personal DIY project. It is not affiliated with or endorsed by Spotify, Sonos or other music services.</p>
    </footer>
  </body>
</html>