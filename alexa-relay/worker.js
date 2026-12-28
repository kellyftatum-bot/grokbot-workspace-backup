// Alexa -> Grok Bot relay. Cloudflare Worker (ES module, plain JS, no deps).
// Routes: POST /alexa, GET /health. No secrets in code.
// Env: SKILL_APPLICATION_ID (var), WEBHOOK_URL (secret), WEBHOOK_KEY (secret).
// Test-only hooks are passed via the 3rd fetch() arg (ctx.__test), which Cloudflare never sets.

const CERT_HOST = "s3.amazonaws.com", CERT_PATH = "/echo.api/", CERT_SAN = "echo-api.amazon.com";
const MAX_SKEW_MS = 150000, WEBHOOK_TIMEOUT_MS = 6000;
const SAY = {
  launch: "Hi. What should I ask Piper?",
  help: "Say something like: ask hey piper what is on my calendar tomorrow. I'll pass it to Piper and the answer shows up in chat.",
  bye: "Okay. Goodbye.",
  fallback: "I didn't catch that. Try: tell my bot, then your question.",
  empty: "What should I ask Piper?",
  ok: "On it, I've woken Piper.",
  fail: "Sorry, I couldn't reach Piper.",
};

// ---------- minimal DER / X.509 ----------
function readTLV(b, p) {
  const tag = b[p]; let len = b[p + 1], hdr = 2;
  if (len & 0x80) { const n = len & 0x7f; if (n < 1 || n > 4) throw new Error("bad len"); len = 0; for (let i = 0; i < n; i++) len = len * 256 + b[p + 2 + i]; hdr += n; }
  const end = p + hdr + len; if (end > b.length) throw new Error("truncated");
  return { tag, start: p, vStart: p + hdr, end };
}
function children(b, t) { const out = []; let p = t.vStart; while (p < t.end) { const c = readTLV(b, p); out.push(c); p = c.end; } return out; }
function oidStr(b, t) {
  const v = b.subarray(t.vStart, t.end); const parts = [Math.floor(v[0] / 40), v[0] % 40]; let n = 0;
  for (let i = 1; i < v.length; i++) { n = n * 128 + (v[i] & 0x7f); if (!(v[i] & 0x80)) { parts.push(n); n = 0; } } return parts.join(".");
}
function parseTime(b, t) {
  const s = new TextDecoder().decode(b.subarray(t.vStart, t.end));
  let y, r; if (t.tag === 0x17) { y = +s.slice(0, 2); y += y < 50 ? 2000 : 1900; r = s.slice(2); } else { y = +s.slice(0, 4); r = s.slice(4); }
  return Date.UTC(y, +r.slice(0, 2) - 1, +r.slice(2, 4), +r.slice(4, 6), +r.slice(6, 8), +r.slice(8, 10));
}
const eq = (a, c) => a.length === c.length && a.every((x, i) => x === c[i]);
export function parseCert(der) {
  const top = readTLV(der, 0), [tbs, alg, sig] = children(der, top);
  const f = children(der, tbs); let i = f[0].tag === 0xa0 ? 1 : 0;
  const issuer = f[i + 2], validity = f[i + 3], subject = f[i + 4], spki = f[i + 5];
  const [nb, na] = children(der, validity);
  const sans = [];
  for (const x of f.slice(i + 6)) if (x.tag === 0xa3) {
    for (const ext of children(der, children(der, x)[0])) {
      const e = children(der, ext); if (oidStr(der, e[0]) !== "2.5.29.17") continue;
      const os = e[e.length - 1], seq = readTLV(der, os.vStart);
      for (const g of children(der, seq)) if (g.tag === 0x82) sans.push(new TextDecoder().decode(der.subarray(g.vStart, g.end)));
    }
  }
  const sb = der.subarray(sig.vStart + 1, sig.end); // skip unused-bits byte
  return { tbs: der.subarray(tbs.start, tbs.end), sigAlg: oidStr(der, children(der, alg)[0]), sig: sb,
    issuer: [...der.subarray(issuer.start, issuer.end)], subject: [...der.subarray(subject.start, subject.end)],
    spki: der.subarray(spki.start, spki.end), notBefore: parseTime(der, nb), notAfter: parseTime(der, na), sans };
}
function pemToDers(pem) {
  const m = pem.match(/-----BEGIN CERTIFICATE-----[\s\S]+?-----END CERTIFICATE-----/g) || [];
  return m.map(s => Uint8Array.from(atob(s.replace(/-----[^-]+-----|\s/g, "")), c => c.charCodeAt(0)));
}
const HASH = { "1.2.840.113549.1.1.11": "SHA-256", "1.2.840.113549.1.1.12": "SHA-384", "1.2.840.113549.1.1.13": "SHA-512" };
const rsaKey = (spki, hash) => crypto.subtle.importKey("spki", spki, { name: "RSASSA-PKCS1-v1_5", hash }, false, ["verify"]);

export function validateCertUrl(u) {
  let x; try { x = new URL(u); } catch { throw new Error("cert url invalid"); }
  // URL() lowercases host and normalises ".." in path, as Amazon requires.
  if (x.protocol !== "https:" || x.hostname !== CERT_HOST || !x.pathname.startsWith(CERT_PATH) || (x.port && x.port !== "443"))
    throw new Error("cert url rejected");
}

