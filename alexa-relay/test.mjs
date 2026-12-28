// Run: node test.mjs   (generates a throwaway self-signed chain with openssl; real verification path, no bypass)
import { execSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { createSign } from "node:crypto";
import { tmpdir } from "node:os";
import assert from "node:assert/strict";
import worker, { handleAlexa, _clearCertCache } from "./worker.js";

const d = mkdtempSync(tmpdir() + "/alx-"), sh = c => execSync(c, { cwd: d, stdio: "pipe" });
function chain(name, san) {
  sh(`openssl req -x509 -newkey rsa:2048 -nodes -keyout ${name}ca.key -out ${name}ca.pem -days 2 -subj /CN=${name}TestRoot`);
  writeFileSync(`${d}/${name}ext`, `subjectAltName=DNS:${san}`);
  sh(`openssl req -newkey rsa:2048 -nodes -keyout ${name}leaf.key -out ${name}leaf.csr -subj /CN=${san}`);
  sh(`openssl x509 -req -in ${name}leaf.csr -CA ${name}ca.pem -CAkey ${name}ca.key -CAcreateserial -out ${name}leaf.pem -days 1 -sha256 -extfile ${name}ext`);
  return { pem: readFileSync(`${d}/${name}leaf.pem`, "utf8") + readFileSync(`${d}/${name}ca.pem`, "utf8"), key: readFileSync(`${d}/${name}leaf.key`, "utf8") };
}
const good = chain("g", "echo-api.amazon.com"), wrongSan = chain("w", "evil.example.com");
const CERT_URL = "https://s3.amazonaws.com/echo.api/echo-api-cert.pem", BAD_URL = "https://s3.amazonaws.com/echo.api/bad.pem";
const SKILL = "amzn1.ask.skill.test-123";
const env = { SKILL_APPLICATION_ID: SKILL, WEBHOOK_URL: "https://hook.example/wake", WEBHOOK_KEY: "k-test" };

function body({ type = "IntentRequest", intent = "AskBotIntent", query = "what is on my calendar", app = SKILL, ts = new Date().toISOString() } = {}) {
  const request = { type, requestId: "amzn1.echo-api.request.1", timestamp: ts, locale: "en-US" };
  if (type === "IntentRequest") request.intent = { name: intent, slots: query === null ? {} : { query: { name: "query", value: query } } };
  return JSON.stringify({ version: "1.0", session: { application: { applicationId: app } }, context: { System: { application: { applicationId: app } } }, request });
}
const sign = (raw, key) => createSign("RSA-SHA256").update(raw).sign(key, "base64");
function mkFetch(hook = () => new Response("{}", { status: 200 })) {
  const calls = [];
  const f = async (url, init) => { calls.push({ url: String(url), init });
    if (url === CERT_URL) return new Response(good.pem); if (url === BAD_URL) return new Response(wrongSan.pem);
    return hook(url, init); };
  f.calls = calls; return f;
}
const req = (raw, sig, certUrl = CERT_URL) => new Request("https://w.dev/alexa", { method: "POST", body: raw,
  headers: { "content-type": "application/json", ...(sig ? { "Signature-256": sig } : {}), ...(certUrl ? { SignatureCertChainUrl: certUrl } : {}) } });
const run = async (raw, opts = {}) => { const f = opts.fetch || mkFetch(); const r = await handleAlexa(req(raw, opts.sig ?? sign(raw, good.key), opts.url), opts.env || env, { fetch: f, log: () => {} }); return { r, j: await r.json().catch(() => null), f }; };
const said = j => j?.response?.outputSpeech?.text;
const hooks = f => f.calls.filter(c => c.url.startsWith("https://hook"));

const tests = {
  "good path posts once to webhook with auth + payload": async () => {
    const { j, f } = await run(body());
    assert.equal(said(j), "On it, I've woken Piper."); const h = hooks(f); assert.equal(h.length, 1);
    const p = JSON.parse(h[0].init.body); assert.deepEqual(Object.keys(p), ["query", "source", "requestId", "timestamp"]);
    assert.equal(p.query, "what is on my calendar"); assert.equal(p.source, "alexa");
    assert.equal(h[0].init.headers.authorization, "Bearer k-test"); assert.equal(h[0].init.headers["x-automation-key"], "k-test"); },
  "bad signature rejected, no webhook": async () => { const raw = body(); const { r, f } = await run(raw, { sig: sign(raw + " ", good.key) }); assert.equal(r.status, 400); assert.equal(hooks(f).length, 0); },
  "tampered body rejected": async () => { const raw = body(); const { r } = await run(body({ query: "x" }), { sig: sign(raw, good.key) }); assert.equal(r.status, 400); },
  "missing signature headers rejected": async () => { const { r } = await run(body(), { sig: "", url: "" }); assert.equal(r.status, 400); },
  "cert url off s3/echo.api rejected": async () => { const { r } = await run(body(), { url: "https://evil.example/echo.api/c.pem" }); assert.equal(r.status, 400); },
  "cert without echo-api SAN rejected": async () => { const raw = body(); const { r } = await run(raw, { url: BAD_URL, sig: sign(raw, wrongSan.key) }); assert.equal(r.status, 400); },
  "stale timestamp (>150s) rejected": async () => { const { r } = await run(body({ ts: new Date(Date.now() - 151000).toISOString() })); assert.equal(r.status, 400); },
  "wrong skill id rejected": async () => { const { r, f } = await run(body({ app: "amzn1.ask.skill.other" })); assert.equal(r.status, 400); assert.equal(hooks(f).length, 0); },
  "unset SKILL_APPLICATION_ID rejects all": async () => { const { r } = await run(body(), { env: { ...env, SKILL_APPLICATION_ID: "" } }); assert.equal(r.status, 400); },
  "empty query: reprompt, no webhook": async () => { for (const q of ["", "   ", null]) { const { j, f } = await run(body({ query: q })); assert.equal(said(j), "What should I ask Piper?"); assert.equal(hooks(f).length, 0); } },
  "webhook 500 -> failure speech": async () => { const { j } = await run(body(), { fetch: mkFetch(() => new Response("x", { status: 500 })) }); assert.equal(said(j), "Sorry, I couldn't reach Piper."); },
  "webhook network error -> failure speech": async () => { const { j } = await run(body(), { fetch: mkFetch(() => { throw new Error("down"); }) }); assert.equal(said(j), "Sorry, I couldn't reach Piper."); },
  "WEBHOOK_URL missing -> never fakes a wake": async () => { const { j, f } = await run(body(), { env: { ...env, WEBHOOK_URL: "" } }); assert.equal(said(j), "Sorry, I couldn't reach Piper."); assert.equal(hooks(f).length, 0); },
  "launch / help / stop / cancel / fallback": async () => {
    assert.match(said((await run(body({ type: "LaunchRequest" }))).j), /What should I ask Piper/);
    assert.match(said((await run(body({ intent: "AMAZON.HelpIntent" }))).j), /Say something like/);
    assert.equal(said((await run(body({ intent: "AMAZON.StopIntent" }))).j), "Okay. Goodbye.");
    assert.equal(said((await run(body({ intent: "AMAZON.CancelIntent" }))).j), "Okay. Goodbye.");
    assert.match(said((await run(body({ intent: "AMAZON.FallbackIntent" }))).j), /didn't catch/); },
  "worker routes: /health, 404, unsigned POST /alexa rejected": async () => {
    const h = await worker.fetch(new Request("https://w.dev/health"), env, {}); assert.deepEqual(await h.json(), { ok: true, skillIdSet: true, webhookSet: true });
    assert.equal((await worker.fetch(new Request("https://w.dev/x"), env, {})).status, 404);
    assert.equal((await worker.fetch(new Request("https://w.dev/alexa", { method: "POST", body: body() }), env, {})).status, 400); },
};
let pass = 0;
for (const [n, t] of Object.entries(tests)) { _clearCertCache(); try { await t(); pass++; console.log("PASS", n); } catch (e) { console.log("FAIL", n, e.message); } }
console.log(`${pass}/${Object.keys(tests).length} passed`); process.exit(pass === Object.keys(tests).length ? 0 : 1);
