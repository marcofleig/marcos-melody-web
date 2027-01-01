import {authorizeUrl, exchangeAuthorization, pendingKey, provisionMelody, takeAuthorization} from "./protocol.js";

const words = {
  de: {
    instructions: "Zur Spotify-Anleitung", heading: "Spotify mit Melody verbinden",
    intro: "Verwende Chrome oder Edge. Lass Melody per USB angeschlossen und öffne am Display «Spotify einrichten».",
    label: "Client ID deiner Spotify-App", authorize: "Bei Spotify freigeben", transfer: "Mit Melody verbinden",
    checking: "Spotify-Freigabe wird geprüft …",
    ready: "Spotify hat die Freigabe bestätigt. Klicke jetzt auf «Mit Melody verbinden» und wähle den USB-Port deines Melody.",
    sending: "Anmeldung wird auf Melody gespeichert …",
    success: "Spotify ist verbunden. Melody startet neu. Wähle am Display dein Wiedergabegerät.",
    unsupported: "Öffne diese Seite in Chrome oder Edge, damit der Browser mit Melody per USB sprechen kann.",
    badClient: "Kopiere die Client ID aus «Basic Information» in deiner Spotify-App.",
    expired: "Diese Anmeldung ist abgelaufen. Starte die Freigabe erneut in diesem Tab.",
    denied: "Die Spotify-Freigabe wurde abgebrochen. Du kannst sie erneut starten.",
    tokenError: "Spotify konnte die Freigabe nicht abschliessen. Prüfe die Client ID und die Redirect URI in deiner eigenen Spotify-App.",
    profileError: "Spotify konnte dein Profil mit dieser App nicht laden. Prüfe, ob du dein eigenes Konto und dessen Spotify-App verwendest.",
    noReply: "Melody antwortet nicht. Prüfe das USB-Datenkabel und öffne am Gerät «Spotify einrichten» oder «Support öffnen».",
    wrongDevice: "Das ausgewählte Gerät antwortet nicht als Melody im Einrichtungsmodus.",
    noWifi: "Verbinde Melody zuerst am Display mit deinem WLAN.",
    cancelled: "Das Konto wurde nicht übertragen.",
    saveError: "Melody konnte die Anmeldung nicht speichern. Probiere es mit «Mit Melody verbinden» erneut.",
    serialError: "Der USB-Port konnte nicht geöffnet werden. Schliesse den Web-Flasher und andere Programme, die den Port verwenden.",
    existing: "Auf diesem Melody ist bereits Spotify eingerichtet. Möchtest du die ausgewählte Anmeldung übertragen?"
  },
  en: {
    instructions: "Back to Spotify setup instructions", heading: "Connect Spotify to Melody",
    intro: "Use Chrome or Edge. Keep Melody connected over USB and open Spotify setup on its display.",
    label: "Client ID of your Spotify app", authorize: "Authorize with Spotify", transfer: "Connect to Melody",
    checking: "Checking the Spotify authorization …",
    ready: "Spotify approved access. Select “Connect to Melody” and choose its USB port.",
    sending: "Saving the Spotify account on Melody …",
    success: "Spotify is connected. Melody is restarting. Pick a playback device on the display.",
    unsupported: "Open this page in Chrome or Edge to connect to Melody over USB.",
    badClient: "Copy the Client ID from Basic Information in your Spotify app.",
    expired: "This authorization expired. Start again in this tab.",
    denied: "Spotify authorization was cancelled. You can start again.",
    tokenError: "Spotify could not finish authorization. Check the Client ID and redirect URI in your own Spotify app.",
    profileError: "Spotify could not load your profile with this app. Use your own account and its Spotify app.",
    noReply: "Melody did not respond. Check the USB data cable and open Spotify setup or Support on Melody.",
    wrongDevice: "The selected device did not respond as Melody in setup mode.",
    noWifi: "Connect Melody to Wi-Fi from its display first.",
    cancelled: "The account was not transferred.",
    saveError: "Melody could not save the account. Select “Connect to Melody” to retry.",
    serialError: "The USB port could not open. Close the web flasher and any other app using the port.",
    existing: "Spotify is already set up on this Melody. Do you want to transfer the selected account?"
  }
};

const params = new URLSearchParams(location.search);
const isCallback = params.has("code") || params.has("error");
let language = params.get("lang") === "en" ? "en" : "de";
if (isCallback) {
  try {
    if (JSON.parse(sessionStorage.getItem(pendingKey))?.language === "en") language = "en";
  } catch { /* Use the page language if there is no saved authorization. */ }
  history.replaceState(null, "", "/spotify-setup/" + (language === "en" ? "?lang=en" : ""));
}
document.documentElement.lang = language;
const t = words[language];
const id = (value) => document.getElementById(value);
const form = id("authorization");
const authorize = id("authorize");
const transfer = id("transfer");
let account;
function show(key) { id("status").textContent = t[key]; }
for (const key of ["heading", "intro", "instructions", "authorize", "transfer"]) id(key).textContent = t[key];
id("client-label").textContent = t.label;
id("instructions").href = "/einrichtung/" + (language === "en" ? "?lang=en" : "") + "#spotify";

if (!navigator.serial || !window.isSecureContext) {
  form.hidden = true;
  show("unsupported");
} else {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    authorize.disabled = true;
    try {
      location.assign((await authorizeUrl(id("client").value.trim(), language, sessionStorage)).href);
    } catch (error) {
      show(error.message === "badClient" ? "badClient" : "tokenError");
      authorize.disabled = false;
    }
  });

  transfer.addEventListener("click", async () => {
    if (!account) return;
    transfer.disabled = true;
    try {
      const port = await navigator.serial.requestPort({filters: [{usbVendorId: 0x303a}]});
      show("sending");
      await provisionMelody(port, account, () => window.confirm(t.existing));
      account = undefined;
      transfer.hidden = true;
      show("success");
    } catch (error) {
      const known = ["noReply", "wrongDevice", "noWifi", "cancelled", "saveError"];
      show(error.name === "NotFoundError" ? "cancelled" :
        known.includes(error.message) ? error.message : "serialError");
    } finally {
      transfer.disabled = false;
    }
  });

  if (isCallback) {
    form.hidden = true;
    show("checking");
    try {
      account = await exchangeAuthorization(takeAuthorization(params, sessionStorage));
      transfer.hidden = false;
      show("ready");
    } catch (error) {
      const known = ["expired", "denied", "tokenError", "profileError"];
      show(known.includes(error.message) ? error.message : "tokenError");
      form.hidden = false;
    }
  }
}
