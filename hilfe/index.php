<?php
require dirname(__DIR__) . '/includes/config.php';
$page_meta = [
  'de' => ['title' => 'Wenn die Musik nicht startet. | Marco’s Melody', 'description' => 'Diese drei Checks helfen, die Ursache einzugrenzen.'],
  'en' => ['title' => 'When the music won’t start. | Marco’s Melody', 'description' => 'Three quick checks can help narrow down the problem.']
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
    <header class="site-header"><?php if ($lang === 'en'): ?><a class="brand" href="/?lang=en" aria-label="Marco’s Melody – Home"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span><span>Marco’s <strong>Melody</strong></span></a><div class="header-actions"><nav class="desktop-nav" aria-label="Main navigation"><a href="/projektidee/?lang=en">Project idea</a><a href="/funktionsweise/?lang=en">Playback</a><a href="/hardware/?lang=en">Hardware</a><a href="/einrichtung/?lang=en">Setup</a></nav><div class="language-switcher" aria-label="Language / Sprache">
    <a href="/hilfe/?lang=de" lang="de"<?= $lang === 'de' ? ' aria-current="true"' : '' ?>>DE</a>
    <span aria-hidden="true">/</span>
    <a href="/hilfe/?lang=en" lang="en"<?= $lang === 'en' ? ' aria-current="true"' : '' ?>>EN</a>
  </div><details class="menu"><summary>Menu</summary><nav aria-label="Main navigation"><a href="/projektidee/?lang=en">Project idea</a><a href="/funktionsweise/?lang=en">Playback</a><a href="/hardware/?lang=en">Hardware</a><a href="/einrichtung/?lang=en">Setup</a></nav></details></div><?php else: ?><a class="brand" href="/" aria-label="Marco’s Melody – Startseite"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span><span>Marco’s <strong>Melody</strong></span></a><div class="header-actions"><nav class="desktop-nav" aria-label="Hauptnavigation"><a href="/projektidee/">Projektidee</a><a href="/funktionsweise/">Wiedergabe</a><a href="/hardware/">Hardware</a><a href="/einrichtung/">Einrichtung</a></nav><div class="language-switcher" aria-label="Language / Sprache">
    <a href="/hilfe/?lang=de" lang="de"<?= $lang === 'de' ? ' aria-current="true"' : '' ?>>DE</a>
    <span aria-hidden="true">/</span>
    <a href="/hilfe/?lang=en" lang="en"<?= $lang === 'en' ? ' aria-current="true"' : '' ?>>EN</a>
  </div><details class="menu"><summary>Menü</summary><nav aria-label="Hauptnavigation"><a href="/projektidee/">Projektidee</a><a href="/funktionsweise/">Wiedergabe</a><a href="/hardware/">Hardware</a><a href="/einrichtung/">Einrichtung</a></nav></details></div><?php endif; ?></header>
    <main id="inhalt"><?php if ($lang === 'en'): ?><section class="page-hero"><p class="eyebrow"><span></span> Help</p><h1>When the music won’t start.</h1><p class="lead">Three quick checks can help narrow down the problem.</p></section><section class="content-grid"><article><h2>A room is missing</h2><p>Check the terminal’s Wi-Fi connection and whether the room is available in the Sonos app.</p></article><article><h2>Spotify isn’t responding</h2><p>Check the account, Premium subscription and selected playback device. If first-time setup fails, compare the Client ID and redirect URI with the instructions.</p><a class="source-link" href="/einrichtung/?lang=en#spotify" rel="noopener noreferrer">See Spotify setup <span aria-hidden="true">↗</span></a></article><article><h2>Apple Music favorites are missing</h2><p>In Sonos, check that Apple Music is connected and the album or playlist appears in Sonos Favorites.</p></article><article><h2>Ask on Discord</h2><p>Say hello in #hallo, our text-only welcome channel. Marco then assigns the Mitglied (member) role so you can post in #fragen. You can read #updates from the start.</p><a class="source-link" href="https://discord.gg/UjgdPyudkA" rel="noopener noreferrer">Join the Melody Discord <span aria-hidden="true">↗</span></a></article></section><section class="next-link"><p>Continue</p><a href="/einrichtung/?lang=en">Back to setup <span aria-hidden="true">→</span></a></section><?php else: ?><section class="page-hero"><p class="eyebrow"><span></span> Hilfe</p><h1>Wenn die Musik nicht startet.</h1><p class="lead">Diese drei Checks helfen, die Ursache einzugrenzen.</p></section><section class="content-grid"><article><h2>Der Raum fehlt</h2><p>Prüfe die WLAN-Verbindung am Terminal und ob der Sonos-Raum in der Sonos-App erreichbar ist.</p></article><article><h2>Spotify reagiert nicht</h2><p>Prüfe Konto, Premium und das ausgewählte Wiedergabegerät. Wenn die Erstanmeldung scheitert, vergleiche Client ID und Redirect URI mit der Anleitung.</p><a class="source-link" href="/einrichtung/#spotify" rel="noopener noreferrer">Spotify-Einrichtung ansehen <span aria-hidden="true">↗</span></a></article><article><h2>Apple-Music-Favoriten fehlen</h2><p>Prüfe in Sonos, ob Apple Music verbunden ist und ob das Album oder die Playlist unter den Sonos-Favoriten erscheint.</p></article><article><h2>Frag auf Discord</h2><p>Sag in #hallo kurz Hallo. Dort sind nur Textnachrichten erlaubt. Marco gibt dir danach die Rolle Mitglied für #fragen. #updates kannst du direkt lesen.</p><a class="source-link" href="https://discord.gg/UjgdPyudkA" rel="noopener noreferrer">Melody-Discord beitreten <span aria-hidden="true">↗</span></a></article></section><section class="next-link"><p>Weiterlesen</p><a href="/einrichtung/">Zur Einrichtung <span aria-hidden="true">→</span></a></section><?php endif; ?></main>
    <footer class="site-footer">
      <?php if ($lang === 'en'): ?><div><a class="brand footer-brand" href="/?lang=en">Marco’s <strong>Melody</strong></a><p>Personal Music Terminal</p></div><div class="footer-links"><a href="/updates/?lang=en">Updates</a><a href="/hilfe/?lang=en">Help</a><a href="/datenschutz/?lang=en">Privacy</a><a href="/hinweise/?lang=en">Project &amp; service notices</a></div><?php else: ?><div><a class="brand footer-brand" href="/">Marco’s <strong>Melody</strong></a><p>Personal Music Terminal</p></div><div class="footer-links"><a href="/updates/">Updates</a><a href="/hilfe/">Hilfe</a><a href="/datenschutz/">Datenschutz</a><a href="/hinweise/">Projekt- &amp; Diensthinweise</a></div><?php endif; ?>
      <p class="legal"><?php if ($lang === 'en'): ?>Marco’s Melody is an independent personal DIY project.<?php else: ?>Marco’s Melody ist ein unabhängiges, persönliches DIY-Projekt.<?php endif; ?></p>
    </footer>
  </body>
</html>