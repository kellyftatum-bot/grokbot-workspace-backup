// Mock GoHighLevel (LeadConnector API v2) server + demo dashboard.
// Implements the subset of endpoints the workflow uses, with the same paths,
// headers (Authorization: Bearer, Version: 2021-07-28) and response shapes.
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const PORT = process.env.MOCK_PORT || 4010;
const STATE_FILE = path.join(__dirname, 'state.json');
const PIPELINE = { id: 'pl_demo_sales', name: 'Website Sales', stages: [
  { id: 'stg_new_lead', name: 'New Lead' }, { id: 'stg_checkout', name: 'Checkout Started' },
  { id: 'stg_paid', name: 'Paid' }, { id: 'stg_onboarded', name: 'Onboarded' } ] };
let state = { contacts: [], opportunities: [], notes: [], requests: [], payments: [] };
try { state = JSON.parse(fs.readFileSync(STATE_FILE)); } catch {}
const save = () => fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2));
const id = (p) => p + '_' + crypto.randomBytes(6).toString('hex');
const now = () => new Date().toISOString();
const send = (res, code, obj, type = 'application/json') => { res.writeHead(code, { 'Content-Type': type, 'Access-Control-Allow-Origin': '*' }); res.end(type === 'application/json' ? JSON.stringify(obj) : obj); };

http.createServer((req, res) => {
  let body = ''; req.on('data', c => body += c); req.on('end', () => {
    const url = new URL(req.url, 'http://x'); const p = url.pathname.replace(/\/+$/, '') || '/';
    // Public (tunnel) visitors are read-only: only the dashboard and its state feed
    if (req.headers['cf-connecting-ip'] && !(req.method === 'GET' && (p === '/' || p === '/api/state'))) return send(res, 403, { message: 'Read-only public demo' });
    let json = {}; try { json = body ? JSON.parse(body) : {}; } catch {}
    if (p === '/' ) return send(res, 200, fs.readFileSync(path.join(__dirname, 'dashboard.html'), 'utf8'), 'text/html');
    if (p === '/api/state') return send(res, 200, { ...state, pipeline: PIPELINE });
    if (p === '/api/reset' && req.method === 'POST') { state = { contacts: [], opportunities: [], notes: [], requests: [], payments: [] }; save(); return send(res, 200, { ok: true }); }
    if (p === '/api/payment-log' && req.method === 'POST') { state.payments.unshift({ ...json, at: now() }); save(); return send(res, 200, { ok: true }); }
    // ---- GHL API surface: require auth + Version header like the real API
    const auth = req.headers.authorization || '';
    state.requests.unshift({ at: now(), method: req.method, path: req.url, version: req.headers.version, body: json });
    state.requests = state.requests.slice(0, 50);
    if (!auth.startsWith('Bearer ')) { save(); return send(res, 401, { statusCode: 401, message: 'Invalid JWT' }); }
    if (!req.headers.version) { save(); return send(res, 400, { statusCode: 400, message: 'Version header is required' }); }
    let m;
    if (p === '/contacts/upsert' && req.method === 'POST') {
      if (!json.locationId) { save(); return send(res, 422, { message: 'locationId is required' }); }
      let c = state.contacts.find(x => x.locationId === json.locationId && json.email && x.email === json.email.toLowerCase());
      const isNew = !c;
      if (!c) { c = { id: id('ct'), dateAdded: now(), tags: [] }; state.contacts.push(c); }
      Object.assign(c, { ...json, email: (json.email || '').toLowerCase(), tags: [...new Set([...(c.tags || []), ...(json.tags || [])])], dateUpdated: now() });
      save(); return send(res, isNew ? 201 : 200, { new: isNew, contact: c, traceId: id('tr') });
    }
    if ((m = p.match(/^\/contacts\/([^/]+)\/tags$/)) && req.method === 'POST') {
      const c = state.contacts.find(x => x.id === m[1]); if (!c) { save(); return send(res, 404, { message: 'Contact not found' }); }
      c.tags = [...new Set([...(c.tags || []), ...(json.tags || [])])]; save(); return send(res, 201, { tags: c.tags });
    }
    if ((m = p.match(/^\/contacts\/([^/]+)\/notes$/)) && req.method === 'POST') {
      const n = { id: id('nt'), contactId: m[1], body: json.body, dateAdded: now() }; state.notes.unshift(n); save(); return send(res, 201, { note: n });
    }
    if (p === '/opportunities/search' && req.method === 'GET') {
      const q = url.searchParams; const ops = state.opportunities.filter(o => (!q.get('location_id') || o.locationId === q.get('location_id')) && (!q.get('contact_id') || o.contactId === q.get('contact_id')) && (!q.get('pipeline_id') || o.pipelineId === q.get('pipeline_id')));
      save(); return send(res, 200, { opportunities: ops, meta: { total: ops.length } });
    }
    if (p === '/opportunities' && req.method === 'POST') {
      for (const k of ['pipelineId', 'locationId', 'name', 'status', 'contactId']) if (!json[k]) { save(); return send(res, 422, { message: k + ' is required' }); }
      const o = { id: id('op'), ...json, history: [{ at: now(), stage: json.pipelineStageId, event: 'created' }], createdAt: now(), updatedAt: now() };
      state.opportunities.push(o); save(); return send(res, 201, { opportunity: o });
    }
    if ((m = p.match(/^\/opportunities\/([^/]+)$/)) && req.method === 'PUT') {
      const o = state.opportunities.find(x => x.id === m[1]); if (!o) { save(); return send(res, 404, { message: 'Opportunity not found' }); }
      if (json.pipelineStageId && json.pipelineStageId !== o.pipelineStageId) o.history.push({ at: now(), from: o.pipelineStageId, stage: json.pipelineStageId, event: 'stage_changed' });
      Object.assign(o, json, { updatedAt: now() }); save(); return send(res, 200, { opportunity: o });
    }
    save(); send(res, 404, { message: 'Not found (mock)' });
  });
}).listen(PORT, () => console.log('Mock GHL listening on :' + PORT));
