// PatchWork contact-form endpoint (PREPARED, NOT DEPLOYED). Server-side only; no API keys anywhere.
// Sends each submission to admin.patchwork@agentmail.to through Cloudflare Email Routing's send_email binding
// (free; sender must be on a zone with Email Routing enabled -> patchworkslc.com, which is already "ready").
// Prerequisite: admin.patchwork@agentmail.to must be VERIFIED as an Email Routing destination on Kelly's account
// (it exists but is "unverified" since Oct 27, 2026).
import { EmailMessage } from 'cloudflare:email';
const FROM = 'forms@patchworkslc.com';
const TO = 'admin.patchwork@agentmail.to';
const ALLOWED_ORIGINS = ['https://patchworkhelp.com'];
const TOPICS_MAX = 80, FIELD_MAX = 300, MSG_MAX = 4000;
const cors = (o) => ({ 'Access-Control-Allow-Origin': o, 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'content-type', 'Vary': 'Origin' });
const clean = (v, max) => String(v ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, max);
const json = (body, status, origin) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'x-robots-tag': 'noindex', ...(origin ? cors(origin) : {}) } });
function mime({ subject, text, replyTo }) {
  const id = `<${crypto.randomUUID()}@patchworkslc.com>`;
  return [
    `From: PatchWork site form <${FROM}>`, `To: ${TO}`, `Subject: ${subject}`, `Message-ID: ${id}`,
    `Date: ${new Date().toUTCString()}`, ...(replyTo ? [`Reply-To: ${replyTo}`] : []),
    'MIME-Version: 1.0', 'Content-Type: text/plain; charset=utf-8', 'Content-Transfer-Encoding: 8bit', '', text,
  ].join('\r\n');
}
export default {
  async fetch(request, env) {
    const origin = request.headers.get('origin') || '';
    const ok = ALLOWED_ORIGINS.includes(origin) ? origin : null;
    if (request.method === 'OPTIONS') return new Response(null, { status: ok ? 204 : 403, headers: ok ? cors(ok) : {} });
    if (request.method !== 'POST' || new URL(request.url).pathname !== '/submit') return json({ ok: false, error: 'not_found' }, 404, ok);
    if (!ok) return json({ ok: false, error: 'origin' }, 403, null);
    let d; try { d = await request.json(); } catch { return json({ ok: false, error: 'bad_json' }, 400, ok); }
    if (d.company_website) return json({ ok: true }, 200, ok); // honeypot: pretend success, send nothing
    const f = { name: clean(d.name, FIELD_MAX), business: clean(d.business, FIELD_MAX), phone: clean(d.phone, 40), email: clean(d.email, FIELD_MAX),
      website: clean(d.website, FIELD_MAX), topic: clean(d.topic, TOPICS_MAX), message: String(d.message ?? '').trim().slice(0, MSG_MAX) };
    if (!f.name || !(f.phone || f.email) || !f.message) return json({ ok: false, error: 'missing_fields' }, 422, ok);
    const replyTo = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(f.email) ? f.email : '';
    const text = `New PatchWork site request (patchworkhelp.com)\n\nName: ${f.name}\nBusiness: ${f.business}\nPhone: ${f.phone}\nEmail: ${f.email}\nWebsite URL: ${f.website}\nWhat do you need?: ${f.topic}\n\nWhat's going on with the site?\n${f.message}\n\n-- sent ${new Date().toISOString()} from ${origin}`;
    try {
      await env.SEND.send(new EmailMessage(FROM, TO, mime({ subject: `Site request: ${f.business || f.name}${f.topic ? ' - ' + f.topic : ''}`.slice(0, 150), text, replyTo })));
    } catch (e) { return json({ ok: false, error: 'send_failed' }, 502, ok); }
    return json({ ok: true }, 200, ok); // page shows "Got it..." ONLY on this {ok:true}
  },
};
