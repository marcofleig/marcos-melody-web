import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { discordInviteUrl, navigation, pages, stableVersion } from "./site-data.mjs";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const output = join(root, "dist");
const publicDir = join(root, "public");
const siteUrl = "https://melody.fleig.net";

const escapeHtml = (value) => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;");

const phpString = (value) => `'${String(value).replaceAll("\\", "\\\\").replaceAll("'", "\\'")}'`;
const languageHref = (href, locale) => `${href}${locale === "en" ? "?lang=en" : ""}`;

function nav(locale, active = "") {
  return navigation.map((item) => {
    const current = item.key === active ? ' aria-current="page"' : "";
    return `<a href="${languageHref(item.href, locale)}"${current}>${escapeHtml(item[locale])}</a>`;
  }).join("");
}

function localized(de, en) {
  return `<?php if ($lang === 'en'): ?>${en}<?php else: ?>${de}<?php endif; ?>`;
}

function languageSwitch(path) {
  return `<div class="language-switcher" aria-label="Language / Sprache">
    <a href="${path}?lang=de" lang="de"<?= $lang === 'de' ? ' aria-current="true"' : '' ?>>DE</a>
    <span aria-hidden="true">/</span>
    <a href="${path}?lang=en" lang="en"<?= $lang === 'en' ? ' aria-current="true"' : '' ?>>EN</a>
  </div>`;
}

function layout({ path, active = "", de, en, contentDe, contentEn, depth = 0 }) {
  const requirePath = depth === 0 ? "__DIR__ . '/includes/config.php'" : "dirname(__DIR__) . '/includes/config.php'";
  const meta = `$page_meta = [
  'de' => ['title' => ${phpString(de.title)}, 'description' => ${phpString(de.description)}],
  'en' => ['title' => ${phpString(en.title)}, 'description' => ${phpString(en.description)}]
];
$meta = $page_meta[$lang];
$page_path = ${phpString(path)};
$canonical = '${siteUrl}' . $page_path . ($lang === 'en' ? '?lang=en' : '');`;
  const headerDe = `<a class="brand" href="/" aria-label="Marco’s Melody – Startseite"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span><span>Marco’s <strong>Melody</strong></span></a><div class="header-actions"><nav class="desktop-nav" aria-label="Hauptnavigation">${nav("de", active)}</nav>${languageSwitch(path)}<details class="menu"><summary>Menü</summary><nav aria-label="Hauptnavigation">${nav("de", active)}</nav></details></div>`;
  const headerEn = `<a class="brand" href="/?lang=en" aria-label="Marco’s Melody – Home"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span><span>Marco’s <strong>Melody</strong></span></a><div class="header-actions"><nav class="desktop-nav" aria-label="Main navigation">${nav("en", active)}</nav>${languageSwitch(path)}<details class="menu"><summary>Menu</summary><nav aria-label="Main navigation">${nav("en", active)}</nav></details></div>`;
  const footerDe = `<div><a class="brand footer-brand" href="/">Marco’s <strong>Melody</strong></a><p>Personal Music Terminal</p></div><div class="footer-links"><a href="/updates/">Updates</a><a href="/hilfe/">Hilfe</a><a href="/datenschutz/">Datenschutz</a><a href="/hinweise/">Projekt- &amp; Diensthinweise</a></div>`;
  const footerEn = `<div><a class="brand footer-brand" href="/?lang=en">Marco’s <strong>Melody</strong></a><p>Personal Music Terminal</p></div><div class="footer-links"><a href="/updates/?lang=en">Updates</a><a href="/hilfe/?lang=en">Help</a><a href="/datenschutz/?lang=en">Privacy</a><a href="/hinweise/?lang=en">Project &amp; service notices</a></div>`;

  return `<?php
require ${requirePath};
${meta}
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
    <link rel="alternate" hreflang="de" href="${siteUrl}${path}">
    <link rel="alternate" hreflang="en" href="${siteUrl}${path}?lang=en">
    <link rel="alternate" hreflang="x-default" href="${siteUrl}${path}">
    <link rel="icon" href="/favicon.svg" type="image/svg+xml">
    <link rel="stylesheet" href="/styles.css">
  </head>
  <body>
    <a class="skip-link" href="#inhalt">${localized("Zum Inhalt springen", "Skip to content")}</a>
    <header class="site-header">${localized(headerDe, headerEn)}</header>
    <main id="inhalt">${localized(contentDe, contentEn)}</main>
    <footer class="site-footer">
      ${localized(footerDe, footerEn)}
      <p class="legal">${localized("Marco’s Melody ist ein unabhängiges, persönliches DIY-Projekt.", "Marco’s Melody is an independent personal DIY project.")}</p>
    </footer>
  </body>
</html>`;
}

