import assert from "node:assert/strict";
import test from "node:test";
import {authorizeUrl, exchangeAuthorization, pendingKey, provisionMelody, redirectUri, takeAuthorization} from "../public/spotify-setup/protocol.js";

const clientId = "a".repeat(32);
const encoder = new TextEncoder();

test("Spotify authorization uses PKCE and accepts its own callback only once", async () => {
  const values = new Map();
  const storage = {
    setItem: (key, value) => values.set(key, value),
    getItem: (key) => values.get(key),
    removeItem: (key) => values.delete(key)
  };
  const url = await authorizeUrl(clientId, "en", storage);
  assert.equal(url.origin, "https://accounts.spotify.com");
  assert.equal(url.searchParams.get("redirect_uri"), redirectUri);
  assert.equal(url.searchParams.get("code_challenge_method"), "S256");
  const params = new URLSearchParams({code: "test-code", state: url.searchParams.get("state")});
  assert.equal(takeAuthorization(params, storage).clientId, clientId);
  assert.equal(values.has(pendingKey), false);
  assert.throws(() => takeAuthorization(params, storage), /expired/);
});

test("the token exchange sends only the refresh credential onward to Melody", async () => {
  const command = await exchangeAuthorization({clientId, verifier: "example-verifier", code: "test-code"}, async (url, options) => {
    if (url.includes("accounts.spotify.com")) {
      assert.equal(options.body.get("redirect_uri"), redirectUri);
      assert.equal(options.body.get("code_verifier"), "example-verifier");
      return Response.json({access_token: "example-access", refresh_token: "example-refresh"});
    }
    assert.equal(options.headers.Authorization, "Bearer example-access");
    return Response.json({id: "example-listener", display_name: "Tester"});
  });
  assert.deepEqual(command, {command: "account", spotifyClientId: clientId, account: {
    id: "example-listener", spotifyUserId: "example-listener", displayName: "Tester", refreshToken: "example-refresh"
  }});
});

function melodyPort(wifiConfigured) {
  const commands = [];
  let input;
  let outgoing = "";
  const port = {
    readable: new ReadableStream({start(controller) { input = controller; }}),
    writable: new WritableStream({write(bytes) {
      assert.ok(bytes.length <= 32);
      outgoing += new TextDecoder().decode(bytes);
      if (!outgoing.endsWith("\n")) return;
      const command = JSON.parse(outgoing);
      commands.push(command.command);
      outgoing = "";
      const reply = command.command === "diagnostics"
        ? {status: "ok", firmware: "1.0.20", configuration: {wifiConfigured}, components: {supportMode: true}}
        : {status: "ok", detail: "restarting"};
      input.enqueue(encoder.encode("MELODY:"));
      input.enqueue(encoder.encode(JSON.stringify(reply) + "\n"));
    }}),
    async open(options) { assert.equal(options.baudRate, 115200); },
    async close() {}
  };
  return {port, commands};
}

test("the USB transfer checks for Melody and Wi-Fi before writing the login", async () => {
  const ready = melodyPort(true);
  await provisionMelody(ready.port, {command: "account"}, () => false, 0);
  assert.deepEqual(ready.commands, ["diagnostics", "account"]);
  const offline = melodyPort(false);
  await assert.rejects(provisionMelody(offline.port, {command: "account"}, () => false, 0), /noWifi/);
  assert.deepEqual(offline.commands, ["diagnostics"]);
});
