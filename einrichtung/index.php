<?php
require dirname(__DIR__) . '/includes/config.php';
$page_meta = [
  'de' => ['title' => 'Persönliche Konten bleiben persönlich. | Marco’s Melody', 'description' => 'Jeder Selbstbauer verwendet sein eigenes Konto und seine eigene Client-ID. Es gibt keine gemeinsam genutzten Zugangsdaten.'],
  'en' => ['title' => 'Personal accounts stay personal. | Marco’s Melody', 'description' => 'Every builder uses their own account and client ID. There are no shared service credentials.']
];
$meta = $page_meta[$lang];
$page_path = '/einrichtung/';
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
    <link rel="alternate" hreflang="de" href="https://melody.fleig.net/einrichtung/">
    <link rel="alternate" hreflang="en" href="https://melody.fleig.net/einrichtung/?lang=en">
    <link rel="alternate" hreflang="x-default" href="https://melody.fleig.net/einrichtung/">
    <link rel="icon" href="/favicon.svg" type="image/svg+xml">
    <link rel="stylesheet" href="/styles.css">
  </head>
  <body>
    <a class="skip-link" href="#inhalt"><?php if ($lang === 'en'): ?>Skip to content<?php else: ?>Zum Inhalt springen<?php endif; ?></a>
    <header class="site-header"><?php if ($lang === 'en'): ?><a class="brand" href="/?lang=en" aria-label="Marco’s Melody – Home"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span><span>Marco’s <strong>Melody</strong></span></a><div class="header-actions"><nav class="desktop-nav" aria-label="Main navigation"><a href="/projektidee/?lang=en">Project idea</a><a href="/funktionsweise/?lang=en">How it works</a><a href="/entwicklung/?lang=en">Development</a><a href="/hardware/?lang=en">Hardware</a><a href="/bauanleitung/?lang=en">Build guide</a><a href="/einrichtung/?lang=en" aria-current="page">Setup</a><a href="/updates/?lang=en">Updates</a><a href="/hilfe/?lang=en">Help</a></nav><div class="language-switcher" aria-label="Language / Sprache">
    <a href="/einrichtung/?lang=de" lang="de"<?= $lang === 'de' ? ' aria-current="true"' : '' ?>>DE</a>
    <span aria-hidden="true">/</span>
    <a href="/einrichtung/?lang=en" lang="en"<?= $lang === 'en' ? ' aria-current="true"' : '' ?>>EN</a>
  </div><details class="menu"><summary>Menu</summary><nav aria-label="Main navigation"><a href="/projektidee/?lang=en">Project idea</a><a href="/funktionsweise/?lang=en">How it works</a><a href="/entwicklung/?lang=en">Development</a><a href="/hardware/?lang=en">Hardware</a><a href="/bauanleitung/?lang=en">Build guide</a><a href="/einrichtung/?lang=en" aria-current="page">Setup</a><a href="/updates/?lang=en">Updates</a><a href="/hilfe/?lang=en">Help</a></nav></details></div><?php else: ?><a class="brand" href="/" aria-label="Marco’s Melody – Startseite"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span><span>Marco’s <strong>Melody</strong></span></a><div class="header-actions"><nav class="desktop-nav" aria-label="Hauptnavigation"><a href="/projektidee/">Projektidee</a><a href="/funktionsweise/">Funktionsweise</a><a href="/entwicklung/">Entwicklungsstand</a><a href="/hardware/">Hardware</a><a href="/bauanleitung/">Bauanleitung</a><a href="/einrichtung/" aria-current="page">Einrichtung</a><a href="/updates/">Updates</a><a href="/hilfe/">Hilfe</a></nav><div class="language-switcher" aria-label="Language / Sprache">
    <a href="/einrichtung/?lang=de" lang="de"<?= $lang === 'de' ? ' aria-current="true"' : '' ?>>DE</a>
    <span aria-hidden="true">/</span>
    <a href="/einrichtung/?lang=en" lang="en"<?= $lang === 'en' ? ' aria-current="true"' : '' ?>>EN</a>
  </div><details class="menu"><summary>Menü</summary><nav aria-label="Hauptnavigation"><a href="/projektidee/">Projektidee</a><a href="/funktionsweise/">Funktionsweise</a><a href="/entwicklung/">Entwicklungsstand</a><a href="/hardware/">Hardware</a><a href="/bauanleitung/">Bauanleitung</a><a href="/einrichtung/" aria-current="page">Einrichtung</a><a href="/updates/">Updates</a><a href="/hilfe/">Hilfe</a></nav></details></div><?php endif; ?></header>
    <main id="inhalt"><?php if ($lang === 'en'): ?><section class="page-hero"><p class="eyebrow"><span></span> Setup</p><h1>Personal accounts stay personal.</h1><p class="lead">Every builder uses their own account and client ID. There are no shared service credentials.</p><div class="development-note"><strong>Development status</strong><span>This page will be completed alongside verified hardware progress.</span></div></section><section class="content-grid sections-3"><article><span>01</span><h2>Planned flow</h2><p>Connect Wi-Fi, authorize a personal music connector and transfer the configuration locally to the device.</p></article><article><span>02</span><h2>Privacy principle</h2><p>Spotify credentials are never stored on the web server. A future PKCE authorization flow is intended to run in the browser.</p></article><article><span>03</span><h2>Not available yet</h2><p>The web flasher and device activation are deliberately not public. They will follow only after successful hardware verification.</p></article></section><section class="next-link"><p>Continue</p><a href="/updates/?lang=en">Updates and release notes <span aria-hidden="true">→</span></a></section><?php else: ?><section class="page-hero"><p class="eyebrow"><span></span> Einrichtung</p><h1>Persönliche Konten bleiben persönlich.</h1><p class="lead">Jeder Selbstbauer verwendet sein eigenes Konto und seine eigene Client-ID. Es gibt keine gemeinsam genutzten Zugangsdaten.</p><div class="development-note"><strong>Entwicklungsstand</strong><span>Inhalte dieser Seite werden mit dem verifizierten Hardwarestand ergänzt.</span></div></section><section class="content-grid sections-3"><article><span>01</span><h2>Geplanter Ablauf</h2><p>WLAN verbinden, persönlichen Musik-Connector autorisieren und die Konfiguration lokal an das Gerät übertragen.</p></article><article><span>02</span><h2>Datenschutzprinzip</h2><p>Spotify-Zugangsdaten werden nicht auf dem Webserver gespeichert. Eine spätere PKCE-Autorisierung soll im Browser erfolgen.</p></article><article><span>03</span><h2>Noch nicht verfügbar</h2><p>Der Web-Flasher und die Geräteaktivierung sind bewusst noch nicht öffentlich. Sie folgen erst nach erfolgreicher Hardwareprüfung.</p></article></section><section class="next-link"><p>Weiterlesen</p><a href="/updates/">Updates und Release Notes <span aria-hidden="true">→</span></a></section><?php endif; ?></main>
    <footer class="site-footer">
      <?php if ($lang === 'en'): ?><div><a class="brand footer-brand" href="/?lang=en">Marco’s <strong>Melody</strong></a><p>Personal Music Terminal</p></div><div class="footer-links"><a href="/datenschutz/?lang=en">Privacy</a><a href="/hinweise/?lang=en">Project &amp; service notices</a></div><?php else: ?><div><a class="brand footer-brand" href="/">Marco’s <strong>Melody</strong></a><p>Personal Music Terminal</p></div><div class="footer-links"><a href="/datenschutz/">Datenschutz</a><a href="/hinweise/">Projekt- &amp; Diensthinweise</a></div><?php endif; ?>
      <p class="legal">Marco’s Melody is an independent personal DIY project. It is not affiliated with or endorsed by Spotify, Sonos or other music services.</p>
    </footer>
  </body>
</html>