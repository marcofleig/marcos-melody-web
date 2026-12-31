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
      assert.match(html, lang === "de" ? /ein unabhängiges, persönliches DIY-Projekt/ : /an independent personal DIY project/);
      assert.match(html, /hreflang="de"/);
      assert.match(html, /hreflang="en"/);
    }
  }
});

test("language parameter changes content without changing page paths", () => {
  const german = renderPage("projektidee", "de");
  const english = renderPage("projektidee", "en");
  assert.match(german, /Musik zuhause\. Das Handy bleibt in der Tasche/);
  assert.match(english, /Music at home\. Your phone stays in your pocket/);
  assert.match(english, /href="\/projektidee\/\?lang=de"/);
  assert.match(english, /href="\/projektidee\/\?lang=en"/);
});

test("playback and status explain the finished setup in both languages", () => {
  for (const lang of ["de", "en"]) {
    const playback = renderPage("funktionsweise", lang);
    const status = renderPage("entwicklung", lang);
    assert.match(playback, /Spotify Connect/);
    assert.match(playback, lang === "de" ? /Apple Music über Sonos/ : /Apple Music via Sonos/);
    assert.match(playback, lang === "de" ? /Sonos-Favoriten/ : /Sonos Favorites/);
    assert.match(status, lang === "de" ? /Melody ist fertig und läuft zuhause/ : /Melody is finished and running at home/);
  }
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

test("homepage presents phone-free use and the device photo in both languages", () => {
  assert.match(renderPage("", "de"), /src="\/melody-1\.0\.0\.jpg".*alt="Das Melody-Terminal/);
  assert.match(renderPage("", "de"), /Handy in der Tasche/);
  assert.match(renderPage("", "en"), /src="\/melody-1\.0\.0\.jpg".*alt="The Melody terminal/);
  assert.match(renderPage("", "en"), /Phone in your pocket/);
});

test("hardware page identifies the capacitive board and links the datasheet", () => {
  const german = renderPage("hardware", "de");
  const english = renderPage("hardware", "en");
  assert.match(german, /Guition JC4827W543/);
  assert.match(german, /kapazitivem Touch/);
  assert.match(german, /Datenblatt öffnen/);
  assert.match(english, /capacitive-touch Guition JC4827W543/);
  assert.match(english, /Open the datasheet/);
  for (const html of [german, english]) {
    assert.match(html, /https:\/\/makerworld\.com\/[^"]+#profileId-2806113/);
    assert.match(html, /href="https:\/\/halof1\.com\/suggestions"/);
  }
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
