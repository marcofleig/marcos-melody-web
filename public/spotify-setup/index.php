<?php
header('Cache-Control: no-store');
header('Referrer-Policy: no-referrer');
header("Content-Security-Policy: default-src 'none'; script-src 'self'; style-src 'self'; connect-src https://accounts.spotify.com https://api.spotify.com; base-uri 'none'; frame-ancestors 'none'; form-action 'none'");
?>
<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>Spotify verbinden · Melody</title>
  <link rel="stylesheet" href="/styles.css">
  <script type="module" src="./setup.js"></script>
</head>
<body>
<main class="spotify-connect">
  <a id="instructions" href="/einrichtung/#spotify">Zur Spotify-Anleitung</a>
  <h1 id="heading">Spotify mit Melody verbinden</h1>
  <p id="intro">Verwende Chrome oder Edge. Lass Melody per USB angeschlossen und öffne am Display «Spotify einrichten».</p>
  <form id="authorization">
    <label id="client-label" for="client">Client ID deiner Spotify-App</label>
    <input id="client" pattern="[0-9A-Fa-f]{32}" maxlength="32" autocomplete="off" spellcheck="false" required>
    <button id="authorize" class="button primary" type="submit">Bei Spotify freigeben</button>
  </form>
  <button id="transfer" class="button primary" type="button" hidden>Mit Melody verbinden</button>
  <p id="status" role="status" aria-live="polite"></p>
</main>
</body>
</html>
