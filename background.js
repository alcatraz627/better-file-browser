// src/bounded-read.ts
var FILE_MAX = 2 * 1024 * 1024;
var LISTING_MAX = 5 * 1024 * 1024;
var IMAGE_MAX = 40 * 1024 * 1024;
var mb = (n) => `${n / 1024 / 1024} MB`;
var searchLimit = (url) => url.endsWith("/") ? { max: LISTING_MAX, what: "folder listing" } : { max: FILE_MAX, what: "file" };
async function readBytes(res, max, what) {
  const reader = res.body.getReader(), parts = [];
  let size = 0;
  for (; ; ) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > max) {
      await reader.cancel();
      throw new Error(`${what} exceeds ${mb(max)}`);
    }
    parts.push(value);
  }
  const all = new Uint8Array(size);
  let at = 0;
  for (const p of parts) {
    all.set(p, at);
    at += p.byteLength;
  }
  return all;
}
async function readForSearch(res, url) {
  const { max, what } = searchLimit(url);
  if (res.body) return new TextDecoder().decode(await readBytes(res, max, what));
  const text = await res.text();
  if (text.length > max) throw new Error(`${what} exceeds ${mb(max)}`);
  return text;
}
async function imageReply(res) {
  const bytes = res.body ? await readBytes(res, IMAGE_MAX, "image") : new Uint8Array();
  let bin = "";
  for (let i = 0; i < bytes.length; i += 32768) bin += String.fromCharCode(...bytes.subarray(i, i + 32768));
  return { ok: true, base64: btoa(bin), type: res.headers.get("content-type") || "" };
}

