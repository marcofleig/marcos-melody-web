import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { navigation, pages } from "./site-data.mjs";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const output = join(root, "dist");
const publicDir = join(root, "public");

const escapeHtml = (value) => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;");

function nav(active = "") {
  return navigation.map(({ href, label }) => {
    const current = href.includes(`/${active}/`) ? ' aria-current="page"' : "";
    return `<a href="${href}"${current}>${escapeHtml(label)}</a>`;
  }).join("");
}

function layout({ title, description, active = "", content }) {
  const fullTitle = title === "Marco’s Melody" ? title : `${title} | Marco’s Melody`;
  return `<!doctype html>
<html lang="de">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="description" content="${escapeHtml(description)}">
    <meta name="theme-color" content="#071313">
    <title>${escapeHtml(fullTitle)}</title>
    <link rel="icon" href="/favicon.svg" type="image/svg+xml">
    <link rel="stylesheet" href="/styles.css">
  </head>
  <body>
    <a class="skip-link" href="#inhalt">Zum Inhalt springen</a>
    <header class="site-header">
      <a class="brand" href="/" aria-label="Marco’s Melody – Startseite">
        <span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span>
        <span>Marco’s <strong>Melody</strong></span>
      </a>
      <details class="menu">
        <summary>Menü</summary>
        <nav aria-label="Hauptnavigation">${nav(active)}</nav>
      </details>
      <nav class="desktop-nav" aria-label="Hauptnavigation">${nav(active)}</nav>
    </header>
    <main id="inhalt">${content}</main>
    <footer class="site-footer">
      <div><a class="brand footer-brand" href="/">Marco’s <strong>Melody</strong></a><p>Personal Music Terminal</p></div>
      <div class="footer-links"><a href="/datenschutz/">Datenschutz</a><a href="/hinweise/">Projekt- &amp; Diensthinweise</a></div>
      <p class="legal">Marco’s Melody is an independent personal DIY project. It is not affiliated with or endorsed by Spotify, Sonos or other music services.</p>
    </footer>
  </body>
</html>`;
}

function homePage() {
  const cards = [
    ["01", "Projektidee", "Ein ruhiges, festes Bedienelement für Musik zuhause.", "/projektidee/"],
    ["02", "Entwicklungsstand", "Was bereits steht – und was noch auf echter Hardware geprüft wird.", "/entwicklung/"],
    ["03", "Selbst bauen", "Hardware, Montage und Einrichtung, sobald verifiziert.", "/hardware/"]
  ];
  const content = `
    <section class="hero">
      <div class="hero-copy">
        <p class="eyebrow"><span></span> Personal Music Terminal</p>
        <h1>Music at home.<br><em>At your fingertips.</em></h1>
        <p class="lead">A free DIY touchscreen for controlling music at home—independent of your phone in everyday use.</p>
        <div class="actions"><a class="button primary" href="/projektidee/">Projekt entdecken <span aria-hidden="true">→</span></a><a class="button quiet" href="/entwicklung/">Aktueller Stand</a></div>
        <p class="status"><span aria-hidden="true"></span><strong>Entwicklungsprojekt:</strong> Noch keine öffentliche Firmware oder Gerätefreigabe.</p>
      </div>
      <div class="device-stage" aria-label="Konzeptdarstellung des geplanten Hochkant-Touchscreens">
        <p class="concept-label">Konzeptdarstellung</p>
        <div class="glow"></div>
        <div class="device">
          <div class="device-screen">
            <div class="screen-top"><span>09:41</span><span>● ●</span></div>
            <div class="album-art"><span class="wave one"></span><span class="wave two"></span><span class="wave three"></span></div>
            <div class="track"><small>NOW PLAYING</small><strong>Morning Current</strong><span>Marco’s Home</span></div>
            <div class="progress"><i></i></div>
            <div class="controls" aria-hidden="true"><span>‹</span><b>▶</b><span>›</span></div>
          </div>
        </div>
        <span class="annotation a1">Touch display<i></i></span><span class="annotation a2">ESP32-S3<i></i></span>
      </div>
    </section>
    <section class="principles" aria-labelledby="principles-title">
      <p class="eyebrow"><span></span> Die Idee</p>
      <div class="section-heading"><h2 id="principles-title">Einfach Musik.<br>Ohne Ablenkung.</h2><p>Marco’s Melody konzentriert sich auf eine Aufgabe: Musik zuhause angenehm steuern. Persönlich gebaut, nichtkommerziell und offen für wechselnde Musik-Connectoren.</p></div>
      <div class="card-grid">${cards.map(([number, title, text, href]) => `<article><span>${number}</span><h3>${title}</h3><p>${text}</p><a href="${href}" aria-label="Mehr über ${title}">Mehr erfahren →</a></article>`).join("")}</div>
    </section>
    <section class="boundaries" aria-labelledby="boundaries-title">
      <div><p class="eyebrow"><span></span> Bewusst persönlich</p><h2 id="boundaries-title">DIY, nicht Produkt.</h2></div>
      <ul><li><strong>Kostenlos &amp; nichtkommerziell</strong><span>Keine Geräte, Bausätze oder vorgeflashten Boards.</span></li><li><strong>Dein Konto, deine Client-ID</strong><span>Keine gemeinsam genutzten Musikdienst-Zugangsdaten.</span></li><li><strong>Datensparsam geplant</strong><span>Kein Tracking; Autorisierung später direkt im Browser.</span></li></ul>
    </section>`;
  return layout({ title: "Marco’s Melody", description: "Marco’s Melody ist ein kostenloses DIY-Touchscreen-Terminal zur Musiksteuerung zuhause.", content });
}

function detailPage(page) {
  const content = `<section class="page-hero"><p class="eyebrow"><span></span> ${escapeHtml(page.eyebrow)}</p><h1>${escapeHtml(page.title)}</h1><p class="lead">${escapeHtml(page.intro)}</p><div class="development-note"><strong>Entwicklungsstand</strong><span>Inhalte dieser Seite werden mit dem verifizierten Hardwarestand ergänzt.</span></div></section><section class="content-grid">${page.sections.map(([heading, text], index) => `<article><span>0${index + 1}</span><h2>${escapeHtml(heading)}</h2><p>${escapeHtml(text)}</p></article>`).join("")}</section><section class="next-link"><p>Weiterlesen</p><a href="/entwicklung/">Aktuellen Entwicklungsstand ansehen <span aria-hidden="true">→</span></a></section>`;
  return layout({ title: page.title, description: page.intro, active: page.slug, content });
}

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp(publicDir, output, { recursive: true });
await writeFile(join(output, "index.html"), homePage());

for (const page of pages) {
  const directory = join(output, page.slug);
  await mkdir(directory, { recursive: true });
  await writeFile(join(directory, "index.html"), detailPage(page));
}

console.log(`Built ${pages.length + 1} pages in dist/`);
