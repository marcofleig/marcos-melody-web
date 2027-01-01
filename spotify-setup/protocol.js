export const redirectUri = "https://melody.fleig.net/spotify-setup/";
export const pendingKey = "melody.spotify.authorization";
export const clientIdPattern = /^[a-f0-9]{32}$/i;
const encoder = new TextEncoder();

const base64url = (bytes) => btoa(String.fromCharCode(...bytes)).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");

export async function authorizeUrl(clientId, language, storage) {
  if (!clientIdPattern.test(clientId)) throw new Error("badClient");
  const verifier = base64url(crypto.getRandomValues(new Uint8Array(48)));
  const state = base64url(crypto.getRandomValues(new Uint8Array(24)));
  const digest = await crypto.subtle.digest("SHA-256", encoder.encode(verifier));
  storage.setItem(pendingKey, JSON.stringify({clientId, verifier, state, language, created: Date.now()}));
  const url = new URL("https://accounts.spotify.com/authorize");
  url.search = new URLSearchParams({
    client_id: clientId, response_type: "code", redirect_uri: redirectUri, state,
    code_challenge_method: "S256", code_challenge: base64url(new Uint8Array(digest)),
    scope: "user-read-playback-state user-modify-playback-state playlist-read-private user-library-read"
  });
  return url;
}

export function takeAuthorization(params, storage) {
  const pending = JSON.parse(storage.getItem(pendingKey) || "null");
  storage.removeItem(pendingKey);
  if (!pending || pending.state !== params.get("state") ||
      !clientIdPattern.test(pending.clientId) || !Number.isFinite(pending.created) ||
      Date.now() - pending.created > 900_000 || typeof pending.verifier !== "string") {
    throw new Error("expired");
  }
  const code = params.get("code");
  if (!code || params.has("error")) throw new Error("denied");
  return {...pending, code};
}

export async function exchangeAuthorization({clientId, verifier, code}, request = fetch) {
  const tokenReply = await request("https://accounts.spotify.com/api/token", {
    method: "POST",
    body: new URLSearchParams({grant_type: "authorization_code", client_id: clientId, code,
                              redirect_uri: redirectUri, code_verifier: verifier}),
    signal: AbortSignal.timeout(15_000)
  });
  if (!tokenReply.ok) throw new Error("tokenError");
  const token = await tokenReply.json();
  if (typeof token.access_token !== "string" || typeof token.refresh_token !== "string" ||
      !token.refresh_token || encoder.encode(token.refresh_token).length >= 512) throw new Error("tokenError");

  const profileReply = await request("https://api.spotify.com/v1/me", {
    headers: {Authorization: `Bearer ${token.access_token}`},
    signal: AbortSignal.timeout(15_000)
  });
  if (!profileReply.ok) throw new Error("profileError");
  const profile = await profileReply.json();
  if (typeof profile.id !== "string" || !profile.id || encoder.encode(profile.id).length >= 40) {
    throw new Error("profileError");
  }
  let displayName = "";
  for (const character of typeof profile.display_name === "string" && profile.display_name ? profile.display_name : profile.id) {
    if (encoder.encode(displayName + character).length >= 80) break;
    displayName += character;
  }
  return {command: "account", spotifyClientId: clientId,
          account: {id: profile.id, spotifyUserId: profile.id, displayName, refreshToken: token.refresh_token}};
}

const pause = (milliseconds) => new Promise(resolve => setTimeout(resolve, milliseconds));

export async function provisionMelody(port, account, confirmExisting, pacing = 45) {
  let reader;
  let writer;
  let opened = false;
  let pending = "";
  const decoder = new TextDecoder();

  async function exchange(command) {
    const bytes = encoder.encode(JSON.stringify(command) + "\n");
    const timeout = setTimeout(() => { void reader.cancel().catch(() => {}); }, 8000);
    try {
      for (let offset = 0; offset < bytes.length; offset += 32) {
        await writer.write(bytes.subarray(offset, offset + 32));
        if (offset + 32 < bytes.length && pacing) await pause(pacing);
      }
      while (true) {
        let end;
        while ((end = pending.indexOf("\n")) !== -1) {
          const line = pending.slice(0, end).trim();
          pending = pending.slice(end + 1);
          if (!line.startsWith("MELODY:")) continue;
          try {
            const message = JSON.parse(line.slice("MELODY:".length));
            if (message.status === "ok" || message.status === "error") return message;
          } catch {
            // Ignore incomplete console messages and wait for the firmware response.
          }
        }
        const {done, value} = await reader.read();
        if (done) throw new Error("noReply");
        pending += decoder.decode(value, {stream: true});
        if (pending.length > 8192) pending = pending.slice(-4096);
      }
    } finally {
      clearTimeout(timeout);
    }
  }

  try {
    await port.open({baudRate: 115200});
    opened = true;
    if (!port.readable || !port.writable) throw new Error("noReply");
    reader = port.readable.getReader();
    writer = port.writable.getWriter();
    const info = await exchange({command: "diagnostics"});
    if (info.status !== "ok" || !/^\d+\.\d+\.\d+/.test(info.firmware) ||
        info.components?.supportMode !== true) throw new Error("wrongDevice");
    if (info.configuration?.wifiConfigured !== true) throw new Error("noWifi");
    if (info.configuration?.spotifyConfigured && !confirmExisting()) throw new Error("cancelled");
    const result = await exchange(account);
    if (result.status !== "ok" || result.detail !== "restarting") throw new Error("saveError");
  } finally {
    if (reader) {
      await reader.cancel().catch(() => {});
      reader.releaseLock();
    }
    if (writer) writer.releaseLock();
    if (opened) await port.close().catch(() => {});
  }
}