function devicePhoto(locale) {
  const alt = locale === "de"
    ? "Das Melody-Terminal mit geöffnetem Wiedergabebildschirm in seinem schwarzen Gehäuse"
    : "The Melody terminal showing its playback screen in its black enclosure";
  return `<figure class="device-photo">
    <img src="/melody-1.0.0.jpg" width="720" height="1280" alt="${alt}">
  </figure>`;
}

function homeContent(locale) {
  const en = locale === "en";
  const playbackHref = languageHref("/funktionsweise/", locale);
  const hardwareHref = languageHref("/hardware/", locale);
  const setupHref = `${languageHref("/einrichtung/", locale)}#installieren`;
  const sources = pages.find((page) => page.key === "how")[locale].sections;

  return `<section class="hero">
    <div class="hero-copy">
      <p class="eyebrow"><span></span> Personal Music Terminal · Stable ${stableVersion}</p>
      <h1>${en ? "Music at home.<br><em>Phone in your pocket.</em>" : "Musik zuhause.<br><em>Handy in der Tasche.</em>"}</h1>
      <p class="lead">${en ? "Play Spotify, control your Sonos rooms and start Apple Music favorites from one dedicated touchscreen." : "Spotify hören, Sonos-Räume steuern und Apple-Music-Favoriten starten. Alles direkt an einem festen Touchscreen."}</p>
      <p class="lead"><strong>${en ? "Spotify playback on Melody requires Spotify Premium and a Spotify Connect device." : "Für Spotify auf Melody brauchst du Spotify Premium und ein Spotify-Connect-Gerät."}</strong></p>
      <div class="actions">
        <a class="button primary" href="${playbackHref}">${en ? "See how it plays" : "So spielt Melody"} <span aria-hidden="true">→</span></a>
        <a class="button quiet" href="${hardwareHref}">${en ? "Explore the hardware" : "Hardware ansehen"}</a>
        <a class="button quiet" href="${setupHref}">${en ? "Install Melody" : "Melody installieren"}</a>
      </div>
      <div class="project-links">
        <a class="button quiet" href="${discordInviteUrl}">${en ? "Join the Melody Discord" : "Zum Melody-Discord"}</a>
        <a class="button quiet" href="https://github.com/marcofleig/melody-public">${en ? "Project on GitHub" : "Projekt auf GitHub"}</a>
      </div>
    </div>
    ${devicePhoto(locale)}
  </section>
  <section class="principles" aria-labelledby="playback-title-${locale}">
    <div class="section-heading">
      <h2 id="playback-title-${locale}">${en ? "Your music, right where you listen." : "Deine Musik, dort wo du sie hörst."}</h2>
      <p>${en ? "Pick what plays and where. Melody is my personal DIY controller for the speakers I use at home." : "Wähle, was läuft und in welchem Raum. Melody ist mein persönlicher DIY-Controller für die Lautsprecher zuhause."}</p>
    </div>
    <div class="card-grid">${sources.map(([title, description, links = []]) => `<article><h3>${escapeHtml(title)}</h3><p>${escapeHtml(description)}</p>${links.map(cardLink).join("")}</article>`).join("")}</div>
  </section>`;
}

const nextPages = {
  project: { href: "/funktionsweise/", de: "So funktioniert Melody", en: "How Melody works" },
  how: { href: "/entwicklung/", de: "Projektstand ansehen", en: "View project status" },
  status: { href: "/hardware/", de: "Hardware ansehen", en: "Explore the hardware" },
  hardware: { href: "/bauanleitung/", de: "Zum Aufbau", en: "See the build" },
  build: { href: "/einrichtung/", de: "Einrichtung ansehen", en: "See how setup works" },
  setup: { href: "/hilfe/", de: "Tipps zur Fehlerbehebung", en: "Troubleshooting tips" },
  updates: { href: "/hilfe/", de: "Hilfe und Fehlerbehebung", en: "Help and troubleshooting" },
  help: { href: "/einrichtung/", de: "Zur Einrichtung", en: "Back to setup" },
  privacy: { href: "/hinweise/", de: "Projekt- und Diensthinweise", en: "Project and service notices" },
  notices: { href: "/projektidee/", de: "Zurück zur Projektidee", en: "Return to the project idea" }
};