// src/background.js
var TRANSIT_CACHE = "bfb-transit-v1";
var TRANSIT_MAX_AGE_MS = 30 * 24 * 60 * 60 * 1e3;
var transitUrl = (key) => `https://bfb-transit.invalid/${encodeURIComponent(key)}`;
async function transitCacheGet(key) {
  const cache = await caches.open(TRANSIT_CACHE);
  const hit = await cache.match(transitUrl(key));
  if (!hit) return null;
  if (Date.now() - Number(hit.headers.get("x-saved-at")) > TRANSIT_MAX_AGE_MS) {
    await cache.delete(transitUrl(key));
    return null;
  }
  return hit.text();
}
async function transitCachePut(key, text) {
  const cache = await caches.open(TRANSIT_CACHE);
  await cache.put(transitUrl(key), new Response(text, { headers: { "x-saved-at": String(Date.now()) } }));
}
var ownPage = (sender) => {
  const url = sender?.url || "";
  return url.startsWith("file://") || url.startsWith(chrome.runtime.getURL(""));
};
var OWN_PAGES_ONLY = /* @__PURE__ */ new Set(["bfb-fetch", "bfb-fetch-image", "bfb-native-oneshot", "bfb-focus-tab"]);
var NATIVE_HOSTS = /* @__PURE__ */ new Set(["com.better_file_browser.notes", "com.better_file_browser.ghostty", "com.better_file_browser.llm"]);
async function focusTabShowing(url) {
  const same = (u) => {
    try {
      const a = new URL(u), b = new URL(url);
      return a.pathname === b.pathname && a.protocol === b.protocol;
    } catch {
      return false;
    }
  };
  const tab = (await chrome.tabs.query({})).find((t) => t.url && same(t.url));
  if (!tab) return false;
  await chrome.tabs.update(tab.id, { active: true });
  await chrome.windows.update(tab.windowId, { focused: true });
  return true;
}
chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (!msg) return;
  if (OWN_PAGES_ONLY.has(msg.type) && !ownPage(_sender)) {
    sendResponse({ ok: false, error: "Not available from this page" });
    return;
  }
  if (msg.type === "bfb-native-oneshot" && !NATIVE_HOSTS.has(msg.host)) {
    sendResponse({ ok: false, error: "Unknown helper" });
    return;
  }
  if (msg.type === "bfb-fetch") {
    fetch(msg.url).then((r) => r.text()).then((text) => sendResponse({ ok: true, text })).catch((err) => sendResponse({ ok: false, error: String(err) }));
    return true;
  }
  if (msg.type === "bfb-fetch-image") {
    fetch(msg.url).then(imageReply).then(sendResponse).catch((err) => sendResponse({ ok: false, error: String(err) }));
    return true;
  }
  if (msg.type === "bfb-focus-tab") {
    focusTabShowing(msg.url).then((found) => sendResponse({ ok: true, found }), (err) => sendResponse({ ok: false, found: false, error: String(err) }));
    return true;
  }
  if (msg.type === "bfb-app-icon") {
    setActionIcon(msg.id).then(() => sendResponse({ ok: true }), (err) => sendResponse({ ok: false, error: String(err) }));
    return true;
  }
  if (msg.type === "bfb-zoom") {
    const tabId = _sender.tab?.id;
    if (tabId == null) {
      sendResponse({ ok: false });
      return;
    }
    chrome.tabs.getZoom(tabId).then((cur) => {
      if (Math.abs(cur - msg.factor) < 1e-3) return;
      return chrome.tabs.setZoom(tabId, msg.factor);
    }).then(() => sendResponse({ ok: true }), (err) => sendResponse({ ok: false, error: String(err) }));
    return true;
  }
  if (msg.type === "bfb-transit-get") {
    transitCacheGet(msg.key).then((text) => sendResponse({ text }), () => sendResponse({ text: null }));
    return true;
  }
  if (msg.type === "bfb-transit-put") {
    transitCachePut(msg.key, msg.text).then(() => sendResponse({ ok: true }), () => sendResponse({ ok: false }));
    return true;
  }
  if (msg.type === "bfb-open-home") {
    openHome();
    return;
  }
  if (msg.type === "bfb-open-settings") {
    openSettingsPage(typeof msg.tab === "string" ? msg.tab : "web", msg.inTab ? _sender.tab?.id : void 0).then(() => sendResponse({ ok: true }), (err) => sendResponse({ ok: false, error: String(err) }));
    return true;
  }
  if (msg.type === "bfb-site-keys") {
    chrome.commands.getAll().then((list) => sendResponse({ keys: list.map(({ name, shortcut }) => ({ name, shortcut })) }), () => sendResponse({ keys: [] }));
    return true;
  }
  if (msg.type === "bfb-open-shortcuts") {
    chrome.tabs.create({ url: "chrome://extensions/shortcuts" }).then(() => sendResponse({ ok: true }), (err) => sendResponse({ ok: false, error: String(err) }));
    return true;
  }
  if (msg.type === "bfb-fetch-css") {
    fetchCss(msg.url).then((text) => sendResponse({ ok: true, text }), (err) => sendResponse({ ok: false, error: String(err) }));
    return true;
  }
  if (msg.type === "bfb-native-oneshot") {
    try {
      const native = chrome.runtime.connectNative(msg.host);
      let settled = false;
      const parts = [];
      native.onMessage.addListener((r) => {
        if (settled) return;
        if (r?.t === "part") {
          parts.push(r.data);
          if (!r.last) return;
          try {
            r = JSON.parse(joinParts(parts));
          } catch (e) {
            r = { t: "error", code: "notes_io", message: `the answer arrived damaged (${e})` };
          }
        }
        settled = true;
        sendResponse({ ok: true, response: r });
        native.disconnect();
      });
      native.onDisconnect.addListener(() => {
        if (!settled) {
          settled = true;
          sendResponse({ ok: false, error: chrome.runtime.lastError?.message || "disconnected" });
        }
      });
      native.postMessage({ ...msg.payload, parts: true });
    } catch (e) {
      sendResponse({ ok: false, error: String(e) });
    }
    return true;
  }
});
function joinParts(parts) {
  const pieces = parts.map((p) => Uint8Array.from(atob(p), (c) => c.charCodeAt(0)));
  const all = new Uint8Array(pieces.reduce((n, p) => n + p.length, 0));
  let at = 0;
  for (const p of pieces) {
    all.set(p, at);
    at += p.length;
  }
  return new TextDecoder().decode(all);
}
var searchQueue = [];
var searchReads = 0;
function runSearchReads() {
  while (searchReads < 4 && searchQueue.length) {
    const job = searchQueue.shift();
    if (job.state.closed) continue;
    const reply = (message) => {
      if (!job.state.closed) try {
        job.port.postMessage(message);
      } catch {
      }
    };
    searchReads++;
    job.state.active.add(job.controller);
    fetch(job.url, { signal: job.controller.signal }).then(async (response) => {
      if (response.status >= 400) throw new Error(`HTTP ${response.status}`);
      return readForSearch(response, job.url);
    }).then((text) => {
      reply({ id: job.id, ok: true, text });
    }).catch((error) => {
      reply({ id: job.id, ok: false, error: String(error) });
    }).finally(() => {
      job.state.active.delete(job.controller);
      searchReads--;
      runSearchReads();
    });
  }
}
chrome.runtime.onConnect.addListener((port) => {
  if (/^bfb-(say|panel):/.test(port.name)) return;
  if (!ownPage(port.sender)) {
    try {
      port.disconnect();
    } catch {
    }
    return;
  }
  if (port.name === "bfb-search-fetch") {
    const state = { closed: false, active: /* @__PURE__ */ new Set() };
    port.onMessage.addListener((msg) => {
      if (state.closed || msg?.type !== "read" || typeof msg.url !== "string" || !msg.url.startsWith("file://")) return;
      searchQueue.push({ port, state, id: msg.id, url: msg.url, controller: new AbortController() });
      runSearchReads();
    });
    port.onDisconnect.addListener(() => {
      state.closed = true;
      for (const controller of state.active) controller.abort();
      for (let i = searchQueue.length - 1; i >= 0; i--) if (searchQueue[i].state === state) searchQueue.splice(i, 1);
    });
    return;
  }
  if (port.name === "bfb-find") {
    let native2 = null;
    port.onMessage.addListener((msg) => {
      if (native2 || msg?.op !== "find") return;
      try {
        native2 = chrome.runtime.connectNative("com.better_file_browser.notes");
      } catch (e) {
        sendTo(port, { t: "error", code: "unavailable", message: String(e) });
        return;
      }
      native2.onMessage.addListener((m) => sendTo(port, m));
      native2.onDisconnect.addListener(() => {
        sendTo(port, { t: "gone", message: chrome.runtime.lastError?.message || "" });
        try {
          port.disconnect();
        } catch {
        }
      });
      native2.postMessage({ op: "find", q: msg.q, stream: true });
    });
    port.onDisconnect.addListener(() => {
      try {
        native2?.disconnect();
      } catch {
      }
    });
    return;
  }
  if (port.name !== "bfb-llm") return;
  let native = null;
  port.onMessage.addListener((msg) => {
    if (msg?.op === "query" && msg.job?.id) {
      startAskJob(port, msg);
      return;
    }
    if (msg?.op === "attach") {
      attachAskJob(port, msg.id);
      return;
    }
    if (msg?.op === "cancel") {
      cancelAskJob(msg.id, port);
      return;
    }
    if (msg?.op === "filed") {
      void dropAskOrphans(msg.ids);
      return;
    }
    if (msg?.op === "running") {
      try {
        port.postMessage({ t: "running", jobs: [...askJobs.values()].map((j) => ({ id: j.id, job: j.job, text: j.text, steps: j.steps })) });
      } catch {
      }
      return;
    }
    if (msg?.op === "orphans") {
      void askOrphans().then((list) => {
        try {
          port.postMessage({ t: "orphans", list });
        } catch {
        }
      });
      return;
    }
    if (!native) {
      try {
        native = chrome.runtime.connectNative("com.better_file_browser.llm");
      } catch (e) {
        try {
          port.postMessage({ t: "native-gone", message: String(e) });
        } catch {
        }
        return;
      }
      native.onMessage.addListener((m) => {
        try {
          port.postMessage(m);
        } catch {
          native.disconnect();
        }
      });
      native.onDisconnect.addListener(() => {
        const err = chrome.runtime.lastError?.message || "";
        try {
          port.postMessage({ t: "native-gone", message: err });
        } catch {
        }
      });
    }
    native.postMessage(msg);
  });
  port.onDisconnect.addListener(() => {
    try {
      native?.disconnect();
    } catch {
    }
    for (const j of askJobs.values()) j.clients.delete(port);
  });
});
var askJobs = /* @__PURE__ */ new Map();
var ORPHANS_KEY = "ask-orphans-v1";
function sendTo(port, frame) {
  if (!port) return false;
  try {
    port.postMessage(frame);
    return true;
  } catch {
    return false;
  }
}
function startAskJob(port, msg) {
  const { job, ...query } = msg;
  let native;
  try {
    native = chrome.runtime.connectNative("com.better_file_browser.llm");
  } catch (e) {
    sendTo(port, { t: "native-gone", message: String(e) });
    return;
  }
  const j = { id: job.id, job, native, clients: /* @__PURE__ */ new Set([port]), text: "", steps: [], gotFrame: false, over: false };
  askJobs.set(j.id, j);
  const finish = (frame) => {
    if (j.over) return;
    j.over = true;
    askJobs.delete(j.id);
    try {
      native.disconnect();
    } catch {
    }
    void parkAskOrphan({ job: j.job, text: j.text, steps: j.steps, frame });
    for (const c of j.clients) sendTo(c, frame);
  };
  native.onMessage.addListener((m) => {
    if (j.over || !m) return;
    if (m.t === "chunk") {
      j.gotFrame = true;
      j.text += m.text ?? "";
    } else if (m.t === "step") {
      j.gotFrame = true;
      j.steps.push(m.text ?? "");
    }
    if (m.t === "done" || m.t === "error") {
      finish(m);
      return;
    }
    for (const c of j.clients) sendTo(c, m);
  });
  native.onDisconnect.addListener(() => {
    finish({ t: "error", code: j.gotFrame ? "disconnected" : "unavailable", message: chrome.runtime.lastError?.message || "" });
  });
  native.postMessage(query);
}
function attachAskJob(port, id) {
  const j = askJobs.get(id);
  if (!j) {
    sendTo(port, { t: "gone" });
    return;
  }
  j.clients.add(port);
  sendTo(port, { t: "replay", text: j.text, steps: j.steps });
}
function cancelAskJob(id, by) {
  const j = askJobs.get(id);
  if (!j) return;
  j.over = true;
  askJobs.delete(id);
  for (const c of j.clients) if (c !== by) sendTo(c, { t: "error", code: "cancelled", message: "" });
  try {
    j.native.disconnect();
  } catch {
  }
}
var orphanChain = Promise.resolve();
function parkAskOrphan(o) {
  orphanChain = orphanChain.then(async () => {
    const list = (await chrome.storage.local.get(ORPHANS_KEY))[ORPHANS_KEY] ?? [];
    if (list.some((x) => x.job?.id === o.job?.id)) return;
    list.push(o);
    await chrome.storage.local.set({ [ORPHANS_KEY]: list.slice(-50) });
  }).catch(() => {
  });
  return orphanChain;
}
async function askOrphans() {
  await orphanChain;
  try {
    return (await chrome.storage.local.get(ORPHANS_KEY))[ORPHANS_KEY] ?? [];
  } catch {
    return [];
  }
}
function dropAskOrphans(ids) {
  if (!Array.isArray(ids)) return orphanChain;
  orphanChain = orphanChain.then(async () => {
    const list = (await chrome.storage.local.get(ORPHANS_KEY))[ORPHANS_KEY] ?? [];
    const left = list.filter((o) => !ids.includes(o.job?.id));
    if (!left.length) await chrome.storage.local.remove(ORPHANS_KEY);
    else if (left.length !== list.length) await chrome.storage.local.set({ [ORPHANS_KEY]: left });
  }).catch(() => {
  });
  return orphanChain;
}
function homeUrl(home) {
  return typeof home === "string" && /^\/Users\/[^/]+$/.test(home) ? "file://" + home.split("/").map(encodeURIComponent).join("/") + "/#home" : "file:///";
}
var LOCAL_PORT = /^https?:\/\/(?:localhost|127\.0\.0\.1|\[::1\]):(\d+)(?:[/?#]|$)/;
var SEEN_ALARM = "bfb-svc-seen";
async function reportActiveService() {
  let port = null;
  if (await chrome.idle.queryState(300) === "active") {
    const win = await chrome.windows.getLastFocused({ populate: true });
    const tab = win.focused ? win.tabs?.find((t) => t.active) : null;
    port = (tab?.url || "").match(LOCAL_PORT)?.[1] ?? null;
  }
  if (!port && Math.floor(Date.now() / 6e4) % 5 !== 0) return;
  const native = chrome.runtime.connectNative("com.better_file_browser.notes");
  native.onMessage.addListener(() => native.disconnect());
  native.onDisconnect.addListener(() => void chrome.runtime.lastError);
  native.postMessage({ op: "svc_seen", port });
}
chrome.alarms?.get(SEEN_ALARM).then((a) => {
  if (!a) chrome.alarms.create(SEEN_ALARM, { periodInMinutes: 1 });
});
chrome.alarms?.onAlarm.addListener((a) => {
  if (a.name === SEEN_ALARM) reportActiveService().catch(() => {
  });
});
var openHome = () => chrome.storage.local.get("bfb-home-v1").then((r) => chrome.tabs.create({ url: homeUrl(r["bfb-home-v1"]) })).catch(() => {
});
chrome.action?.onClicked.addListener((tab) => {
  if (!/^https?:/.test(tab?.url || "")) {
    openHome();
    return;
  }
  chrome.tabs.sendMessage(tab.id, { type: "bfb-site-tools", action: "panel" }).catch(() => openHome());
});
chrome.tabs?.onCreated?.addListener((tab) => {
  const at = tab.pendingUrl || tab.url || "";
  if (!/^chrome:\/\/(newtab|new-tab-page)\/?$/.test(at)) return;
  chrome.storage.local.get(["bfb-settings-v1", "bfb-home-v1"]).then((r) => {
    let on = false;
    try {
      on = JSON.parse(r["bfb-settings-v1"] || "{}").newTabHome === true;
    } catch {
    }
    if (on && r["bfb-home-v1"]) return chrome.tabs.update(tab.id, { url: homeUrl(r["bfb-home-v1"]) });
  }).catch(() => {
  });
});
function setActionIcon(id) {
  if (!/^[a-z0-9-]{1,40}$/.test(id || "") || id === "classic") return chrome.action.setIcon({ path: { 16: "icon16.png", 48: "icon48.png", 128: "icon128.png" } });
  const p = (size) => `assets/app-icons/png/${id}-${size}.png`;
  return chrome.action.setIcon({ path: { 16: p(16), 32: p(32), 48: p(48), 128: p(128) } });
}
chrome.storage?.local?.get("bfb-app-icon").then((r) => {
  if (r["bfb-app-icon"]) setActionIcon(r["bfb-app-icon"]).catch(() => {
  });
});
var LIGHTS_KEY = "bfb-lights-v1";
var CSS_MAX = 4 * 1024 * 1024;
async function fetchCss(url) {
  const u = new URL(url);
  if (u.protocol !== "https:" && u.protocol !== "http:") throw new Error("not a web address");
  const res = await fetch(u.href, { credentials: "omit" });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const type = res.headers.get("content-type") || "";
  if (/html|javascript|json|image|font/i.test(type)) throw new Error(`not a stylesheet (${type})`);
  const text = await res.text();
  if (text.length > CSS_MAX) throw new Error("stylesheet too large");
  return text;
}
async function openSettingsPage(tab, reuseTabId) {
  const home = (await chrome.storage.local.get("bfb-home-v1"))["bfb-home-v1"];
  const url = homeUrl(home);
  const target = reuseTabId != null ? await chrome.tabs.update(reuseTabId, { url }) : await chrome.tabs.create({ url });
  for (let i = 0; i < 40; i++) {
    await new Promise((r) => setTimeout(r, 250));
    try {
      const res = await chrome.tabs.sendMessage(target.id, { type: "bfb-open-settings", tab });
      if (res?.ok) return;
    } catch {
    }
  }
  throw new Error("Home did not answer");
}
function siteTool(tabId, action, extra = {}) {
  if (tabId == null) return;
  chrome.tabs.sendMessage(tabId, { type: "bfb-site-tools", action, ...extra }).catch(() => {
  });
}
var WEB_PAGES = ["http://*/*", "https://*/*"];
var LIGHT_MODES = [["off", "Off"], ["auto", "Auto"], ["native", "Site's own dark theme"], ["smart", "Smart"], ["invert", "Invert"]];
chrome.runtime.onInstalled?.addListener(() => {
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({ id: "bfb-comment", title: "Comment on \u201C%s\u201D", contexts: ["selection"], documentUrlPatterns: WEB_PAGES });
    chrome.contextMenus.create({ id: "bfb-pin", title: "Drop a pin here", contexts: ["page", "image", "link", "frame"], documentUrlPatterns: WEB_PAGES });
    chrome.contextMenus.create({ id: "bfb-lights", title: "Dark mode for this site", contexts: ["page", "selection", "image", "link"], documentUrlPatterns: WEB_PAGES });
    for (const [mode, title] of LIGHT_MODES) chrome.contextMenus.create({ id: `bfb-lights-${mode}`, parentId: "bfb-lights", title, contexts: ["page", "selection", "image", "link"], documentUrlPatterns: WEB_PAGES });
    chrome.contextMenus.create({ id: "bfb-panel", title: "Page tools\u2026", contexts: ["page", "selection", "image", "link"], documentUrlPatterns: WEB_PAGES });
  });
  syncEarlyLights().catch(() => {
  });
});
chrome.contextMenus?.onClicked.addListener((info, tab) => {
  const id = String(info.menuItemId);
  if (id === "bfb-comment") siteTool(tab?.id, "comment");
  else if (id === "bfb-pin") siteTool(tab?.id, "pin-here");
  else if (id === "bfb-panel") siteTool(tab?.id, "panel");
  else if (id.startsWith("bfb-lights-")) siteTool(tab?.id, "lights-set", { mode: id.slice("bfb-lights-".length) });
});
chrome.commands?.onCommand.addListener((command, tab) => {
  if (command === "mark" && tab?.url?.startsWith("file:")) {
    chrome.tabs.sendMessage(tab.id, { type: "bfb-page-comments" }, { frameId: 0 }).catch(() => {
    });
    return;
  }
  if (command === "lights-toggle" || command === "mark" || command === "panel" || command === "speak") siteTool(tab?.id, command);
});
async function syncEarlyLights() {
  const raw = (await chrome.storage.local.get(LIGHTS_KEY))[LIGHTS_KEY] || {};
  const sites = raw.sites && typeof raw.sites === "object" ? raw.sites : {};
  const def = typeof raw.default === "string" ? raw.default : "off";
  const valid = (h) => /^[a-z0-9.-]{1,253}$/i.test(h);
  const pattern = (h) => [`http://${h}/*`, `https://${h}/*`];
  const hostsFor = (test) => Object.entries(sites).filter(([h, m]) => valid(h) && test(m)).flatMap(([h]) => pattern(h));
  const isDark = (m) => m === "auto" || m === "native" || m === "smart";
  const scripts = [];
  const add = (id, css, matches, excludeMatches) => {
    if (matches.length) scripts.push({ id, css: [css], matches, excludeMatches, runAt: "document_start", allFrames: false, persistAcrossSessions: true });
  };
  if (def === "off") {
    add("bfb-lights-early-dark", "assets/site-tools/early-dark.css", hostsFor(isDark));
    add("bfb-lights-early-invert", "assets/site-tools/early-invert.css", hostsFor((m) => m === "invert"));
  } else {
    const own = hostsFor((m) => m !== def);
    if (isDark(def)) {
      add("bfb-lights-early-dark", "assets/site-tools/early-dark.css", WEB_PAGES, own);
      add("bfb-lights-early-invert", "assets/site-tools/early-invert.css", hostsFor((m) => m === "invert"));
    } else {
      add("bfb-lights-early-invert", "assets/site-tools/early-invert.css", WEB_PAGES, own);
      add("bfb-lights-early-dark", "assets/site-tools/early-dark.css", hostsFor(isDark));
    }
  }
  const existing = await chrome.scripting.getRegisteredContentScripts({ ids: ["bfb-lights-early-dark", "bfb-lights-early-invert"] });
  if (existing.length) await chrome.scripting.unregisterContentScripts({ ids: existing.map((s) => s.id) });
  for (const s of scripts) if (!s.excludeMatches?.length) delete s.excludeMatches;
  if (scripts.length) await chrome.scripting.registerContentScripts(scripts);
}
var earlySync = Promise.resolve();
chrome.storage?.onChanged?.addListener((changes, area) => {
  if (area !== "local" || !changes[LIGHTS_KEY]) return;
  earlySync = earlySync.then(syncEarlyLights).catch((err) => console.warn("[bfb] early Lights stylesheet", err));
});
