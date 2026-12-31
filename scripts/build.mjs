import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { navigation, pages } from "./site-data.mjs";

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
  const footerDe = `<div><a class="brand footer-brand" href="/">Marco’s <strong>Melody</strong></a><p>Personal Music Terminal</p></div><div class="footer-links"><a href="/datenschutz/">Datenschutz</a><a href="/hinweise/">Projekt- &amp; Diensthinweise</a></div>`;
  const footerEn = `<div><a class="brand footer-brand" href="/?lang=en">Marco’s <strong>Melody</strong></a><p>Personal Music Terminal</p></div><div class="footer-links"><a href="/datenschutz/?lang=en">Privacy</a><a href="/hinweise/?lang=en">Project &amp; service notices</a></div>`;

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
      <p class="legal">Marco’s Melody is an independent personal DIY project. It is not affiliated with or endorsed by Spotify, Sonos or other music services.</p>
    </footer>
  </body>
</html>`;
}

function deviceArtwork(locale) {
  return `<div class="device-stage" aria-label="${locale === "de" ? "Konzeptdarstellung des geplanten Hochkant-Touchscreens" : "Concept illustration of the planned portrait touchscreen"}">
    <p class="concept-label">${locale === "de" ? "Konzeptdarstellung" : "Concept illustration"}</p><div class="glow"></div>
    <div class="device"><div class="device-screen"><div class="screen-top"><span>09:41</span><span>● ●</span></div><div class="album-art"><span class="wave one"></span><span class="wave two"></span><span class="wave three"></span></div><div class="track"><small>NOW PLAYING</small><strong>Morning Current</strong><span>Marco’s Home</span></div><div class="progress"><i></i></div><div class="controls" aria-hidden="true"><span>‹</span><b>▶</b><span>›</span></div></div></div>
    <span class="annotation a1">Touch display<i></i></span><span class="annotation a2">ESP32-S3<i></i></span>
  </div>`;
}

function homeContent(locale) {
  const en = locale === "en";
  const query = en ? "?lang=en" : "";
  const cards = en ? [
    ["01", "Project idea", "Control music at home right from the touchscreen. Your phone can stay in your pocket.", `/projektidee/${query}`],
    ["02", "Development", "What is in place—and what still needs real-hardware verification.", `/entwicklung/${query}`],
    ["03", "Build it", "Hardware, assembly and setup once they are verified.", `/hardware/${query}`]
  ] : [
    ["01", "Projektidee", "Musik zuhause direkt am Touchscreen steuern. Das Handy kann in der Tasche bleiben.", "/projektidee/"],
    ["02", "Entwicklungsstand", "Was bereits steht – und was noch auf echter Hardware geprüft wird.", "/entwicklung/"],
    ["03", "Selbst bauen", "Hardware, Montage und Einrichtung, sobald verifiziert.", "/hardware/"]
  ];
  const progress = en ? [
    ["Verified on Sonos", "Sonos in the home", "Melody discovers Sonos speakers on the home network and reads what’s playing. The speakers handle the audio while the touchscreen serves as the controller."],
    ["Built", "Firmware foundation", "The private ESP-IDF firmware builds reproducibly in CI with size and quality checks."],
    ["Running", "Portrait interface", "The 272 × 480 interface runs in the browser with deterministic test data; its LVGL firmware version builds successfully."],
    ["Tested in software", "Music control", "PKCE, playback state, transport controls, room selection and album-art handling are implemented and covered by software tests."],
    ["Prepared", "Display & touch", "Native display and touch drivers are integrated and compile. Verification on the physical board is the next quality gate."],
    ["Mac prototype", "Apple Music via Sonos", "The prototype can select saved Apple Music favorites in Sonos and request playback. Speaker playback and touchscreen integration are next."]
  ] : [
    ["An Sonos geprüft", "Sonos im Heimnetz", "Melody erkennt Sonos-Lautsprecher im Heimnetz und liest aus, was gerade läuft. Die Lautsprecher übernehmen die Wiedergabe, der Touchscreen dient als Fernbedienung."],
    ["Gebaut", "Firmware-Grundlage", "Die private ESP-IDF-Firmware wird in der CI reproduzierbar mit Grössen- und Qualitätsprüfungen gebaut."],
    ["Lauffähig", "Hochformat-Oberfläche", "Die 272 × 480-Oberfläche läuft mit reproduzierbaren Testdaten im Browser; ihre LVGL-Firmwareversion wird erfolgreich gebaut."],
    ["Softwaregetestet", "Musiksteuerung", "PKCE, Wiedergabestatus, Transportsteuerung, Raumwahl und Albumcover-Verarbeitung sind implementiert und durch Softwaretests abgedeckt."],
    ["Vorbereitet", "Display & Touch", "Native Display- und Touch-Treiber sind integriert und kompilieren. Die Prüfung auf dem physischen Board ist das nächste Qualitätstor."],
    ["Mac-Prototyp", "Apple Music über Sonos", "Der Prototyp kann gespeicherte Apple-Music-Favoriten in Sonos auswählen und die Wiedergabe anfordern. Der Test am Lautsprecher und die Touchscreen-Integration folgen."]
  ];
  return `<section class="hero"><div class="hero-copy"><p class="eyebrow"><span></span> Personal Music Terminal</p><h1>${en ? "Music at home.<br><em>At your fingertips.</em>" : "Musik zuhause.<br><em>Direkt zur Hand.</em>"}</h1><p class="lead">${en ? "A free DIY touchscreen for controlling music at home—independent of your phone in everyday use." : "Ein kostenloses DIY-Touchscreen-Terminal zur selbständigen Musiksteuerung zuhause – im Alltag unabhängig vom Smartphone."}</p><div class="actions"><a class="button primary" href="/projektidee/${query}">${en ? "Explore the project" : "Projekt entdecken"} <span aria-hidden="true">→</span></a><a class="button quiet" href="/entwicklung/${query}">${en ? "Current status" : "Aktueller Stand"}</a></div><p class="status"><span aria-hidden="true"></span><strong>${en ? "Spotify control implemented" : "Spotify-Steuerung umgesetzt"}</strong> ${en ? "in the firmware. Sonos discovery works on the home network and Apple Music via Sonos is in development." : "in der Firmware. Die Sonos-Erkennung läuft im Heimnetz, Apple Music über Sonos ist in Arbeit."}</p></div>${deviceArtwork(locale)}</section>
  <section class="principles" aria-labelledby="principles-title-${locale}"><p class="eyebrow"><span></span> ${en ? "The idea" : "Die Idee"}</p><div class="section-heading"><h2 id="principles-title-${locale}">${en ? "Simply music.<br>Without distraction." : "Einfach Musik.<br>Ohne Ablenkung."}</h2><p>${en ? "Marco’s Melody focuses on one job: making music at home pleasant to control. Personally built, non-commercial and open to changing music connectors." : "Marco’s Melody konzentriert sich auf eine Aufgabe: Musik zuhause angenehm steuern. Persönlich gebaut, nichtkommerziell und offen für wechselnde Musik-Connectoren."}</p></div><div class="card-grid">${cards.map(([number, title, text, href]) => `<article><span>${number}</span><h3>${title}</h3><p>${text}</p><a href="${href}" aria-label="${en ? "Learn more about" : "Mehr über"} ${title}">${en ? "Learn more" : "Mehr erfahren"} →</a></article>`).join("")}</div></section>
  <section class="home-progress" aria-labelledby="progress-title-${locale}"><p class="eyebrow"><span></span> ${en ? "Project status" : "Projektstand"}</p><div class="section-heading"><h2 id="progress-title-${locale}">${en ? "What already works" : "Was heute schon läuft"}</h2><p>${en ? "The browser preview runs, the ESP32 firmware builds and local Sonos discovery works. Next come the full touchscreen test and Apple Music playback on Sonos." : "Die Browser-Vorschau läuft, die ESP32-Firmware lässt sich bauen und die lokale Sonos-Erkennung funktioniert. Als Nächstes folgen der vollständige Touchscreen-Test und die Apple-Music-Wiedergabe auf Sonos."}</p></div><div class="progress-grid">${progress.map(([label, title, text], index) => `<article><div><span>${String(index + 1).padStart(2, "0")}</span><strong>${label}</strong></div><h3>${title}</h3><p>${text}</p></article>`).join("")}</div><a class="progress-link" href="/entwicklung/${query}">${en ? "View the full development status" : "Vollständigen Entwicklungsstand ansehen"} <span aria-hidden="true">→</span></a></section>
  <section class="boundaries" aria-labelledby="boundaries-title-${locale}"><div><p class="eyebrow"><span></span> ${en ? "Deliberately personal" : "Bewusst persönlich"}</p><h2 id="boundaries-title-${locale}">${en ? "DIY, not a product." : "DIY, nicht Produkt."}</h2></div><ul><li><strong>${en ? "Free & non-commercial" : "Kostenlos & nichtkommerziell"}</strong><span>${en ? "No devices, kits or pre-flashed boards." : "Keine Geräte, Bausätze oder vorgeflashten Boards."}</span></li><li><strong>${en ? "Your account, your client ID" : "Dein Konto, deine Client-ID"}</strong><span>${en ? "No shared music-service credentials." : "Keine gemeinsam genutzten Musikdienst-Zugangsdaten."}</span></li><li><strong>${en ? "Privacy-minded by design" : "Datensparsam geplant"}</strong><span>${en ? "No tracking; authorization is planned to run in the browser." : "Kein Tracking; Autorisierung später direkt im Browser."}</span></li></ul></section>`;
}

const nextPages = {
  project: { href: "/funktionsweise/", de: "So funktioniert Melody", en: "How Melody works" },
  how: { href: "/entwicklung/", de: "Aktuellen Entwicklungsstand ansehen", en: "View current development status" },
  status: { href: "/hardware/", de: "Geplante Hardware ansehen", en: "View the planned hardware" },
  hardware: { href: "/bauanleitung/", de: "Zur geplanten Bauanleitung", en: "Continue to the planned build guide" },
  build: { href: "/einrichtung/", de: "Geplante Einrichtung ansehen", en: "View the planned setup" },
  setup: { href: "/updates/", de: "Updates und Release Notes", en: "Updates and release notes" },
  updates: { href: "/hilfe/", de: "Hilfe und Fehlerbehebung", en: "Help and troubleshooting" },
  help: { href: "/datenschutz/", de: "Datenschutz ansehen", en: "View privacy information" },
  privacy: { href: "/hinweise/", de: "Projekt- und Diensthinweise", en: "Project and service notices" },
  notices: { href: "/projektidee/", de: "Zurück zur Projektidee", en: "Return to the project idea" }
};

function detailContent(content, locale, key) {
  const en = locale === "en";
  const next = nextPages[key];
  return `<section class="page-hero"><p class="eyebrow"><span></span> ${escapeHtml(content.eyebrow)}</p><h1>${escapeHtml(content.title)}</h1><p class="lead">${escapeHtml(content.intro)}</p><div class="development-note"><strong>${en ? "Development status" : "Entwicklungsstand"}</strong><span>${en ? "This page will be completed alongside verified hardware progress." : "Inhalte dieser Seite werden mit dem verifizierten Hardwarestand ergänzt."}</span></div></section><section class="content-grid sections-${content.sections.length}">${content.sections.map(([heading, text, extra], index) => `<article><span>${String(index + 1).padStart(2, "0")}</span>${extra?.status ? `<strong class="status-badge status-${escapeHtml(extra.tone)}">${escapeHtml(extra.status)}</strong>` : ""}<h2>${escapeHtml(heading)}</h2><p>${escapeHtml(text)}</p>${extra?.url ? `<a class="source-link" href="${escapeHtml(extra.url)}" rel="noopener noreferrer">${escapeHtml(extra.label)} <span aria-hidden="true">↗</span></a>` : ""}</article>`).join("")}</section><section class="next-link"><p>${en ? "Continue" : "Weiterlesen"}</p><a href="${languageHref(next.href, locale)}">${escapeHtml(next[locale])} <span aria-hidden="true">→</span></a></section>`;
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
  path: "/", de: { title: "Marco’s Melody", description: "Marco’s Melody ist ein kostenloses DIY-Touchscreen-Terminal zur Musiksteuerung zuhause." },
  en: { title: "Marco’s Melody", description: "Marco’s Melody is a free DIY touchscreen terminal for controlling music at home." },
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