function cardLink({ label, url, primary, sameTab }) {
  const css = primary ? "button primary" : "source-link";
  const newTab = primary && !sameTab ? ' target="_blank"' : "";
  return `<a class="${css}" href="${escapeHtml(url)}"${newTab} rel="noopener noreferrer">${escapeHtml(label)} <span aria-hidden="true">↗</span></a>`;
}

function detailContent(content, locale, key) {
  const en = locale === "en";
  const next = nextPages[key];
  const cards = content.sections.map(([heading, text, links = [], id, code, steps]) => {
    const actions = links.map(cardLink);
    const instructions = steps
      ? `<ol class="setup-steps">${steps.map(([step, value]) => `<li>${escapeHtml(step)}${value ? `<code>${escapeHtml(value)}</code>` : ""}</li>`).join("")}</ol>`
      : "";
    const overview = id === "spotify"
      ? `<a class="source-link setup-overview" href="${languageHref("/einrichtung/", locale)}">${en ? "All setup steps" : "Alle Einrichtungsschritte"}</a>`
      : "";
    const primary = steps ? actions.shift() : "";
    return `<article${id ? ` id="${escapeHtml(id)}"` : ""}><h2>${escapeHtml(heading)}</h2><p>${escapeHtml(text)}</p>${primary}${instructions}${actions.join("")}${code ? `<pre><code>${escapeHtml(code)}</code></pre>` : ""}${overview}</article>`;
  }).join("");
  return `<section class="page-hero"><p class="eyebrow"><span></span> ${escapeHtml(content.eyebrow)}</p><h1>${escapeHtml(content.title)}</h1><p class="lead">${escapeHtml(content.intro)}</p></section><section class="content-grid${key === "setup" ? " setup-grid" : ""}">${cards}</section><section class="next-link"><p>${en ? "Continue" : "Weiterlesen"}</p><a href="${languageHref(next.href, locale)}">${escapeHtml(next[locale])} <span aria-hidden="true">→</span></a></section>`;
}

const phpConfig = `<?php
$requested_language = $_GET['lang'] ?? 'de';
$lang = in_array($requested_language, ['de', 'en'], true) ? $requested_language : 'de';
function h(string $value): string { return htmlspecialchars($value, ENT_QUOTES, 'UTF-8'); }
`;

await rm(output, { recursive: true, force: true });
await mkdir(join(output, "includes"), { recursive: true });
await cp(publicDir, output, { recursive: true });
await writeFile(join(output, "includes", "config.php"), phpConfig);
await writeFile(join(output, "index.php"), layout({
  path: "/", de: { title: "Marco’s Melody", description: "Spotify, Sonos und Apple Music über Sonos direkt am Melody-Touchscreen bedienen. Das Handy bleibt in der Tasche." },
  en: { title: "Marco’s Melody", description: "Control Spotify, Sonos and Apple Music via Sonos from the Melody touchscreen. Your phone stays in your pocket." },
  contentDe: homeContent("de"), contentEn: homeContent("en")
}));

for (const page of pages) {
  const directory = join(output, page.slug);
  await mkdir(directory, { recursive: true });
  await writeFile(join(directory, "index.php"), layout({
    path: `/${page.slug}/`, active: page.key, depth: 1,
    de: { title: `${page.de.title} | Marco’s Melody`, description: page.de.intro },
    en: { title: `${page.en.title} | Marco’s Melody`, description: page.en.intro },
    contentDe: detailContent(page.de, "de", page.key), contentEn: detailContent(page.en, "en", page.key)
  }));
}

const sitemapEntries = [{ path: "/" }, ...pages.map((page) => ({ path: `/${page.slug}/` }))]
  .map(({ path }) => `  <url><loc>${siteUrl}${path}</loc><xhtml:link rel="alternate" hreflang="de" href="${siteUrl}${path}"/><xhtml:link rel="alternate" hreflang="en" href="${siteUrl}${path}?lang=en"/></url>\n  <url><loc>${siteUrl}${path}?lang=en</loc><xhtml:link rel="alternate" hreflang="de" href="${siteUrl}${path}"/><xhtml:link rel="alternate" hreflang="en" href="${siteUrl}${path}?lang=en"/></url>`)
  .join("\n");
await writeFile(join(output, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${sitemapEntries}\n</urlset>\n`);
await writeFile(join(output, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`);

console.log(`Built ${pages.length + 1} bilingual PHP pages in dist/`);
