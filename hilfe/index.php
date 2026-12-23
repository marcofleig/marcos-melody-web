<?php
require dirname(__DIR__) . '/includes/config.php';
$page_meta = [
  'de' => ['title' => 'Hilfe folgt dem verifizierten Referenzaufbau. | Marco’s Melody', 'description' => 'Support ist nur für den persönlichen, identischen Selbstbau vorgesehen – nicht für abweichende Hardware oder kommerzielle Verteilung.'],
  'en' => ['title' => 'Help follows the verified reference build. | Marco’s Melody', 'description' => 'Support is intended only for the personal, identical self-build—not for different hardware or commercial distribution.']
];
$meta = $page_meta[$lang];
$page_path = '/hilfe/';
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
    <link rel="alternate" hreflang="de" href="https://melody.fleig.net/hilfe/">
    <link rel="alternate" hreflang="en" href="https://melody.fleig.net/hilfe/?lang=en">
    <link rel="alternate" hreflang="x-default" href="https://melody.fleig.net/hilfe/">
    <link rel="icon" href="/favicon.svg" type="image/svg+xml">
    <link rel="stylesheet" href="/styles.css">
  </head>
  <body>
    <a class="skip-link" href="#inhalt"><?php if ($lang === 'en'): ?>Skip to content<?php else: ?>Zum Inhalt springen<?php endif; ?></a>
    <header class="site-header"><?php if ($lang === 'en'): ?><a class="brand" href="/?lang=en" aria-label="Marco’s Melody – Home"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span><span>Marco’s <strong>Melody</strong></span></a><div class="header-actions"><nav class="desktop-nav" aria-label="Main navigation"><a href="/projektidee/?lang=en">Project idea</a><a href="/funktionsweise/?lang=en">How it works</a><a href="/entwicklung/?lang=en">Development</a><a href="/hardware/?lang=en">Hardware</a><a href="/bauanleitung/?lang=en">Build guide</a><a href="/einrichtung/?lang=en">Setup</a><a href="/updates/?lang=en">Updates</a><a href="/hilfe/?lang=en" aria-current="page">Help</a></nav><div class="language-switcher" aria-label="Language / Sprache">
    <a href="/hilfe/?lang=de" lang="de"<?= $lang === 'de' ? ' aria-current="true"' : '' ?>>DE</a>
    <span aria-hidden="true">/</span>
    <a href="/hilfe/?lang=en" lang="en"<?= $lang === 'en' ? ' aria-current="true"' : '' ?>>EN</a>
  </div><details class="menu"><summary>Menu</summary><nav aria-label="Main navigation"><a href="/projektidee/?lang=en">Project idea</a><a href="/funktionsweise/?lang=en">How it works</a><a href="/entwicklung/?lang=en">Development</a><a href="/hardware/?lang=en">Hardware</a><a href="/bauanleitung/?lang=en">Build guide</a><a href="/einrichtung/?lang=en">Setup</a><a href="/updates/?lang=en">Updates</a><a href="/hilfe/?lang=en" aria-current="page">Help</a></nav></details></div><?php else: ?><a class="brand" href="/" aria-label="Marco’s Melody – Startseite"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span><span>Marco’s <strong>Melody</strong></span></a><div class="header-actions"><nav class="desktop-nav" aria-label="Hauptnavigation"><a href="/projektidee/">Projektidee</a><a href="/funktionsweise/">Funktionsweise</a><a href="/entwicklung/">Entwicklungsstand</a><a href="/hardware/">Hardware</a><a href="/bauanleitung/">Bauanleitung</a><a href="/einrichtung/">Einrichtung</a><a href="/updates/">Updates</a><a href="/hilfe/" aria-current="page">Hilfe</a></nav><div class="language-switcher" aria-label="Language / Sprache">
    <a href="/hilfe/?lang=de" lang="de"<?= $lang === 'de' ? ' aria-current="true"' : '' ?>>DE</a>
    <span aria-hidden="true">/</span>
    <a href="/hilfe/?lang=en" lang="en"<?= $lang === 'en' ? ' aria-current="true"' : '' ?>>EN</a>
  </div><details class="menu"><summary>Menü</summary><nav aria-label="Hauptnavigation"><a href="/projektidee/">Projektidee</a><a href="/funktionsweise/">Funktionsweise</a><a href="/entwicklung/">Entwicklungsstand</a><a href="/hardware/">Hardware</a><a href="/bauanleitung/">Bauanleitung</a><a href="/einrichtung/">Einrichtung</a><a href="/updates/">Updates</a><a href="/hilfe/" aria-current="page">Hilfe</a></nav></details></div><?php endif; ?></header>
    <main id="inhalt"><?php if ($lang === 'en'): ?><section class="page-hero"><p class="eyebrow"><span></span> Help &amp; troubleshooting</p><h1>Help follows the verified reference build.</h1><p class="lead">Support is intended only for the personal, identical self-build—not for different hardware or commercial distribution.</p><div class="development-note"><strong>Development status</strong><span>This page will be completed alongside verified hardware progress.</span></div></section><section class="content-grid sections-3"><article><span>01</span><h2>Coming later</h2><p>Diagnostics for power, display, touch, Wi-Fi, authorization and playback control.</p></article><article><span>02</span><h2>Useful bug reports</h2><p>Device version, exact step, visible error and checks already performed help narrow down a problem.</p></article><article><span>03</span><h2>Current status</h2><p>Because no public build is available yet, there is currently no public end-user support.</p></article></section><section class="next-link"><p>Continue</p><a href="/datenschutz/?lang=en">View privacy information <span aria-hidden="true">→</span></a></section><?php else: ?><section class="page-hero"><p class="eyebrow"><span></span> Hilfe &amp; Fehlerbehebung</p><h1>Hilfe folgt dem verifizierten Referenzaufbau.</h1><p class="lead">Support ist nur für den persönlichen, identischen Selbstbau vorgesehen – nicht für abweichende Hardware oder kommerzielle Verteilung.</p><div class="development-note"><strong>Entwicklungsstand</strong><span>Inhalte dieser Seite werden mit dem verifizierten Hardwarestand ergänzt.</span></div></section><section class="content-grid sections-3"><article><span>01</span><h2>Später hier</h2><p>Diagnose für Stromversorgung, Display, Touch, WLAN, Autorisierung und Wiedergabesteuerung.</p></article><article><span>02</span><h2>Gute Fehlerberichte</h2><p>Geräteversion, genauer Schritt, sichtbare Fehlermeldung und bereits geprüfte Massnahmen helfen bei der Eingrenzung.</p></article><article><span>03</span><h2>Aktueller Stand</h2><p>Da noch kein öffentlicher Build angeboten wird, existiert derzeit auch kein öffentlicher Endnutzer-Support.</p></article></section><section class="next-link"><p>Weiterlesen</p><a href="/datenschutz/">Datenschutz ansehen <span aria-hidden="true">→</span></a></section><?php endif; ?></main>
    <footer class="site-footer">
      <?php if ($lang === 'en'): ?><div><a class="brand footer-brand" href="/?lang=en">Marco’s <strong>Melody</strong></a><p>Personal Music Terminal</p></div><div class="footer-links"><a href="/datenschutz/?lang=en">Privacy</a><a href="/hinweise/?lang=en">Project &amp; service notices</a></div><?php else: ?><div><a class="brand footer-brand" href="/">Marco’s <strong>Melody</strong></a><p>Personal Music Terminal</p></div><div class="footer-links"><a href="/datenschutz/">Datenschutz</a><a href="/hinweise/">Projekt- &amp; Diensthinweise</a></div><?php endif; ?>
      <p class="legal">Marco’s Melody is an independent personal DIY project. It is not affiliated with or endorsed by Spotify, Sonos or other music services.</p>
    </footer>
  </body>
</html>