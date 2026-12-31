import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import test from "node:test";
import { pages } from "../scripts/site-data.mjs";

const distPath = new URL("../dist/", import.meta.url).pathname;
const phpFile = (slug = "") => join(distPath, slug, "index.php");
const sourcePage = (slug = "") => readFile(phpFile(slug), "utf8");
const renderPage = (slug = "", lang = "de") => execFileSync("php", ["-r", `$_GET['lang']='${lang}'; include '${phpFile(slug)}';`], { encoding: "utf8" });

test("build contains every planned first-version page", async () => {
  const directories = await readdir(distPath);
  for (const page of pages) assert.ok(directories.includes(page.slug), `missing /${page.slug}/`);
  assert.ok(directories.includes("index.php"));
  assert.ok(directories.includes("sitemap.xml"));
});

test("every page renders accessible German and English documents", () => {
  for (const slug of ["", ...pages.map((page) => page.slug)]) {
    for (const lang of ["de", "en"]) {
      const html = renderPage(slug, lang);
      assert.match(html, new RegExp(`<html lang="${lang}">`));
      assert.match(html, /<meta name="viewport"/);
      assert.match(html, /<a class="skip-link" href="#inhalt">/);
      assert.equal((html.match(/<h1/g) || []).length, 1, `${slug || "home"} ${lang} must contain one h1`);
      assert.match(html, /Marco’s Melody is an independent personal DIY project/);
      assert.match(html, /hreflang="de"/);
      assert.match(html, /hreflang="en"/);
    }
  }
});

test("language parameter changes content without changing page paths", () => {
  const german = renderPage("projektidee", "de");
  const english = renderPage("projektidee", "en");
  assert.match(german, /Musik steuern, ohne ständig zum Smartphone zu greifen/);
  assert.match(english, /Control music without reaching for your phone every time/);
  assert.match(english, /href="\/projektidee\/\?lang=de"/);
  assert.match(english, /href="\/projektidee\/\?lang=en"/);
});

test("how-it-works page explains the control path without claiming audio playback", () => {
  const german = renderPage("funktionsweise", "de");
  const english = renderPage("funktionsweise", "en");
  assert.match(german, /Melody überträgt keinen Audiostream/);
  assert.match(german, /Lautsprecher erhält den Audiostream direkt/);
  assert.match(english, /Melody does not carry the audio stream/);
  assert.match(english, /speaker receives its audio stream directly/);
});

test("development page distinguishes completed, simulated and pending work", () => {
  const german = renderPage("entwicklung", "de");
  assert.match(german, /Die Spotify-Steuerung steht/);
  assert.match(german, /status-done/);
  assert.match(german, /status-simulated/);
  assert.match(german, /status-pending/);
  assert.match(german, /Apple Music über Sonos/);
});

test("site has no externally hosted runtime assets or tracking hooks", () => {
  for (const slug of ["", ...pages.map((page) => page.slug)]) {
    for (const lang of ["de", "en"]) {
      const html = renderPage(slug, lang);
      assert.doesNotMatch(html, /<script[^>]+src="https?:\/\//i);
      assert.doesNotMatch(html, /<img[^>]+src="https?:\/\//i);
      assert.doesNotMatch(html, /<link[^>]+rel="stylesheet"[^>]+href="https?:\/\//i);
      assert.doesNotMatch(html, /google-analytics|googletagmanager|facebook\.net|hotjar/i);
    }
  }
});

test("homepage labels the device artwork and project maturity in both languages", () => {
  assert.match(renderPage("", "de"), /Konzeptdarstellung/);
  assert.match(renderPage("", "de"), /Spotify-Steuerung umgesetzt/);
  assert.match(renderPage("", "de"), /Was heute schon läuft/);
  assert.match(renderPage("", "de"), /Softwaregetestet/);
  assert.match(renderPage("", "de"), /Das Handy kann in der Tasche bleiben/);
  assert.match(renderPage("", "en"), /Concept illustration/);
  assert.match(renderPage("", "en"), /Spotify control implemented/);
  assert.match(renderPage("", "en"), /What already works/);
  assert.match(renderPage("", "en"), /Your phone can stay in your pocket/);
});

test("hardware page identifies the exact planned capacitive board without claiming verification", () => {
  const german = renderPage("hardware", "de");
  const english = renderPage("hardware", "en");
  assert.match(german, /Guition JC4827W543/);
  assert.match(german, /physische Verifikation/);
  assert.match(german, /Noch kein Kauflink/);
  assert.match(english, /capacitive Guition JC4827W543/);
  assert.match(english, /physical verification/);
  assert.match(english, /official manufacturer datasheet/);
});

test("generated files do not contain secrets or private keys", async () => {
  const files = await readdir(distPath, { recursive: true });
  for (const file of files.filter((entry) => entry.endsWith(".php") || entry.endsWith(".js") || entry.endsWith(".html"))) {
    const content = await readFile(join(distPath, file), "utf8");
    assert.doesNotMatch(content, /BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY|client_secret|api[_-]?key\s*[:=]/i);
  }
});

test("PHP source passes syntax checks", async () => {
  for (const slug of ["", ...pages.map((page) => page.slug)]) {
    const result = execFileSync("php", ["-l", phpFile(slug)], { encoding: "utf8" });
    assert.match(result, /No syntax errors detected/);
    assert.ok((await sourcePage(slug)).includes("$page_meta"));
  }
});