const certCache = new Map();
async function loadLeafKey(url, fetchImpl, now) {
  validateCertUrl(url);
  const hit = certCache.get(url); if (hit && now < hit.notAfter) return hit.key;
  const r = await fetchImpl(url); if (!r.ok) throw new Error("cert fetch " + r.status);
  const certs = pemToDers(await r.text()).map(parseCert);
  if (!certs.length) throw new Error("no certs");
  for (const c of certs) if (now < c.notBefore || now > c.notAfter) throw new Error("cert not valid now");
  if (!certs[0].sans.includes(CERT_SAN)) throw new Error("SAN missing " + CERT_SAN);
  for (let i = 0; i < certs.length - 1; i++) { // each cert must be signed by the next one
    const c = certs[i], parent = certs[i + 1], h = HASH[c.sigAlg];
    if (!h) throw new Error("unsupported cert sig alg " + c.sigAlg);
    if (!eq(c.issuer, parent.subject)) throw new Error("chain issuer mismatch");
    if (!(await crypto.subtle.verify("RSASSA-PKCS1-v1_5", await rsaKey(parent.spki, h), c.sig, c.tbs))) throw new Error("chain sig bad");
  }
  const key = await rsaKey(certs[0].spki, "SHA-256");
  certCache.set(url, { key, notAfter: certs[0].notAfter });
  return key;
}
export const _clearCertCache = () => certCache.clear();

async function verifyAlexa(request, raw, fetchImpl, now) {
  const url = request.headers.get("SignatureCertChainUrl"), sig = request.headers.get("Signature-256");
  if (!url || !sig) throw new Error("missing signature headers");
  const key = await loadLeafKey(url, fetchImpl, now);
  const sigBytes = Uint8Array.from(atob(sig), c => c.charCodeAt(0));
  if (!(await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, sigBytes, raw))) throw new Error("body signature bad");
}

// ---------- Alexa responses ----------
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json;charset=UTF-8" } });
const speak = (text, end = true) => json({ version: "1.0", response: { outputSpeech: { type: "PlainText", text }, shouldEndSession: end,
  ...(end ? {} : { reprompt: { outputSpeech: { type: "PlainText", text } } }) } });
const reject = (why, log) => { log("reject", why); return json({ error: "forbidden" }, 400); };

async function wake(env, payload, fetchImpl, log) {
  if (!env.WEBHOOK_URL) { log("wake", "WEBHOOK_URL missing"); return false; } // never fake a wake
  const ac = new AbortController(), t = setTimeout(() => ac.abort(), WEBHOOK_TIMEOUT_MS);
  const headers = { "content-type": "application/json" };
  if (env.WEBHOOK_KEY) { headers.authorization = "Bearer " + env.WEBHOOK_KEY; headers["x-automation-key"] = env.WEBHOOK_KEY; }
  try {
    const r = await fetchImpl(env.WEBHOOK_URL, { method: "POST", headers, body: JSON.stringify(payload), signal: ac.signal });
    log("wake", r.status); return r.status >= 200 && r.status < 300;
  } catch (e) { log("wake error", String(e && e.message || e)); return false; }
  finally { clearTimeout(t); }
}

export async function handleAlexa(request, env, opts = {}) {
  const fetchImpl = opts.fetch || fetch, now = opts.now ? opts.now() : Date.now(), log = opts.log || ((...a) => console.log(...a));
  const raw = new Uint8Array(await request.arrayBuffer());
  try { await verifyAlexa(request, raw, fetchImpl, now); } catch (e) { return reject("signature: " + e.message, log); }
  let body; try { body = JSON.parse(new TextDecoder().decode(raw)); } catch { return reject("bad json", log); }
  const ts = Date.parse(body && body.request && body.request.timestamp);
  if (!Number.isFinite(ts) || Math.abs(now - ts) > MAX_SKEW_MS) return reject("timestamp", log);
  const appId = (body.context && body.context.System && body.context.System.application && body.context.System.application.applicationId)
    || (body.session && body.session.application && body.session.application.applicationId);
  if (!env.SKILL_APPLICATION_ID || appId !== env.SKILL_APPLICATION_ID) return reject("application id", log);

  const req = body.request || {};
  if (req.type === "LaunchRequest") return speak(SAY.launch, false);
  if (req.type === "SessionEndedRequest") return json({ version: "1.0", response: {} });
  if (req.type !== "IntentRequest") return speak(SAY.fallback);
  const name = req.intent && req.intent.name;
  if (name === "AMAZON.HelpIntent") return speak(SAY.help, false);
  if (name === "AMAZON.StopIntent" || name === "AMAZON.CancelIntent" || name === "AMAZON.NavigateHomeIntent") return speak(SAY.bye);
  if (name !== "AskBotIntent") return speak(SAY.fallback, false);
  const query = String((req.intent.slots && req.intent.slots.query && req.intent.slots.query.value) || "").trim().slice(0, 500);
  if (!query) return speak(SAY.empty, false);
  const ok = await wake(env, { query, source: "alexa", requestId: req.requestId || "", timestamp: req.timestamp || "" }, fetchImpl, log);
  return speak(ok ? SAY.ok : SAY.fail);
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url), t = ctx && ctx.__test;
    if (url.pathname === "/health" && request.method === "GET")
      return json({ ok: true, skillIdSet: !!env.SKILL_APPLICATION_ID, webhookSet: !!env.WEBHOOK_URL });
    if (url.pathname === "/alexa" && request.method === "POST") {
      try { return await handleAlexa(request, env, t || {}); }
      catch (e) { console.log("error", String(e)); return speak(SAY.fail); }
    }
    return new Response("Not found", { status: 404 });
  },
};
