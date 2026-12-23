import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import test from "node:test";
import { pages } from "../scripts/site-data.mjs";

const dist = new URL("../dist/", import.meta.url);
const readPage = (slug = "") => readFile(new URL(`${slug ? `${slug}/` : ""}index.html`, dist), "utf8");

test("build contains the homepage and every planned first-version page", async () => {
  const directories = await readdir(dist);
  for (const page of pages) assert.ok(directories.includes(page.slug), `missing /${page.slug}/`);
  assert.ok(directories.includes("index.html"));
});

test("every page has basic accessible document structure", async () => {
  for (const slug of ["", ...pages.map((page) => page.slug)]) {
    const html = await readPage(slug);
    assert.match(html, /<html lang="de">/);
    assert.match(html, /<meta name="viewport"/);
    assert.match(html, /<a class="skip-link" href="#inhalt">/);
    assert.equal((html.match(/<h1/g) || []).length, 1, `${slug || "home"} must contain one h1`);
    assert.match(html, /Marco’s Melody is an independent personal DIY project/);
  }
});

test("site has no externally hosted runtime assets or tracking hooks", async () => {
  for (const slug of ["", ...pages.map((page) => page.slug)]) {
    const html = await readPage(slug);
    assert.doesNotMatch(html, /<(?:script|link|img)[^>]+(?:src|href)="https?:\/\//i);
    assert.doesNotMatch(html, /google-analytics|googletagmanager|facebook\.net|hotjar/i);
  }
});

test("homepage labels the device artwork and project maturity", async () => {
  const html = await readPage();
  assert.match(html, /Konzeptdarstellung/);
  assert.match(html, /Noch keine öffentliche Firmware oder Gerätefreigabe/);
});

test("generated files do not contain secrets or private keys", async () => {
  const files = await readdir(dist, { recursive: true });
  for (const file of files.filter((entry) => entry.endsWith(".html") || entry.endsWith(".js"))) {
    const content = await readFile(join(dist.pathname, file), "utf8");
    assert.doesNotMatch(content, /BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY|client_secret|api[_-]?key\s*[:=]/i);
  }
});
